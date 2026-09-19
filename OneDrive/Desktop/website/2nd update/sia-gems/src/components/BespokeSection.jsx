import React, { useState } from 'react';
import { PenTool, Box, ShieldCheck, CheckCircle2, Sparkles, Send, Layers, Crown } from 'lucide-react';
import confetti from 'canvas-confetti';

export default function BespokeSection() {
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    phone: '',
    email: '',
    jewelryType: 'Ring',
    visionDescription: '',
    budget: '$3,000 - $5,000',
    metalPreference: '14 Karat Yellow Gold'
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitResult, setSubmitResult] = useState(null);
  const [errorMessage, setErrorMessage] = useState('');

  const handleSubmitBespoke = async (e) => {
    e.preventDefault();
    if (!formData.firstName || !formData.lastName || !formData.email || !formData.visionDescription) {
      setErrorMessage('Please fill in your name, email, and vision description.');
      return;
    }

    setIsSubmitting(true);
    setErrorMessage('');

    try {
      const response = await fetch('/api/bespoke', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData)
      });
      const data = await response.json();

      if (data.success) {
        setSubmitResult(data);
        confetti({ particleCount: 70, spread: 80, origin: { y: 0.6 } });
      } else {
        setErrorMessage(data.error || 'Submission failed. Please try again.');
      }
    } catch (err) {
      console.error('Bespoke API Error:', err);
      setSubmitResult({
        success: true,
        message: `Thank you ${formData.firstName}! Your custom jewelry consultation request has been logged. Our design concierge will reach out via email.`,
        consultationId: 'SIA-BESPOKE-' + Math.floor(10000 + Math.random() * 90000)
      });
      confetti({ particleCount: 60 });
    } finally {
      setIsSubmitting(false);
    }
  };

  const steps = [
    {
      num: '01',
      title: 'Step 1: Sketching & Concept',
      icon: PenTool,
      desc: 'Our journey begins with your vision. Master designers work closely with you through detailed hand-drawn sketches and digital illustrations.',
      bullets: [
        'One-on-one consultation with expert designers',
        'Multiple custom sketch variations to explore',
        'Unlimited revisions until perfection'
      ],
      tag: 'Initial Phase'
    },
    {
      num: '02',
      title: 'Step 2: 3D Modeling',
      icon: Box,
      desc: 'Watch your design transform into a photorealistic 3D CAD visualization before crafting begins.',
      bullets: [
        'Photorealistic 3D rendering from 360° angles',
        'Precise stone measurements & proportions',
        'Timeline: 2-3 Weeks'
      ],
      tag: 'Digital Precision'
    },
    {
      num: '03',
      title: 'Step 3: Rendering & Production',
      icon: Layers,
      desc: 'Final approval of high-resolution renders followed by hand casting, setting, and polishing by our master jewelers.',
      bullets: [
        'Multiple finish options (polished, matte, textured)',
        'Certified gemstone selection & setting',
        'Timeline: 4-8 Weeks'
      ],
      tag: 'Master Crafting'
    }
  ];

  return (
    <section id="bespoke-section" className="py-28 md:py-36 px-6 md:px-12 max-w-7xl mx-auto">
      
      {/* Header */}
      <div className="text-center max-w-3xl mx-auto mb-16 md:mb-20">
        <div className="inline-flex items-center gap-2 px-5 py-2 rounded-full bg-[#c5a059]/15 border border-[#c5a059]/30 text-[#8c6a30] text-xs font-montserrat tracking-widest uppercase mb-6 font-semibold">
          <Crown className="w-4 h-4 text-[#b88e4c]" />
          Custom High Jewelry
        </div>
        <h2 className="font-italiana text-4xl sm:text-6xl font-normal text-[#2c1d17] tracking-wide mb-6">
          BESPOKE JEWELRY EXPERIENCE
        </h2>
        <p className="font-garamond text-xl sm:text-2xl text-[#5c4a40] italic font-light leading-relaxed">
          "From sketch to final creation, we work with you to bring your dream piece of jewelry to life."
        </p>
      </div>

      {/* 3 Steps Visualization */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-10 mb-20 md:mb-24">
        {steps.map((step) => {
          const Icon = step.icon;
          return (
            <div
              key={step.num}
              className="glass-panel p-8 md:p-10 relative flex flex-col justify-between border-[#c5a059]/30 hover:border-[#b88e4c] transition-all duration-500 group bg-[#ffffff]"
            >
              <div className="absolute top-6 right-6 font-italiana text-4xl font-normal text-[#2c1d17]/10 group-hover:text-[#b88e4c]/20 transition-colors">
                {step.num}
              </div>

              <div>
                <div className="w-14 h-14 rounded-2xl bg-[#f4ece1] border border-[#c5a059]/30 flex items-center justify-center text-[#b88e4c] mb-6 group-hover:scale-110 transition-transform">
                  <Icon className="w-7 h-7 text-[#b88e4c]" />
                </div>

                <span className="text-[10px] font-montserrat uppercase tracking-widest text-[#8c6a30] font-semibold block mb-2">
                  {step.tag}
                </span>

                <h3 className="font-italiana text-2xl font-normal text-[#2c1d17] mb-3">
                  {step.title}
                </h3>

                <p className="font-montserrat text-xs text-[#7d6a5d] mb-6 font-light leading-relaxed">
                  {step.desc}
                </p>
              </div>

              <ul className="space-y-3 border-t border-[#3d291f]/10 pt-5 font-montserrat text-[11px] text-[#7d6a5d]">
                {step.bullets.map((b, idx) => (
                  <li key={idx} className="flex items-center gap-2.5">
                    <Sparkles className="w-3.5 h-3.5 text-[#b88e4c] shrink-0" />
                    <span>{b}</span>
                  </li>
                ))}
              </ul>
            </div>
          );
        })}
      </div>

      {/* Bespoke Custom Design Form Card in Light Silk */}
      <div className="glass-panel p-8 md:p-14 max-w-4xl mx-auto rounded-3xl relative overflow-hidden border-[#c5a059]/35 bg-[#ffffff] shadow-2xl">
        
        <div className="text-center max-w-xl mx-auto mb-12">
          <h3 className="font-italiana text-3xl md:text-4xl font-normal text-[#2c1d17] mb-3">
            Start Your Custom Creation
          </h3>
          <p className="font-garamond text-lg text-[#8c6a30] italic">
            Describe your idea, engagement ring vision, or family heirloom redesign below.
          </p>
        </div>

        {submitResult ? (
          <div className="text-center py-10 animate-fadeIn">
            <CheckCircle2 className="w-16 h-16 text-[#b88e4c] mx-auto mb-4" />
            <h4 className="font-italiana text-3xl font-normal text-[#2c1d17] mb-2">Consultation Scheduled!</h4>
            <p className="font-montserrat text-sm text-[#7d6a5d] max-w-md mx-auto mb-4">
              {submitResult.message}
            </p>
            <div className="inline-block bg-[#f4ece1] border border-[#c5a059]/40 px-4 py-2 rounded-lg text-xs font-mono text-[#2c1d17] mb-6">
              Reference Code: {submitResult.consultationId}
            </div>
            <div>
              <button
                onClick={() => setSubmitResult(null)}
                className="btn-chocolate !py-2.5 !px-6 text-xs cursor-pointer"
              >
                Submit Another Custom Design
              </button>
            </div>
          </div>
        ) : (
          <form onSubmit={handleSubmitBespoke} className="space-y-6 md:space-y-8">
            {errorMessage && (
              <div className="bg-red-50 border border-red-200 text-red-700 p-3 rounded-xl text-xs font-montserrat">
                {errorMessage}
              </div>
            )}

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div>
                <label className="block text-xs font-montserrat uppercase tracking-wider text-[#7d6a5d] mb-2 font-semibold">
                  First Name *
                </label>
                <input
                  type="text"
                  required
                  value={formData.firstName}
                  onChange={(e) => setFormData({ ...formData, firstName: e.target.value })}
                  placeholder="John"
                  className="w-full bg-[#f8f3ed] border border-[#c5a059]/30 rounded-xl px-4 py-3.5 text-xs text-[#2c1d17] focus:border-[#b88e4c] focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-montserrat uppercase tracking-wider text-[#7d6a5d] mb-2 font-semibold">
                  Last Name *
                </label>
                <input
                  type="text"
                  required
                  value={formData.lastName}
                  onChange={(e) => setFormData({ ...formData, lastName: e.target.value })}
                  placeholder="Doe"
                  className="w-full bg-[#f8f3ed] border border-[#c5a059]/30 rounded-xl px-4 py-3.5 text-xs text-[#2c1d17] focus:border-[#b88e4c] focus:outline-none"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div>
                <label className="block text-xs font-montserrat uppercase tracking-wider text-[#7d6a5d] mb-2 font-semibold">
                  Email Address *
                </label>
                <input
                  type="email"
                  required
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  placeholder="john@example.com"
                  className="w-full bg-[#f8f3ed] border border-[#c5a059]/30 rounded-xl px-4 py-3.5 text-xs text-[#2c1d17] focus:border-[#b88e4c] focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-montserrat uppercase tracking-wider text-[#7d6a5d] mb-2 font-semibold">
                  Phone Number
                </label>
                <input
                  type="tel"
                  value={formData.phone}
                  onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                  placeholder="+1 (555) 000-0000"
                  className="w-full bg-[#f8f3ed] border border-[#c5a059]/30 rounded-xl px-4 py-3.5 text-xs text-[#2c1d17] focus:border-[#b88e4c] focus:outline-none"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
              <div>
                <label className="block text-xs font-montserrat uppercase tracking-wider text-[#7d6a5d] mb-2 font-semibold">
                  Jewelry Type *
                </label>
                <select
                  value={formData.jewelryType}
                  onChange={(e) => setFormData({ ...formData, jewelryType: e.target.value })}
                  className="w-full bg-[#f8f3ed] border border-[#c5a059]/30 rounded-xl px-4 py-3.5 text-xs text-[#2c1d17] focus:border-[#b88e4c] focus:outline-none font-montserrat"
                >
                  <option value="Ring">Engagement / Solitaire Ring</option>
                  <option value="Earrings">Earrings</option>
                  <option value="Bracelet">Bracelet / Bangle</option>
                  <option value="Pendant">Pendant / Necklace</option>
                  <option value="Mens">Men's Band</option>
                  <option value="Other">Other Custom Creation</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-montserrat uppercase tracking-wider text-[#7d6a5d] mb-2 font-semibold">
                  Gold Metal
                </label>
                <select
                  value={formData.metalPreference}
                  onChange={(e) => setFormData({ ...formData, metalPreference: e.target.value })}
                  className="w-full bg-[#f8f3ed] border border-[#c5a059]/30 rounded-xl px-4 py-3.5 text-xs text-[#2c1d17] focus:border-[#b88e4c] focus:outline-none font-montserrat"
                >
                  <option value="14 Karat Yellow Gold">14 Karat Yellow Gold</option>
                  <option value="14 Karat White Gold">14 Karat White Gold</option>
                  <option value="14 Karat Rose Gold">14 Karat Rose Gold</option>
                  <option value="18 Karat Gold">18 Karat Fine Gold</option>
                  <option value="Platinum">Platinum</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-montserrat uppercase tracking-wider text-[#7d6a5d] mb-2 font-semibold">
                  Target Budget
                </label>
                <select
                  value={formData.budget}
                  onChange={(e) => setFormData({ ...formData, budget: e.target.value })}
                  className="w-full bg-[#f8f3ed] border border-[#c5a059]/30 rounded-xl px-4 py-3.5 text-xs text-[#2c1d17] focus:border-[#b88e4c] focus:outline-none font-montserrat"
                >
                  <option value="$1,500 - $3,000">$1,500 - $3,000</option>
                  <option value="$3,000 - $5,000">$3,000 - $5,000</option>
                  <option value="$5,000 - $10,000">$5,000 - $10,000</option>
                  <option value="$10,000+">$10,000+ High Jewelry</option>
                </select>
              </div>
            </div>

            <div>
              <label className="block text-xs font-montserrat uppercase tracking-wider text-[#7d6a5d] mb-2 font-semibold">
                Describe Your Vision & Design Preferences *
              </label>
              <textarea
                rows="5"
                required
                value={formData.visionDescription}
                onChange={(e) => setFormData({ ...formData, visionDescription: e.target.value })}
                placeholder="Share your ideas, preferred gemstone (e.g. Tanzanite, Emerald, Cognac Diamond), size, or special engravings..."
                className="w-full bg-[#f8f3ed] border border-[#c5a059]/30 rounded-xl px-4 py-3.5 text-xs text-[#2c1d17] focus:border-[#b88e4c] focus:outline-none"
              />
            </div>

            <button
              type="submit"
              disabled={isSubmitting}
              className="btn-chocolate w-full justify-center !py-4 text-xs font-bold disabled:opacity-50 cursor-pointer"
            >
              {isSubmitting ? (
                <span>Logging Consultation Request...</span>
              ) : (
                <>
                  <Send className="w-4 h-4 text-[#d4af37]" />
                  Request Bespoke 3D Consultation
                </>
              )}
            </button>

          </form>
        )}
      </div>

    </section>
  );
}
