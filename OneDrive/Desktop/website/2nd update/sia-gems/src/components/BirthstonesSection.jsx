import React, { useState } from 'react';
import { BIRTHSTONES } from '../data/birthstonesData';
import { Sparkles, Calendar, ArrowRight } from 'lucide-react';

export default function BirthstonesSection({ onSelectGemstone }) {
  const [selectedMonth, setSelectedMonth] = useState('January');

  const activeStone = BIRTHSTONES.find((b) => b.month === selectedMonth) || BIRTHSTONES[0];

  return (
    <section id="birthstones-section" className="py-28 md:py-36 px-6 md:px-12 max-w-7xl mx-auto">
      
      {/* Header */}
      <div className="text-center max-w-3xl mx-auto mb-16 md:mb-20">
        <div className="inline-flex items-center gap-2 px-5 py-2 rounded-full bg-[#c5a059]/15 border border-[#c5a059]/30 text-[#8c6a30] text-xs font-montserrat tracking-widest uppercase mb-6 font-semibold">
          <Sparkles className="w-4 h-4 text-[#b88e4c]" />
          Celestial Guide
        </div>
        <h2 className="font-italiana text-4xl sm:text-6xl font-normal text-[#2c1d17] tracking-wide mb-6">
          DISCOVER YOUR BIRTHSTONE
        </h2>
        <p className="font-garamond text-xl sm:text-2xl text-[#5c4a40] italic font-light leading-relaxed">
          "Every gemstone carries centuries of lore, healing energy, and celestial elegance. Select your birth month to reveal your signature gem."
        </p>
      </div>

      {/* Month Selection Bar */}
      <div className="flex flex-wrap items-center justify-center gap-3 mb-16 max-w-5xl mx-auto">
        {BIRTHSTONES.map((stone) => {
          const isSelected = selectedMonth === stone.month;
          return (
            <button
              key={stone.month}
              onClick={() => setSelectedMonth(stone.month)}
              className={`px-5 py-2.5 rounded-full font-montserrat text-xs uppercase tracking-wider font-semibold transition-all duration-300 flex items-center gap-2 cursor-pointer ${
                isSelected
                  ? 'bg-gradient-to-r from-[#3d291f] to-[#2c1d17] text-[#faf6f0] shadow-lg shadow-[#2c1d17]/20 border border-[#b88e4c]/50 font-bold scale-105'
                  : 'bg-[#f4ece1]/80 text-[#5c4a40] hover:bg-[#3d291f]/10 hover:text-[#2c1d17] border border-[#c5a059]/20'
              }`}
            >
              <span
                className="w-2.5 h-2.5 rounded-full shrink-0 border border-black/10"
                style={{ backgroundColor: stone.colorHex }}
              />
              <span>{stone.month}</span>
            </button>
          );
        })}
      </div>

      {/* Detailed Featured Birthstone Showcase Card */}
      <div className="glass-panel p-8 md:p-14 max-w-5xl mx-auto rounded-3xl relative overflow-hidden border-[#c5a059]/35 bg-[#ffffff] shadow-2xl">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          
          {/* Left Column: Image Showcase */}
          <div className="relative aspect-square rounded-2xl overflow-hidden bg-[#f8f3ed] border border-[#c5a059]/20 shadow-md">
            <img
              src={activeStone.image}
              alt={activeStone.stone}
              className="w-full h-full object-cover object-center transform hover:scale-105 transition-transform duration-700"
              onError={(e) => {
                e.target.src = "https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?auto=format&fit=crop&w=800&q=80";
              }}
            />
            
            <div className="absolute top-4 left-4 bg-[#faf6f0]/95 backdrop-blur-md px-4 py-1.5 rounded-full border border-[#c5a059]/40 text-[#2c1d17] text-xs font-montserrat uppercase font-bold tracking-widest flex items-center gap-2 shadow-sm">
              <Calendar className="w-3.5 h-3.5 text-[#b88e4c]" />
              {activeStone.month} Birthstone
            </div>
          </div>

          {/* Right Column: Gem Details & Lore */}
          <div className="space-y-6">
            <div>
              <span className="text-xs font-montserrat uppercase tracking-[0.25em] text-[#b88e4c] font-semibold block mb-2">
                Zodiac Significance: {activeStone.zodiac}
              </span>

              <h3 className="font-italiana text-4xl sm:text-5xl font-normal text-[#2c1d17] leading-tight mb-4">
                {activeStone.stone}
              </h3>

              <p className="font-garamond text-xl text-[#5c4a40] italic font-light leading-relaxed mb-6">
                "{activeStone.meaning}"
              </p>
            </div>

            {/* Lore Details Grid */}
            <div className="bg-[#f4ece1]/70 border border-[#c5a059]/20 p-6 rounded-2xl space-y-4 font-montserrat text-xs text-[#7d6a5d]">
              <div>
                <span className="text-[#8c6a30] uppercase font-bold block mb-1 tracking-wider text-[10px]">
                  Historical Lore & Origins
                </span>
                <p className="leading-relaxed font-light text-[#2c1d17]">{activeStone.history}</p>
              </div>

              <div className="pt-3 border-t border-[#3d291f]/10 grid grid-cols-2 gap-4">
                <div>
                  <span className="text-[#8c6a30] uppercase font-bold block mb-0.5 tracking-wider text-[9px]">
                    Signature Color
                  </span>
                  <span className="font-semibold text-[#2c1d17]">{activeStone.color}</span>
                </div>
                <div>
                  <span className="text-[#8c6a30] uppercase font-bold block mb-0.5 tracking-wider text-[9px]">
                    Mohs Hardness
                  </span>
                  <span className="font-semibold text-[#2c1d17]">{activeStone.hardness || '7.5 - 8.0'}</span>
                </div>
              </div>
            </div>

            <button
              onClick={() => onSelectGemstone(activeStone.stone)}
              className="btn-chocolate w-full justify-center !py-4 text-xs font-bold cursor-pointer"
            >
              <span>Explore {activeStone.stone} Creations in Catalog</span>
              <ArrowRight className="w-4 h-4 text-[#d4af37]" />
            </button>

          </div>

        </div>
      </div>

    </section>
  );
}
