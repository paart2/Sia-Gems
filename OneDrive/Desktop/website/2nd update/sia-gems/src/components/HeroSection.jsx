import React from 'react';
import { ArrowRight, Sparkles, Gem, Award, ShieldCheck } from 'lucide-react';

export default function HeroSection({ onExplore, onBespoke }) {
  return (
    <section className="relative pt-32 sm:pt-40 lg:pt-44 pb-24 sm:pb-28 lg:pb-32 px-5 sm:px-6 md:px-12 max-w-7xl mx-auto overflow-hidden">
      
      {/* Soft Light Background Glows */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-radial from-[#c5a059]/15 via-[#b88e4c]/5 to-transparent rounded-full blur-3xl pointer-events-none" />

      <div className="relative z-10 text-center max-w-4xl mx-auto">
        
        {/* Shimmering Sub-badge */}
        <div className="inline-flex flex-wrap items-center justify-center gap-2 sm:gap-2.5 px-4 sm:px-6 py-2 rounded-full border border-[#c5a059]/40 bg-[#f4ece1]/80 backdrop-blur-md text-[#8c6a30] text-[10px] sm:text-xs font-montserrat tracking-[0.12em] sm:tracking-[0.25em] uppercase mb-8 sm:mb-10 font-semibold shadow-sm max-w-full text-center">
          <Sparkles className="w-3.5 h-3.5 text-[#b88e4c] animate-pulse shrink-0" />
          <span>Haute Joaillerie • Est. 2004</span>
        </div>

        {/* Hero Title with Italiana Jewelry Display Font */}
        <h1 className="font-italiana text-[clamp(2rem,8.5vw,3.75rem)] sm:text-7xl lg:text-8xl font-normal text-[#2c1d17] tracking-tight leading-[1.15] sm:leading-[1.1] mb-6 sm:mb-8 break-words px-1">
          CRAFTED FOR THE <br />
          <span className="text-gold-gradient italic font-serif">EXTRAORDINARY</span>
        </h1>

        {/* Hero Subtitle in Cormorant Garamond */}
        <p className="font-garamond text-lg sm:text-2xl md:text-3xl text-[#5c4a40] font-light max-w-3xl mx-auto mb-12 sm:mb-14 leading-relaxed italic px-2">
          "Where pure light meets 20 years of bespoke gemology. Handcrafted gold settings & rare gemstones tailored for generations."
        </p>

        {/* Primary Call to Action Buttons */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 sm:gap-6 mb-16 sm:mb-20 w-full">
          <button onClick={onExplore} className="btn-gold-light cursor-pointer shadow-lg shadow-[#b88e4c]/20 w-full sm:w-auto justify-center !text-[10px] sm:!text-xs">
            <span>Explore 111 Masterpieces</span>
            <ArrowRight className="w-4 h-4 shrink-0" />
          </button>
          
          <button onClick={onBespoke} className="btn-chocolate cursor-pointer w-full sm:w-auto justify-center !text-[10px] sm:!text-xs">
            <Gem className="w-4 h-4 text-[#d4af37] shrink-0" />
            <span>Bespoke 3D Experience</span>
          </button>
        </div>

        {/* Trust & Guarantee Indicators */}
        <div className="pt-10 border-t border-[#3d291f]/10 grid grid-cols-1 sm:grid-cols-3 gap-8 max-w-3xl mx-auto text-[#7d6a5d] font-montserrat text-xs tracking-wider uppercase font-medium">
          <div className="flex items-center justify-center gap-2.5">
            <ShieldCheck className="w-4 h-4 text-[#b88e4c]" />
            <span>Limited Lifetime Guarantee</span>
          </div>
          <div className="flex items-center justify-center gap-2.5">
            <Award className="w-4 h-4 text-[#b88e4c]" />
            <span>100% Certified Gemstones</span>
          </div>
          <div className="flex items-center justify-center gap-2.5">
            <Gem className="w-4 h-4 text-[#b88e4c]" />
            <span>Direct Concierge Service</span>
          </div>
        </div>

      </div>

    </section>
  );
}
