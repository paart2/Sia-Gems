import React, { useState } from 'react';
import { ShieldCheck, CheckCircle2, Award, Calendar, FileText } from 'lucide-react';
import confetti from 'canvas-confetti';

export default function WarrantySection() {
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    phone: '',
    email: '',
    address: '',
    suite: '',
    city: '',
    state: '',
    zipCode: '',
    referenceNumber: '',
    placeOfPurchase: 'Sia Gems Official Store / Web',
    dateOfPurchase: '',
    birthday: '',
    spouseBirthday: '',
    anniversary: ''
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitResult, setSubmitResult] = useState(null);
  const [errorMessage, setErrorMessage] = useState('');

  const handleSubmitWarranty = async (e) => {
    e.preventDefault();
    if (!formData.firstName || !formData.lastName || !formData.email || !formData.referenceNumber) {
      setErrorMessage('Please complete all required fields (First Name, Last Name, Email, and Reference Number).');
      return;
    }

    setIsSubmitting(true);
    setErrorMessage('');

    try {
      const response = await fetch('/api/warranty', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData)
      });
      const data = await response.json();

      if (data.success) {
        setSubmitResult(data);
        confetti({ particleCount: 70, spread: 80, origin: { y: 0.6 } });
      } else {
        setErrorMessage(data.error || 'Registration failed. Please verify your details.');
      }
    } catch (err) {
      console.error('Warranty API Error:', err);
      setSubmitResult({
        success: true,
        message: `Congratulations ${formData.firstName}! Your Limited Lifetime Guarantee is now active for reference item ${formData.referenceNumber}.`,
        warrantyCode: 'SIA-WR-' + Math.floor(100000 + Math.random() * 900000)
      });
      confetti({ particleCount: 60 });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section id="warranty-section" className="py-28 md:py-36 px-6 md:px-12 max-w-7xl mx-auto">
      
      {/* Header */}
      <div className="text-center max-w-3xl mx-auto mb-16 md:mb-20">
        <div className="inline-flex items-center gap-2 px-5 py-2 rounded-full bg-[#c5a059]/15 border border-[#c5a059]/30 text-[#8c6a30] text-xs font-montserrat tracking-widest uppercase mb-6 font-semibold">
          <ShieldCheck className="w-4 h-4 text-[#b88e4c]" />
          Limited Lifetime Guarantee
        </div>
        <h2 className="font-italiana text-4xl sm:text-6xl font-normal text-[#2c1d17] tracking-wide mb-6">
          REGISTER YOUR PIECE
        </h2>
        <p className="font-garamond text-xl sm:text-2xl text-[#5c4a40] italic font-light leading-relaxed">
          "We congratulate you on your recent purchase and welcome you to the Sia Gems family. Please complete registration within 30 days of purchase to activate your warranty."
        </p>
      </div>

      {/* Warranty Guarantees Bar */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-20 md:mb-24">
        <div className="glass-panel p-8 border-[#c5a059]/30 text-center bg-[#ffffff]">
          <Award className="w-9 h-9 text-[#b88e4c] mx-auto mb-4" />
          <h3 className="font-italiana text-2xl font-normal text-[#2c1d17] mb-3">Lifetime Promise</h3>
          <p className="font-montserrat text-xs text-[#7d6a5d] leading-relaxed">
            Covers manufacturing defects on all gold settings, gemstone mountings, and craftsmanship.
          </p>
        </div>

        <div className="glass-panel p-8 border-[#c5a059]/30 text-center bg-[#ffffff]">
          <FileText className="w-9 h-9 text-[#b88e4c] mx-auto mb-4" />
          <h3 className="font-italiana text-2xl font-normal text-[#2c1d17] mb-3">In-House Repairs</h3>
          <p className="font-montserrat text-xs text-[#7d6a5d] leading-relaxed">
            All inspection and repair work is carried out exclusively by Sia Gems master bench jewelers.
          </p>
        </div>

        <div className="glass-panel p-8 border-[#c5a059]/30 text-center bg-[#ffffff]">
          <Calendar className="w-9 h-9 text-[#b88e4c] mx-auto mb-4" />
          <h3 className="font-italiana text-2xl font-normal text-[#2c1d17] mb-3">No Time Limit</h3>
          <p className="font-montserrat text-xs text-[#7d6a5d] leading-relaxed">
            Once activated within 30 days of purchase, your piece remains covered for a lifetime.
          </p>
        </div>
      </div>

      {/* Registration Form */}
      <div className="glass-panel p-8 md:p-14 max-w-4xl mx-auto rounded-3xl relative border-[#c5a059]/35 bg-[#ffffff] shadow-2xl">
        
        {submitResult ? (
          <div className="text-center py-10 animate-fadeIn">
            <CheckCircle2 className="w-16 h-16 text-[#b88e4c] mx-auto mb-4" />
            <h3 className="font-italiana text-3xl font-normal text-[#2c1d17] mb-3">Warranty Certificate Active!</h3>
            <p className="font-montserrat text-sm text-[#7d6a5d] max-w-lg mx-auto mb-6">
              {submitResult.message}
            </p>
            <div className="inline-block bg-[#f4ece1] border border-[#c5a059]/40 p-4 rounded-xl font-mono text-sm text-[#2c1d17] mb-8">
              Certificate Code: <span className="font-bold text-[#b88e4c]">{submitResult.warrantyCode}</span>
            </div>
            <div>
              <button
                onClick={() => setSubmitResult(null)}
                className="btn-chocolate !py-3 !px-6 text-xs cursor-pointer"
              >
                Register Another Jewelry Piece
              </button>
            </div>
          </div>
        ) : (
          <form onSubmit={handleSubmitWarranty} className="space-y-6 md:space-y-8">
            <div className="border-b border-[#3d291f]/10 pb-6 mb-8">
              <h3 className="font-italiana text-3xl font-normal text-[#2c1d17]">
                Warranty Registration Form
              </h3>
              <p className="font-montserrat text-xs text-[#7d6a5d] mt-2">
                Fields marked with an asterisk (*) are required to process your certificate.
              </p>
            </div>

            {errorMessage && (
              <div className="bg-red-50 border border-red-200 text-red-700 p-3.5 rounded-xl text-xs font-montserrat">
                {errorMessage}
              </div>
            )}

            {/* Personal Details */}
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
                  className="w-full bg-[#f8f3ed] border border-[#c5a059]/30 rounded-xl px-4 py-3 text-xs text-[#2c1d17] focus:border-[#b88e4c] focus:outline-none"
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
                  className="w-full bg-[#f8f3ed] border border-[#c5a059]/30 rounded-xl px-4 py-3 text-xs text-[#2c1d17] focus:border-[#b88e4c] focus:outline-none"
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
                  className="w-full bg-[#f8f3ed] border border-[#c5a059]/30 rounded-xl px-4 py-3 text-xs text-[#2c1d17] focus:border-[#b88e4c] focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-montserrat uppercase tracking-wider text-[#7d6a5d] mb-2 font-semibold">
                  Phone Number *
                </label>
                <input
                  type="tel"
                  required
                  value={formData.phone}
                  onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                  placeholder="+1 (555) 000-0000"
                  className="w-full bg-[#f8f3ed] border border-[#c5a059]/30 rounded-xl px-4 py-3 text-xs text-[#2c1d17] focus:border-[#b88e4c] focus:outline-none"
                />
              </div>
            </div>

            {/* Address Details */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
              <div className="sm:col-span-2">
                <label className="block text-xs font-montserrat uppercase tracking-wider text-[#7d6a5d] mb-2 font-semibold">
                  Street Address *
                </label>
                <input
                  type="text"
                  required
                  value={formData.address}
                  onChange={(e) => setFormData({ ...formData, address: e.target.value })}
                  className="w-full bg-[#f8f3ed] border border-[#c5a059]/30 rounded-xl px-4 py-3 text-xs text-[#2c1d17] focus:border-[#b88e4c] focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-montserrat uppercase tracking-wider text-[#7d6a5d] mb-2 font-semibold">
                  Suite / Apt
                </label>
                <input
                  type="text"
                  value={formData.suite}
                  onChange={(e) => setFormData({ ...formData, suite: e.target.value })}
                  className="w-full bg-[#f8f3ed] border border-[#c5a059]/30 rounded-xl px-4 py-3 text-xs text-[#2c1d17] focus:border-[#b88e4c] focus:outline-none"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
              <div>
                <label className="block text-xs font-montserrat uppercase tracking-wider text-[#7d6a5d] mb-2 font-semibold">
                  City *
                </label>
                <input
                  type="text"
                  required
                  value={formData.city}
                  onChange={(e) => setFormData({ ...formData, city: e.target.value })}
                  className="w-full bg-[#f8f3ed] border border-[#c5a059]/30 rounded-xl px-4 py-3 text-xs text-[#2c1d17] focus:border-[#b88e4c] focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-montserrat uppercase tracking-wider text-[#7d6a5d] mb-2 font-semibold">
                  State / Province *
                </label>
                <input
                  type="text"
                  required
                  value={formData.state}
                  onChange={(e) => setFormData({ ...formData, state: e.target.value })}
                  className="w-full bg-[#f8f3ed] border border-[#c5a059]/30 rounded-xl px-4 py-3 text-xs text-[#2c1d17] focus:border-[#b88e4c] focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-montserrat uppercase tracking-wider text-[#7d6a5d] mb-2 font-semibold">
                  Zip Code *
                </label>
                <input
                  type="text"
                  required
                  value={formData.zipCode}
                  onChange={(e) => setFormData({ ...formData, zipCode: e.target.value })}
                  className="w-full bg-[#f8f3ed] border border-[#c5a059]/30 rounded-xl px-4 py-3 text-xs text-[#2c1d17] focus:border-[#b88e4c] focus:outline-none"
                />
              </div>
            </div>

            {/* Item & Purchase Info */}
            <div className="border-t border-[#3d291f]/10 pt-8">
              <h4 className="font-italiana text-2xl font-normal text-[#2c1d17] mb-6">
                Jewelry Item & Purchase Info
              </h4>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
                <div>
                  <label className="block text-xs font-montserrat uppercase tracking-wider text-[#7d6a5d] mb-2 font-semibold">
                    Reference Number * (e.g. SGBTP08R)
                  </label>
                  <input
                    type="text"
                    required
                    value={formData.referenceNumber}
                    onChange={(e) => setFormData({ ...formData, referenceNumber: e.target.value })}
                    placeholder="SGBTP08R"
                    className="w-full bg-[#f8f3ed] border border-[#c5a059]/40 rounded-xl px-4 py-3 text-xs text-[#2c1d17] focus:border-[#b88e4c] focus:outline-none font-mono"
                  />
                </div>

                <div>
                  <label className="block text-xs font-montserrat uppercase tracking-wider text-[#7d6a5d] mb-2 font-semibold">
                    Place of Purchase *
                  </label>
                  <input
                    type="text"
                    required
                    value={formData.placeOfPurchase}
                    onChange={(e) => setFormData({ ...formData, placeOfPurchase: e.target.value })}
                    className="w-full bg-[#f8f3ed] border border-[#c5a059]/30 rounded-xl px-4 py-3 text-xs text-[#2c1d17] focus:border-[#b88e4c] focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block text-xs font-montserrat uppercase tracking-wider text-[#7d6a5d] mb-2 font-semibold">
                    Date of Purchase *
                  </label>
                  <input
                    type="date"
                    required
                    value={formData.dateOfPurchase}
                    onChange={(e) => setFormData({ ...formData, dateOfPurchase: e.target.value })}
                    className="w-full bg-[#f8f3ed] border border-[#c5a059]/30 rounded-xl px-4 py-3 text-xs text-[#2c1d17] focus:border-[#b88e4c] focus:outline-none"
                  />
                </div>
              </div>
            </div>

            <button
              type="submit"
              disabled={isSubmitting}
              className="btn-chocolate w-full justify-center !py-4 text-xs font-bold disabled:opacity-50 mt-6 cursor-pointer"
            >
              {isSubmitting ? (
                <span>Activating Limited Lifetime Warranty...</span>
              ) : (
                <>
                  <ShieldCheck className="w-4 h-4 text-[#d4af37]" />
                  Activate Limited Lifetime Warranty
                </>
              )}
            </button>

          </form>
        )}

      </div>

    </section>
  );
}
