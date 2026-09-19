import React, { useState, useEffect } from 'react';
import { Gem, Search, Heart, Mail, Menu, X } from 'lucide-react';

export default function Navbar({ 
  activeTab, 
  onNavigate, 
  searchQuery, 
  setSearchQuery, 
  wishlistCount, 
  onOpenWishlist, 
  onOpenEnquiryModal 
}) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 30);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Prevent the page from scrolling behind the open mobile menu
  useEffect(() => {
    if (mobileMenuOpen) {
      const originalOverflow = document.body.style.overflow;
      document.body.style.overflow = 'hidden';
      return () => {
        document.body.style.overflow = originalOverflow;
      };
    }
  }, [mobileMenuOpen]);

  // Auto-close the mobile menu/search if the viewport grows into the desktop layout
  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth >= 1024) {
        setMobileMenuOpen(false);
      }
    };
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const closeSearch = () => {
    setSearchOpen(false);
    setSearchQuery('');
  };

  const navLinks = [
    { id: 'collections', label: 'Collections' },
    { id: 'bespoke', label: 'Bespoke Custom' },
    { id: 'birthstones', label: 'Birthstones' },
    { id: 'about', label: 'Our Story' },
    { id: 'warranty', label: 'Warranty' },
    { id: 'contact', label: 'Contact' },
  ];

  return (
    <header 
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled 
          ? 'bg-[#faf6f0]/95 backdrop-blur-xl border-b border-[#c5a059]/25 py-3 shadow-md shadow-stone-900/5' 
          : 'bg-gradient-to-b from-[#faf6f0]/95 via-[#faf6f0]/60 to-transparent py-4'
      }`}
    >
      <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-6 xl:px-8 flex items-center justify-between gap-1.5 sm:gap-4 lg:gap-3 xl:gap-6">
        
        {/* Brand Logo with Italiana Jewelry Display Font */}
        <button 
          onClick={() => { onNavigate('collections'); setMobileMenuOpen(false); }} 
          className="flex items-center gap-1.5 sm:gap-2.5 lg:gap-2 xl:gap-3 group text-left cursor-pointer border-none bg-transparent min-w-0 lg:min-w-fit lg:shrink-0 overflow-hidden"
        >
          <div className="w-7 h-7 sm:w-10 sm:h-10 lg:w-9 lg:h-9 xl:w-10 xl:h-10 rounded-full bg-gradient-to-br from-[#d4af37] via-[#b88e4c] to-[#3d291f] p-[1px] shadow-md shadow-[#b88e4c]/20 group-hover:scale-105 transition-transform duration-300 shrink-0">
            <div className="w-full h-full bg-[#faf6f0] rounded-full flex items-center justify-center">
              <Gem className="w-3.5 h-3.5 sm:w-5 sm:h-5 lg:w-4 lg:h-4 xl:w-5 xl:h-5 text-[#b88e4c] group-hover:rotate-12 transition-transform duration-300" />
            </div>
          </div>
          <div className="min-w-0 lg:min-w-fit">
            <span className="font-italiana text-[clamp(0.8rem,4.2vw,1.25rem)] sm:text-xl lg:text-lg xl:text-2xl font-normal tracking-[0.12em] lg:tracking-[0.1em] xl:tracking-[0.18em] text-[#2c1d17] block leading-none group-hover:text-[#b88e4c] transition-colors truncate lg:whitespace-nowrap lg:overflow-visible">
              S I A  G E M S
            </span>
            <span className="hidden sm:block font-bodoni text-[7px] lg:text-[7px] xl:text-[8px] uppercase tracking-[0.2em] xl:tracking-[0.25em] text-[#8c6a30] mt-1 font-semibold whitespace-nowrap">
              HAUTE JOAILLERIE
            </span>
          </div>
        </button>

        {/* Desktop Navigation with Generous Spacing */}
        <nav className="hidden lg:flex items-center gap-3 xl:gap-8 2xl:gap-10 shrink min-w-0">
          {navLinks.map((link) => {
            const isActive = activeTab === link.id;
            return (
              <button
                key={link.id}
                onClick={() => onNavigate(link.id)}
                className={`font-montserrat text-[10px] xl:text-[11px] 2xl:text-xs tracking-[0.08em] xl:tracking-[0.15em] uppercase font-semibold transition-all duration-300 relative py-1 cursor-pointer bg-transparent border-none whitespace-nowrap shrink-0 ${
                  isActive ? 'text-[#b88e4c] font-bold' : 'text-[#5c4a40] hover:text-[#2c1d17]'
                }`}
              >
                {link.label}
                {isActive && (
                  <span className="absolute bottom-0 left-0 right-0 h-[2px] bg-gradient-to-r from-[#c5a059] to-[#b88e4c] rounded-full animate-fadeIn" />
                )}
              </button>
            );
          })}
        </nav>

        {/* Right Action Icons & Controls */}
        <div className="flex items-center gap-1.5 sm:gap-3 lg:gap-2 xl:gap-4 shrink-0">
          
          {/* Quick Search Toggle */}
          <div className="relative">
            {searchOpen ? (
              <div className="absolute right-0 top-full mt-2 sm:static sm:mt-0 flex items-center bg-[#f4ece1] border border-[#c5a059]/40 rounded-full px-3 py-2 sm:py-1.5 animate-fadeIn z-50 w-[min(78vw,20rem)] sm:w-auto shadow-lg sm:shadow-none">
                <Search className="w-3.5 h-3.5 text-[#8c6a30] mr-2 shrink-0" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search 111 pieces..."
                  autoFocus
                  className="bg-transparent border-none text-xs text-[#2c1d17] focus:outline-none w-full sm:w-32 xl:w-36 font-montserrat min-w-0"
                />
                <button 
                  onClick={closeSearch}
                  className="text-[#7d6a5d] hover:text-[#2c1d17] ml-1 cursor-pointer shrink-0 p-1 -m-1"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              </div>
            ) : (
              <button
                onClick={() => setSearchOpen(true)}
                className="p-2.5 lg:p-2 xl:p-2.5 rounded-full bg-[#f4ece1]/80 hover:bg-[#f4ece1] text-[#2c1d17] transition-all border border-[#c5a059]/30 cursor-pointer"
                title="Search Products"
              >
                <Search className="w-4 h-4 text-[#8c6a30]" />
              </button>
            )}
          </div>

          {/* Wishlist Icon */}
          <button
            onClick={onOpenWishlist}
            className="p-2.5 lg:p-2 xl:p-2.5 rounded-full bg-[#f4ece1]/80 hover:bg-[#f4ece1] text-[#2c1d17] transition-all border border-[#c5a059]/30 relative cursor-pointer"
            title="View Wishlist"
          >
            <Heart className="w-4 h-4 text-[#8c6a30]" />
            {wishlistCount > 0 && (
              <span className="absolute -top-1 -right-1 w-4 h-4 rounded-full bg-[#b88e4c] text-white text-[9px] font-montserrat font-bold flex items-center justify-center animate-scaleUp">
                {wishlistCount}
              </span>
            )}
          </button>

          {/* Direct Concierge Inquiry Button */}
          <button
            onClick={onOpenEnquiryModal}
            className="hidden sm:inline-flex btn-chocolate !py-2 !px-4 lg:!py-2 lg:!px-3.5 xl:!py-2.5 xl:!px-5 text-[10px] xl:text-xs font-semibold cursor-pointer shrink-0"
          >
            <Mail className="w-3.5 h-3.5 text-[#d4af37]" />
            Inquire
          </button>

          {/* Mobile Menu Toggle */}
          <button
            onClick={() => setMobileMenuOpen(true)}
            className="lg:hidden p-2.5 rounded-full bg-[#f4ece1] text-[#2c1d17] border border-[#c5a059]/30 cursor-pointer"
            aria-label="Open menu"
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-nav-drawer"
          >
            <Menu className="w-5 h-5" />
          </button>

        </div>

      </div>

      {/* Mobile Menu Overlay */}
      {mobileMenuOpen && (
        <>
          {/* Backdrop - clicking outside the drawer closes it */}
          <div
            className="lg:hidden fixed inset-0 bg-[#2c1d17]/55 backdrop-blur-sm z-[90] animate-fadeIn"
            onClick={() => setMobileMenuOpen(false)}
            aria-hidden="true"
          />

          {/* Sliding Drawer Panel */}
          <div
            id="mobile-nav-drawer"
            className="lg:hidden fixed top-0 right-0 bottom-0 w-[82%] max-w-sm bg-[#faf6f0] z-[100] shadow-2xl flex flex-col overflow-y-auto"
            role="dialog"
            aria-modal="true"
          >
            {/* Drawer Header */}
            <div className="flex items-center justify-between px-6 py-5 border-b border-[#3d291f]/10 shrink-0">
              <div className="flex items-center gap-2.5">
                <div className="w-8 h-8 rounded-full bg-gradient-to-br from-[#d4af37] via-[#b88e4c] to-[#3d291f] p-[1px]">
                  <div className="w-full h-full bg-[#faf6f0] rounded-full flex items-center justify-center">
                    <Gem className="w-4 h-4 text-[#b88e4c]" />
                  </div>
                </div>
                <span className="font-italiana text-lg tracking-[0.12em] text-[#2c1d17]">
                  S I A  G E M S
                </span>
              </div>
              <button
                onClick={() => setMobileMenuOpen(false)}
                className="p-2.5 rounded-full bg-[#f4ece1] text-[#2c1d17] border border-[#c5a059]/30 cursor-pointer"
                aria-label="Close menu"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Nav Links */}
            <nav className="flex-1 px-6 py-4 space-y-1">
              {navLinks.map((link) => (
                <button
                  key={link.id}
                  onClick={() => {
                    onNavigate(link.id);
                    setMobileMenuOpen(false);
                  }}
                  className={`block w-full text-left py-3.5 font-italiana text-lg tracking-wider transition-colors cursor-pointer border-b border-[#3d291f]/5 ${
                    activeTab === link.id ? 'text-[#b88e4c] font-bold' : 'text-[#2c1d17]'
                  }`}
                >
                  {link.label}
                </button>
              ))}
            </nav>

            {/* Drawer Footer Action */}
            <div className="px-6 py-6 border-t border-[#3d291f]/10 shrink-0">
              <button
                onClick={() => {
                  onOpenEnquiryModal();
                  setMobileMenuOpen(false);
                }}
                className="btn-gold-light w-full justify-center !py-3.5 text-xs cursor-pointer"
              >
                <Mail className="w-4 h-4" />
                Inquire via info@siagems.com
              </button>
            </div>
          </div>
        </>
      )}
    </header>
  );
}
