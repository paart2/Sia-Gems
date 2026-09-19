import React from 'react';
import { Award, Gem, Heart, ShieldCheck, Clock } from 'lucide-react';

export default function AboutSection() {
  const stats = [
    { value: '20+', label: 'Years of Craftsmanship' },
    { value: '111', label: 'Curated Masterpieces' },
    { value: '100%', label: 'Certified Rare Gems' },
    { value: '10k+', label: 'Delighted Collectors' },
  ];

  return (
    <section id="about-section" className="py-28 md:py-36 px-6 md:px-12 max-w-7xl mx-auto">
      
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
        
        {/* Left Column: Image Gallery Grid */}
        <div className="relative">
          <div className="relative aspect-[4/5] rounded-3xl overflow-hidden shadow-2xl border border-[#c5a059]/30 bg-[#f8f3ed]">
            <img
              src="https://images.unsplash.com/photo-1573408301185-9146fe634ad0?auto=format&fit=crop&w=1000&q=80"
              alt="Sia Gems Workshop Craftsmanship"
              className="w-full h-full object-cover object-center"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#2c1d17]/40 via-transparent to-transparent" />
          </div>

          {/* Floating Badge */}
          <div className="absolute -bottom-8 -right-6 md:bottom-8 md:-right-8 glass-panel p-6 max-w-xs border-[#c5a059]/40 bg-[#ffffff] shadow-2xl rounded-2xl hidden sm:block">
            <div className="flex items-center gap-3 mb-2">
              <div className="w-10 h-10 rounded-full bg-[#f4ece1] border border-[#c5a059]/30 flex items-center justify-center text-[#b88e4c]">
                <Clock className="w-5 h-5" />
              </div>
              <div>
                <span className="font-italiana text-2xl font-normal text-[#2c1d17] block leading-none">
                  EST. 2004
                </span>
                <span className="font-montserrat text-[10px] uppercase text-[#8c6a30] font-semibold">
                  Independent Family Jewelers
                </span>
              </div>
            </div>
            <p className="font-montserrat text-[11px] text-[#7d6a5d] leading-relaxed font-light">
              Crafting fine gold and rare gemstone creations for over two decades.
            </p>
          </div>
        </div>

        {/* Right Column: Heritage Narrative */}
        <div className="space-y-8">
          <div>
            <div className="inline-flex items-center gap-2 px-5 py-2 rounded-full bg-[#c5a059]/15 border border-[#c5a059]/30 text-[#8c6a30] text-xs font-montserrat tracking-widest uppercase mb-6 font-semibold">
              <Gem className="w-4 h-4 text-[#b88e4c]" />
              Our 20-Year Legacy
            </div>

            <h2 className="font-italiana text-4xl sm:text-6xl font-normal text-[#2c1d17] tracking-wide mb-6 leading-tight">
              SIA MEANS VICTORY, <br />
              <span className="text-gold-gradient italic font-serif">PURITY & ETERNAL LIGHT</span>
            </h2>

            <p className="font-garamond text-xl text-[#5c4a40] italic font-light leading-relaxed mb-6">
              "We believe that fine jewelry is more than an accessory — it is an heirloom that carries memories, love, and light across generations."
            </p>

            <p className="font-montserrat text-xs text-[#7d6a5d] leading-relaxed font-light mb-8">
              Founded over 20 years ago as an independent family-owned workshop, Sia Gems specializes in sourcing rare colored gemstones — from deep Tanzanites and vibrant Colombian Emeralds to natural Cognac Diamonds — set in 14k and 18k solid gold settings.
            </p>
          </div>

          {/* Key Stats Bar */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-6 pt-6 border-t border-[#3d291f]/10">
            {stats.map((stat, idx) => (
              <div key={idx} className="text-center sm:text-left">
                <span className="font-italiana text-3xl md:text-4xl font-normal text-[#2c1d17] block mb-1">
                  {stat.value}
                </span>
                <span className="font-montserrat text-[10px] uppercase text-[#8c6a30] font-semibold tracking-wider block">
                  {stat.label}
                </span>
              </div>
            ))}
          </div>

        </div>

      </div>

    </section>
  );
}
