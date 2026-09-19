import React from 'react';
import { ArrowUpRight } from 'lucide-react';

export default function CategorySection({ selectedCategory, onSelectCategory }) {
  const categories = [
    {
      id: 'Bracelets',
      name: 'Bracelets & Bangles',
      count: '25 Masterpieces',
      image: 'https://images.unsplash.com/photo-1639065643006-e217c4fee12e?auto=format&fit=crop&w=800&q=80',
      description: 'Diamond tennis bracelets, solid gold cuffs & rare gem strands.'
    },
    {
      id: 'Earrings',
      name: 'Earrings & Studs',
      count: '53 Masterpieces',
      image: 'https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?auto=format&fit=crop&w=800&q=80',
      description: 'Chandelier drops, solitaire studs & tanzanite hoops.'
    },
    {
      id: 'Rings',
      name: 'Rings & Bands',
      count: '17 Masterpieces',
      image: 'https://images.unsplash.com/photo-1605100804763-247f67b3557e?auto=format&fit=crop&w=800&q=80',
      description: 'High carat statement rings & bespoke solitaire settings.'
    },
    {
      id: 'Pendants',
      name: 'Pendants & Necklaces',
      count: '16 Masterpieces',
      image: 'https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?auto=format&fit=crop&w=800&q=80',
      description: 'Celestial pendants, teardrop emeralds & solitaire chains.'
    }
  ];

  return (
    <section className="py-24 md:py-32 px-6 md:px-12 max-w-7xl mx-auto">
      
      {/* Section Header */}
      <div className="text-center max-w-3xl mx-auto mb-16 md:mb-20">
        <span className="text-[#8c6a30] text-xs font-montserrat tracking-[0.25em] uppercase font-bold block mb-3">
          Curated High Collections
        </span>
        <h2 className="font-italiana text-4xl sm:text-6xl font-normal text-[#2c1d17] tracking-wide mb-4">
          DISCOVER BY CATEGORY
        </h2>
        <p className="font-garamond text-xl text-[#5c4a40] italic font-light">
          Explore our fine jewelry offerings curated with precision gold craftsmanship and certified gemstones.
        </p>
      </div>

      {/* Categories Visual Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 md:gap-10">
        {categories.map((cat) => {
          const isSelected = selectedCategory === cat.id;
          return (
            <div
              key={cat.id}
              onClick={() => onSelectCategory(cat.id)}
              className={`glass-panel group relative overflow-hidden rounded-3xl cursor-pointer transition-all duration-500 bg-[#ffffff] border-[#c5a059]/30 hover:border-[#b88e4c] flex flex-col justify-between ${
                isSelected ? 'ring-2 ring-[#b88e4c] shadow-xl' : ''
              }`}
            >
              {/* Image Container with Tall Aspect Ratio */}
              <div className="relative aspect-[4/5] overflow-hidden bg-[#f8f3ed]">
                <img
                  src={cat.image}
                  alt={cat.name}
                  className="w-full h-full object-cover object-center group-hover:scale-108 transition-transform duration-700 brightness-98 group-hover:brightness-105"
                  loading="lazy"
                  onError={(e) => {
                    e.target.onerror = null;
                    e.target.src = "https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?auto=format&fit=crop&w=800&q=80";
                  }}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#2c1d17]/50 via-transparent to-transparent opacity-60 group-hover:opacity-40 transition-opacity" />

                {/* Top Badge */}
                <div className="absolute top-4 left-4 z-10">
                  <span className="px-3.5 py-1.5 rounded-full bg-[#faf6f0]/90 backdrop-blur-md border border-[#c5a059]/40 text-[#2c1d17] text-[10px] font-montserrat uppercase tracking-wider font-bold shadow-sm">
                    {cat.count}
                  </span>
                </div>

                {/* Hover Icon */}
                <div className="absolute top-4 right-4 z-10 w-9 h-9 rounded-full bg-[#faf6f0]/90 border border-[#c5a059]/40 flex items-center justify-center text-[#2c1d17] group-hover:bg-[#b88e4c] group-hover:text-white transition-all shadow-sm">
                  <ArrowUpRight className="w-4 h-4" />
                </div>
              </div>

              {/* Card Footer Details */}
              <div className="p-6 flex-1 flex flex-col justify-between">
                <div>
                  <h3 className="font-italiana text-2xl font-normal text-[#2c1d17] group-hover:text-[#b88e4c] transition-colors mb-2">
                    {cat.name}
                  </h3>
                  <p className="font-montserrat text-xs text-[#7d6a5d] leading-relaxed font-light">
                    {cat.description}
                  </p>
                </div>

                <div className="mt-6 pt-4 border-t border-[#3d291f]/10 flex items-center justify-between text-xs font-montserrat font-bold text-[#b88e4c] tracking-wider uppercase">
                  <span>Explore Collection</span>
                  <span className="group-hover:translate-x-1 transition-transform">→</span>
                </div>
              </div>

            </div>
          );
        })}
      </div>

    </section>
  );
}
