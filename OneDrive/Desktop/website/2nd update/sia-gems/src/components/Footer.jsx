import React from 'react';
import { Gem, Mail, ShieldCheck, ArrowUp } from 'lucide-react';

export default function Footer({ onNavigate }) {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-[#2c1d17] border-t border-[#c5a059]/30 pt-16 pb-8 px-6 relative text-[#faf6f0]">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-10 mb-12">
        
        {/* Brand Info */}
        <div className="md:col-span-1">
          <div className="flex items-center gap-3.5 mb-4">
            <div className="w-9 h-9 rounded-full bg-gradient-to-br from-[#d4af37] via-[#b88e4c] to-[#3d291f] p-[1px]">
              <div className="w-full h-full bg-[#faf6f0] rounded-full flex items-center justify-center">
                <Gem className="w-4 h-4 text-[#b88e4c]" />
              </div>
            </div>
            <span className="font-italiana text-2xl font-normal tracking-[0.2em] text-[#faf6f0]">
              S I A  G E M S
            </span>
          </div>
          
          <p className="font-garamond text-base text-[#e8d0a9] italic mb-4 font-light">
            "Sia means Victory — symbolizing purity, positivity, and an eternal light."
          </p>

          <p className="font-montserrat text-xs text-[#e8d0a9]/70 leading-relaxed font-light">
            Independent, family-owned jewelers with over 20 years of bespoke gemstone craftsmanship.
          </p>
        </div>

        {/* Collections Links */}
        <div>
          <h4 className="font-italiana text-lg font-normal text-white uppercase tracking-wider mb-4 border-b border-[#c5a059]/25 pb-2 inline-block">
            Jewelry Collections
          </h4>
          <ul className="space-y-2 font-montserrat text-xs text-[#e8d0a9]/80">
            {['Bracelets (25)', 'Earrings (53)', 'Rings (17)', 'Pendants (16)', 'Mens (6)'].map((item) => (
              <li key={item}>
                <button 
                  onClick={() => onNavigate('collections')} 
                  className="hover:text-white transition-colors cursor-pointer bg-transparent border-none p-0 text-left font-montserrat text-xs text-[#e8d0a9]/80"
                >
                  {item}
                </button>
              </li>
            ))}
          </ul>
        </div>

        {/* Client Care & Warranty */}
        <div>
          <h4 className="font-italiana text-lg font-normal text-white uppercase tracking-wider mb-4 border-b border-[#c5a059]/25 pb-2 inline-block">
            Client Care & Services
          </h4>
          <ul className="space-y-2 font-montserrat text-xs text-[#e8d0a9]/80">
            <li>
              <button onClick={() => onNavigate('bespoke')} className="hover:text-white transition-colors cursor-pointer bg-transparent border-none p-0 text-left font-montserrat text-xs text-[#e8d0a9]/80">
                Bespoke 3D Design Experience
              </button>
            </li>
            <li>
              <button onClick={() => onNavigate('warranty')} className="hover:text-white transition-colors cursor-pointer bg-transparent border-none p-0 text-left font-montserrat text-xs text-[#e8d0a9]/80">
                Limited Lifetime Warranty
              </button>
            </li>
            <li>
              <button onClick={() => onNavigate('birthstones')} className="hover:text-white transition-colors cursor-pointer bg-transparent border-none p-0 text-left font-montserrat text-xs text-[#e8d0a9]/80">
                Birthstone Guide
              </button>
            </li>
            <li>
              <button onClick={() => onNavigate('about')} className="hover:text-white transition-colors cursor-pointer bg-transparent border-none p-0 text-left font-montserrat text-xs text-[#e8d0a9]/80">
                About Our 20-Year Legacy
              </button>
            </li>
            <li>
              <button onClick={() => onNavigate('contact')} className="hover:text-white transition-colors cursor-pointer bg-transparent border-none p-0 text-left font-montserrat text-xs text-[#e8d0a9]/80">
                Contact & Showroom Concierge
              </button>
            </li>
          </ul>
        </div>

        {/* Contact Info */}
        <div>
          <h4 className="font-italiana text-lg font-normal text-white uppercase tracking-wider mb-4 border-b border-[#c5a059]/25 pb-2 inline-block">
            Get In Touch
          </h4>
          
          <div className="space-y-3 font-montserrat text-xs text-[#e8d0a9]">
            <div className="flex items-center gap-2">
              <Mail className="w-4 h-4 text-[#d4af37] shrink-0" />
              <a href="mailto:info@siagems.com" className="hover:text-white transition-colors font-semibold text-white">
                info@siagems.com
              </a>
            </div>

            <div className="flex items-center gap-2 text-[#e8d0a9]/80 pt-2">
              <ShieldCheck className="w-4 h-4 text-[#d4af37] shrink-0" />
              <span>Certified 100% Genuine Gemstones</span>
            </div>
          </div>
        </div>

      </div>

      {/* Bottom Legal & Copyright Bar */}
      <div className="max-w-7xl mx-auto border-t border-white/10 pt-6 flex flex-col md:flex-row items-center justify-between gap-4 font-montserrat text-[11px] text-[#e8d0a9]/60">
        <div>
          © {new Date().getFullYear()} Sia Gems. All rights reserved. Registered Trademark.
        </div>

        <div className="flex items-center gap-6">
          <span className="hover:text-white cursor-pointer">Terms & Conditions</span>
          <span className="hover:text-white cursor-pointer">Privacy Policy</span>
          <span className="hover:text-white cursor-pointer">Shipping & Returns</span>
        </div>

        <button
          onClick={scrollToTop}
          className="p-2.5 rounded-full bg-white/10 border border-white/20 text-[#e8d0a9] hover:text-white hover:border-[#d4af37] transition-all cursor-pointer"
          title="Back to Top"
        >
          <ArrowUp className="w-4 h-4" />
        </button>
      </div>

    </footer>
  );
}
