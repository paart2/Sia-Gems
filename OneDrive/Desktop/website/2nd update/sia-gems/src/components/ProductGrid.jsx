import React, { useState, useMemo, useRef, useEffect } from 'react';
import { PRODUCTS, GEMSTONES } from '../data/productsData';
import { Search, Heart, Eye, Mail, Gem, RefreshCw } from 'lucide-react';

export default function ProductGrid({ 
  selectedCategory, 
  setSelectedCategory,
  searchQuery,
  setSearchQuery,
  wishlist,
  onToggleWishlist,
  onSelectProduct,
  onEnquireProduct
}) {
  const [selectedGemstone, setSelectedGemstone] = useState('All Gemstones');
  const [selectedMetal, setSelectedMetal] = useState('All Metals');
  const [sortBy, setSortBy] = useState('featured');
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 18; // Spacious 18 items per page (3 columns x 6 rows)
  const gridTopRef = useRef(null);
  const isFirstPageRender = useRef(true);

  const metalsList = ['All Metals', '14 Karat White Gold', '14 Karat Yellow Gold', '14 Karat Rose Gold'];

  // Filtered and Sorted Products
  const filteredProducts = useMemo(() => {
    return PRODUCTS.filter((product) => {
      // Category Filter
      if (selectedCategory !== 'All' && product.category.toLowerCase() !== selectedCategory.toLowerCase()) {
        return false;
      }
      // Gemstone Filter
      if (selectedGemstone !== 'All Gemstones' && product.gemstone.toLowerCase() !== selectedGemstone.toLowerCase()) {
        return false;
      }
      // Metal Filter
      if (selectedMetal !== 'All Metals' && product.metal.toLowerCase() !== selectedMetal.toLowerCase()) {
        return false;
      }
      // Search Query
      if (searchQuery.trim()) {
        const query = searchQuery.toLowerCase();
        const matchesTitle = product.title.toLowerCase().includes(query);
        const matchesRef = product.refNo.toLowerCase().includes(query);
        const matchesCategory = product.category.toLowerCase().includes(query);
        const matchesGem = product.gemstone.toLowerCase().includes(query);
        if (!matchesTitle && !matchesRef && !matchesCategory && !matchesGem) {
          return false;
        }
      }
      return true;
    }).sort((a, b) => {
      if (sortBy === 'featured') return (b.featured ? 1 : 0) - (a.featured ? 1 : 0);
      if (sortBy === 'name-asc') return a.title.localeCompare(b.title);
      if (sortBy === 'ref-asc') return a.refNo.localeCompare(b.refNo);
      return 0;
    });
  }, [selectedCategory, selectedGemstone, selectedMetal, searchQuery, sortBy]);

  // Reset pagination on filter change
  const paginatedProducts = useMemo(() => {
    const startIndex = (currentPage - 1) * itemsPerPage;
    return filteredProducts.slice(startIndex, startIndex + itemsPerPage);
  }, [filteredProducts, currentPage]);

  const totalPages = Math.ceil(filteredProducts.length / itemsPerPage);

  // Scroll to the start of the product grid after the page changes (not on initial mount)
  useEffect(() => {
    if (isFirstPageRender.current) {
      isFirstPageRender.current = false;
      return;
    }
    if (gridTopRef.current) {
      const yOffset = -100; // clear the fixed header
      const y = gridTopRef.current.getBoundingClientRect().top + window.pageYOffset + yOffset;
      window.scrollTo({ top: y, behavior: 'smooth' });
    }
  }, [currentPage]);

  const handleResetFilters = () => {
    setSelectedCategory('All');
    setSelectedGemstone('All Gemstones');
    setSelectedMetal('All Metals');
    setSearchQuery('');
    setCurrentPage(1);
  };

  return (
    <section id="catalog-section" className="py-24 md:py-32 px-6 md:px-12 max-w-7xl mx-auto">
      
      {/* Catalog Title & Header */}
      <div className="text-center max-w-3xl mx-auto mb-16 md:mb-20">
        <div className="inline-flex items-center gap-2 px-5 py-2 rounded-full bg-[#c5a059]/15 border border-[#c5a059]/30 text-[#8c6a30] text-xs font-montserrat tracking-widest uppercase mb-6 font-semibold">
          <Gem className="w-4 h-4 text-[#b88e4c]" />
          Complete 111 Masterpiece Catalog
        </div>
        <h2 className="font-italiana text-4xl sm:text-6xl md:text-7xl font-normal text-[#2c1d17] tracking-wide mb-6">
          HAUTE JOAILLERIE CATALOGUE
        </h2>
        <p className="font-garamond text-xl sm:text-2xl text-[#5c4a40] italic font-light leading-relaxed">
          Browse through all 111 luxury creations. Filter by metal, category, or rare gemstones and inquire directly with our team.
        </p>
      </div>

      {/* Filter Controls Bar */}
      <div className="glass-panel p-8 mb-16 space-y-8 border-[#c5a059]/30 bg-[#ffffff]">
        
        {/* Category Selector Tabs */}
        <div className="flex flex-wrap items-center justify-center gap-3 border-b border-[#3d291f]/10 pb-8">
          {['All', 'Bracelets', 'Earrings', 'Rings', 'Pendants', 'Mens'].map((cat) => (
            <button
              key={cat}
              onClick={() => {
                setSelectedCategory(cat);
                setCurrentPage(1);
              }}
              className={`px-6 py-3 rounded-full font-montserrat text-xs uppercase tracking-widest font-semibold transition-all duration-300 cursor-pointer ${
                selectedCategory === cat
                  ? 'bg-gradient-to-r from-[#3d291f] to-[#2c1d17] text-[#faf6f0] shadow-md shadow-[#2c1d17]/20 border border-[#b88e4c]/40 font-bold'
                  : 'bg-[#f4ece1]/80 text-[#5c4a40] hover:bg-[#3d291f]/10 hover:text-[#2c1d17] border border-[#c5a059]/20'
              }`}
            >
              {cat === 'All' ? 'All Pieces (111)' : `${cat}`}
            </button>
          ))}
        </div>

        {/* Multi Filters Row */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 items-center">
          
          {/* Gemstone Select */}
          <div>
            <label className="block text-[11px] font-montserrat uppercase tracking-wider text-[#7d6a5d] mb-2 font-semibold">
              Gemstone Type
            </label>
            <select
              value={selectedGemstone}
              onChange={(e) => {
                setSelectedGemstone(e.target.value);
                setCurrentPage(1);
              }}
              className="w-full bg-[#f8f3ed] border border-[#c5a059]/30 rounded-xl px-4 py-3 text-xs text-[#2c1d17] focus:border-[#b88e4c] focus:outline-none font-montserrat font-medium"
            >
              {GEMSTONES.map((gem) => (
                <option key={gem} value={gem} className="bg-[#faf6f0]">
                  {gem}
                </option>
              ))}
            </select>
          </div>

          {/* Metal Select */}
          <div>
            <label className="block text-[11px] font-montserrat uppercase tracking-wider text-[#7d6a5d] mb-2 font-semibold">
              Gold Setting
            </label>
            <select
              value={selectedMetal}
              onChange={(e) => {
                setSelectedMetal(e.target.value);
                setCurrentPage(1);
              }}
              className="w-full bg-[#f8f3ed] border border-[#c5a059]/30 rounded-xl px-4 py-3 text-xs text-[#2c1d17] focus:border-[#b88e4c] focus:outline-none font-montserrat font-medium"
            >
              {metalsList.map((metal) => (
                <option key={metal} value={metal} className="bg-[#faf6f0]">
                  {metal}
                </option>
              ))}
            </select>
          </div>

          {/* Sort Selector */}
          <div>
            <label className="block text-[11px] font-montserrat uppercase tracking-wider text-[#7d6a5d] mb-2 font-semibold">
              Sort By
            </label>
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="w-full bg-[#f8f3ed] border border-[#c5a059]/30 rounded-xl px-4 py-3 text-xs text-[#2c1d17] focus:border-[#b88e4c] focus:outline-none font-montserrat font-medium"
            >
              <option value="featured">Featured First</option>
              <option value="name-asc">Title (A - Z)</option>
              <option value="ref-asc">Reference No.</option>
            </select>
          </div>

          {/* Results Summary & Reset */}
          <div className="flex items-center justify-between pt-4 lg:pt-0 border-t lg:border-t-0 border-[#3d291f]/10">
            <div>
              <span className="font-montserrat text-xs text-[#2c1d17] font-semibold block">
                {filteredProducts.length} Jewelry Items
              </span>
              <span className="font-montserrat text-[10px] text-[#7d6a5d]">
                Showing {paginatedProducts.length} per page
              </span>
            </div>

            {(selectedCategory !== 'All' || selectedGemstone !== 'All Gemstones' || selectedMetal !== 'All Metals' || searchQuery) && (
              <button
                onClick={handleResetFilters}
                className="flex items-center gap-1.5 text-xs font-montserrat text-[#b88e4c] hover:text-[#2c1d17] transition-colors cursor-pointer font-semibold"
              >
                <RefreshCw className="w-3.5 h-3.5" />
                Reset
              </button>
            )}
          </div>

        </div>

      </div>

      {/* Product Cards Grid: Spacious 3-column layout on Desktop */}
      <div ref={gridTopRef} />
      {filteredProducts.length === 0 ? (
        <div className="glass-panel p-16 text-center max-w-xl mx-auto my-12 border-[#c5a059]/30 bg-[#ffffff]">
          <Gem className="w-12 h-12 text-[#b88e4c] mx-auto mb-4 animate-bounce" />
          <h3 className="font-italiana text-2xl font-normal text-[#2c1d17] mb-2">No Matching Jewelry Found</h3>
          <p className="font-montserrat text-xs text-[#7d6a5d] mb-6">
            Try adjusting your search query, gemstone type, or gold metal filters.
          </p>
          <button onClick={handleResetFilters} className="btn-chocolate !py-2.5">
            Reset All Filters
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 md:gap-10">
          {paginatedProducts.map((product) => {
            const isWishlisted = wishlist.includes(product.id);
            return (
              <div
                key={product.id}
                className="glass-panel group relative flex flex-col justify-between overflow-hidden border-[#c5a059]/30 hover:border-[#b88e4c] transition-all duration-500 bg-[#ffffff] hover:shadow-2xl rounded-3xl"
              >
                
                {/* Top Badges */}
                <div className="absolute top-4 left-4 right-4 z-10 flex items-center justify-between pointer-events-none">
                  <span className="px-3 py-1 rounded-md bg-[#faf6f0]/95 backdrop-blur-md border border-[#c5a059]/30 text-[10px] font-montserrat uppercase font-bold text-[#2c1d17] shadow-sm">
                    {product.refNo}
                  </span>
                  
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      onToggleWishlist(product.id);
                    }}
                    className={`p-2.5 rounded-full backdrop-blur-md border transition-all pointer-events-auto cursor-pointer ${
                      isWishlisted 
                        ? 'bg-[#b88e4c] border-[#b88e4c] text-white shadow-md' 
                        : 'bg-[#faf6f0]/90 border-[#c5a059]/30 text-[#7d6a5d] hover:text-[#b88e4c]'
                    }`}
                    title={isWishlisted ? 'Remove from wishlist' : 'Save to wishlist'}
                  >
                    <Heart className={`w-4 h-4 ${isWishlisted ? 'fill-white' : ''}`} />
                  </button>
                </div>

                {/* Image Showcase - Tall Aspect Ratio with Padding */}
                <div 
                  onClick={() => onSelectProduct(product)}
                  className="relative aspect-[4/4] overflow-hidden bg-[#f8f3ed] cursor-pointer p-4"
                >
                  <img
                    src={product.image}
                    alt={product.title}
                    className="w-full h-full object-cover object-center rounded-2xl transition-transform duration-[350ms] ease-out group-hover:scale-[1.03] brightness-98 group-hover:brightness-105"
                    loading="lazy"
                    onError={(e) => {
                      e.target.src = "https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?auto=format&fit=crop&w=800&q=80";
                    }}
                  />

                  {/* Subtle Premium Hover Cue */}
                  <div className="absolute bottom-3 right-3 w-8 h-8 rounded-full bg-[#faf6f0]/90 border border-[#c5a059]/40 flex items-center justify-center text-[#2c1d17] opacity-0 group-hover:opacity-100 transition-all duration-300 shadow-sm translate-x-1 group-hover:translate-x-0 pointer-events-none">
                    <Eye className="w-3.5 h-3.5" />
                  </div>
                </div>

                {/* Details Section with Generous Padding */}
                <div className="p-6 flex-1 flex flex-col justify-between space-y-5">
                  <div>
                    {/* Category & Gemstone pill */}
                    <div className="flex items-center gap-2 mb-3">
                      <span className="text-[10px] font-montserrat uppercase font-semibold text-[#b88e4c] tracking-widest">
                        {product.category}
                      </span>
                      <span className="text-[#c5a059] text-xs">•</span>
                      <span className="text-[10px] font-montserrat text-[#7d6a5d] truncate">
                        {product.gemstone}
                      </span>
                    </div>

                    {/* Title in Italiana / Bodoni Moda */}
                    <h3 
                      onClick={() => onSelectProduct(product)}
                      className="font-italiana text-xl sm:text-2xl font-normal text-[#2c1d17] hover:text-[#b88e4c] transition-colors cursor-pointer line-clamp-2 leading-tight"
                    >
                      {product.title}
                    </h3>
                  </div>

                  <div>
                    {/* Specifications Grid */}
                    <div className="grid grid-cols-2 gap-3 text-[11px] font-montserrat text-[#7d6a5d] bg-[#f4ece1]/60 p-3 rounded-xl mb-5 border border-[#c5a059]/20">
                      <div>
                        <span className="block text-[#7d6a5d]/70 text-[9px] uppercase font-semibold">Gemstone Wt:</span>
                        <span className="font-semibold text-[#2c1d17]">{product.gemstoneWt || 'N/A'}</span>
                      </div>
                      <div>
                        <span className="block text-[#7d6a5d]/70 text-[9px] uppercase font-semibold">Diamond Wt:</span>
                        <span className="font-semibold text-[#2c1d17]">{product.diamondWt || 'N/A'}</span>
                      </div>
                    </div>

                    {/* Grid Card Actions */}
                    <div className="grid grid-cols-2 gap-3 w-full">
                      <button
                        onClick={() => onSelectProduct(product)}
                        className="w-full py-3 px-3 rounded-xl border border-[#c5a059]/40 text-[#2c1d17] font-montserrat text-[11px] uppercase tracking-wider font-semibold hover:bg-[#f4ece1] transition-colors text-center cursor-pointer truncate"
                      >
                        Specs
                      </button>
                      <button
                        onClick={() => onEnquireProduct(product)}
                        className="w-full py-3 px-3 rounded-xl bg-[#3d291f] text-[#faf6f0] font-montserrat text-[11px] uppercase tracking-wider font-bold hover:bg-[#b88e4c] transition-all flex items-center justify-center gap-1.5 shadow-sm cursor-pointer truncate"
                        title="Inquire directly to info@siagems.com"
                      >
                        <Mail className="w-3.5 h-3.5 text-[#d4af37] shrink-0" />
                        Inquire
                      </button>
                    </div>

                  </div>

                </div>

              </div>
            );
          })}
        </div>
      )}

      {/* Pagination Controls */}
      {totalPages > 1 && (
        <div className="flex items-center justify-center gap-3 mt-16">
          <button
            onClick={() => setCurrentPage((p) => Math.max(p - 1, 1))}
            disabled={currentPage === 1}
            className="px-5 py-2.5 rounded-xl bg-[#f4ece1] border border-[#c5a059]/30 text-xs font-montserrat text-[#2c1d17] disabled:opacity-40 hover:bg-[#b88e4c]/20 transition-colors cursor-pointer"
          >
            Previous
          </button>
          
          {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
            <button
              key={page}
              onClick={() => setCurrentPage(page)}
              className={`w-10 h-10 rounded-xl font-montserrat text-xs font-semibold transition-all cursor-pointer ${
                currentPage === page
                  ? 'bg-[#3d291f] text-[#faf6f0] font-bold shadow-md'
                  : 'bg-[#f4ece1] border border-[#c5a059]/20 text-[#7d6a5d] hover:bg-[#3d291f]/10 hover:text-[#2c1d17]'
              }`}
            >
              {page}
            </button>
          ))}

          <button
            onClick={() => setCurrentPage((p) => Math.min(p + 1, totalPages))}
            disabled={currentPage === totalPages}
            className="px-5 py-2.5 rounded-xl bg-[#f4ece1] border border-[#c5a059]/30 text-xs font-montserrat text-[#2c1d17] disabled:opacity-40 hover:bg-[#b88e4c]/20 transition-colors cursor-pointer"
          >
            Next
          </button>
        </div>
      )}

    </section>
  );
}
