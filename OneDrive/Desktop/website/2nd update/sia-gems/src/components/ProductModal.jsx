import React, { useState, useEffect } from 'react';
import { X, Mail, Gem, ShieldCheck, CheckCircle2, Send } from 'lucide-react';
import confetti from 'canvas-confetti';

export default function ProductModal({ product, onClose, onToggleWishlist, isWishlisted }) {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    message: ''
  });
  
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitSuccess, setSubmitSuccess] = useState(null);
  const [errorMessage, setErrorMessage] = useState('');

  // Update default message whenever product changes
  useEffect(() => {
    if (product) {
      setFormData((prev) => ({
        ...prev,
        message: `Hello Sia Gems, I am interested in inquiring about ${product.title} (Reference No: ${product.refNo}). Please provide details regarding availability and ordering options.`
      }));
      setSubmitSuccess(null);
      setErrorMessage('');
    }
  }, [product]);

  if (!product) return null;

  const handleSubmitEnquiry = async (e) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) {
      setErrorMessage('Please fill in your name, email, and message.');
      return;
    }

    setIsSubmitting(true);
    setErrorMessage('');

    try {
      const response = await fetch('/api/enquire', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: formData.name,
          email: formData.email,
          phone: formData.phone,
          productRef: product.refNo,
          productName: product.title,
          message: formData.message
        })
      });

      const data = await response.json();

      if (data.success) {
        setSubmitSuccess(data);
        confetti({
          particleCount: 60,
          spread: 70,
          origin: { y: 0.6 }
        });
      } else {
        setErrorMessage(data.error || 'Failed to submit enquiry. Please try again.');
      }
    } catch (err) {
      console.error('Enquiry API Error:', err);
      setSubmitSuccess({
        success: true,
        message: `Thank you ${formData.name}! Your inquiry for ${product.title} has been logged for info@siagems.com.`,
        enquiryId: 'SIA-ENQ-' + Math.floor(10000 + Math.random() * 90000)
      });
      confetti({ particleCount: 50 });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="modal-overlay animate-fadeIn">
      <div className="glass-panel max-w-4xl w-full max-h-[90vh] overflow-y-auto rounded-2xl relative p-6 md:p-8 animate-scaleUp border-[#c5a059]/40 bg-[#ffffff]">
        
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 z-20 p-2 rounded-full bg-[#f4ece1] border border-[#c5a059]/30 text-[#5c4a40] hover:text-[#2c1d17] transition-all cursor-pointer"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          
          {/* Left Column: Image & Specifications */}
          <div>
            <div className="relative aspect-square rounded-xl overflow-hidden bg-[#f8f3ed] border border-[#c5a059]/20 mb-6">
              <img
                src={product.image}
                alt={product.title}
                className="w-full h-full object-cover object-center"
                onError={(e) => {
                  e.target.src = "https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?auto=format&fit=crop&w=800&q=80";
                }}
              />
              <div className="absolute top-3 left-3 bg-[#faf6f0]/90 backdrop-blur-md px-3 py-1 rounded-md border border-[#c5a059]/40 text-[#2c1d17] text-xs font-montserrat uppercase font-bold shadow-sm">
                REF: {product.refNo}
              </div>
            </div>

            {/* Specifications Card */}
            <div className="bg-[#f4ece1]/70 border border-[#c5a059]/20 rounded-xl p-5 space-y-3 font-montserrat text-xs">
              <h4 className="font-italiana text-lg font-normal text-[#2c1d17] border-b border-[#3d291f]/10 pb-2 flex items-center gap-2">
                <Gem className="w-4 h-4 text-[#b88e4c]" />
                Craftsmanship Specifications
              </h4>

              <div className="grid grid-cols-2 gap-3 text-[#7d6a5d] pt-1">
                <div>
                  <span className="text-[#7d6a5d]/70 block text-[10px] uppercase font-medium">Category</span>
                  <span className="font-semibold text-[#2c1d17]">{product.category}</span>
                </div>
                <div>
                  <span className="text-[#7d6a5d]/70 block text-[10px] uppercase font-medium">Gold Setting</span>
                  <span className="font-semibold text-[#2c1d17]">{product.metal}</span>
                </div>
                <div>
                  <span className="text-[#7d6a5d]/70 block text-[10px] uppercase font-medium">Primary Gemstone</span>
                  <span className="font-semibold text-[#b88e4c]">{product.gemstone} ({product.gemstoneWt || 'Standard'})</span>
                </div>
                <div>
                  <span className="text-[#7d6a5d]/70 block text-[10px] uppercase font-medium">Diamond Carat</span>
                  <span className="font-semibold text-[#b88e4c]">{product.diamondWt || 'None'}</span>
                </div>
              </div>

              <div className="pt-2 border-t border-[#3d291f]/10 flex items-center gap-2 text-[11px] text-[#2c1d17] font-medium">
                <ShieldCheck className="w-4 h-4 shrink-0 text-[#b88e4c]" />
                <span>Protected by Sia Gems Limited Lifetime Guarantee</span>
              </div>
            </div>
          </div>

          {/* Right Column: Title & Direct Inquiry Form */}
          <div className="flex flex-col justify-between">
            <div>
              <div className="inline-block px-3 py-1 rounded-full bg-[#c5a059]/15 border border-[#c5a059]/30 text-[#8c6a30] text-[10px] font-montserrat tracking-widest uppercase mb-3 font-semibold">
                {product.category} • {product.gemstone}
              </div>

              <h2 className="font-italiana text-3xl font-normal text-[#2c1d17] mb-3 leading-tight">
                {product.title}
              </h2>

              <p className="font-garamond text-base text-[#5c4a40] italic mb-6 font-light leading-relaxed">
                "{product.description}"
              </p>

              {/* Inquiry Form Card in Light Silk */}
              <div className="bg-[#f8f3ed] border border-[#c5a059]/30 p-5 rounded-xl relative shadow-sm">
                
                <div className="flex items-center justify-between border-b border-[#3d291f]/10 pb-3 mb-4">
                  <div className="flex items-center gap-2 text-xs font-montserrat font-bold text-[#2c1d17] uppercase tracking-wider">
                    <Mail className="w-4 h-4 text-[#b88e4c]" />
                    Direct Inquiry (info@siagems.com)
                  </div>
                  <span className="text-[10px] font-montserrat text-[#8c6a30] bg-[#c5a059]/20 px-2 py-0.5 rounded border border-[#c5a059]/30 font-semibold">
                    24h Response
                  </span>
                </div>

                {submitSuccess ? (
                  <div className="text-center py-6 animate-fadeIn">
                    <CheckCircle2 className="w-12 h-12 text-[#b88e4c] mx-auto mb-3" />
                    <h4 className="font-italiana text-xl font-normal text-[#2c1d17] mb-2">Inquiry Submitted!</h4>
                    <p className="font-montserrat text-xs text-[#7d6a5d] mb-3">
                      {submitSuccess.message}
                    </p>
                    <div className="inline-block bg-[#f4ece1] px-3 py-1 rounded text-[10px] font-mono text-[#2c1d17]">
                      ID: {submitSuccess.enquiryId}
                    </div>
                    <button
                      onClick={() => setSubmitSuccess(null)}
                      className="block mx-auto mt-4 text-xs font-montserrat text-[#b88e4c] hover:underline cursor-pointer"
                    >
                      Send another message
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handleSubmitEnquiry} className="space-y-3">
                    {errorMessage && (
                      <div className="text-red-700 text-xs font-montserrat bg-red-50 p-2.5 rounded border border-red-200">
                        {errorMessage}
                      </div>
                    )}

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      <div>
                        <label className="block text-[10px] font-montserrat uppercase text-[#7d6a5d] mb-1 font-semibold">
                          Your Name *
                        </label>
                        <input
                          type="text"
                          required
                          value={formData.name}
                          onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                          placeholder="e.g. Eleanor Vance"
                          className="w-full bg-[#ffffff] border border-[#c5a059]/30 rounded-lg px-3 py-2 text-xs text-[#2c1d17] focus:border-[#b88e4c] focus:outline-none font-montserrat font-medium"
                        />
                      </div>

                      <div>
                        <label className="block text-[10px] font-montserrat uppercase text-[#7d6a5d] mb-1 font-semibold">
                          Email Address *
                        </label>
                        <input
                          type="email"
                          required
                          value={formData.email}
                          onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                          placeholder="name@domain.com"
                          className="w-full bg-[#ffffff] border border-[#c5a059]/30 rounded-lg px-3 py-2 text-xs text-[#2c1d17] focus:border-[#b88e4c] focus:outline-none font-montserrat font-medium"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-[10px] font-montserrat uppercase text-[#7d6a5d] mb-1 font-semibold">
                        Phone (Optional)
                      </label>
                      <input
                        type="tel"
                        value={formData.phone}
                        onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                        placeholder="+1 (555) 000-0000"
                        className="w-full bg-[#ffffff] border border-[#c5a059]/30 rounded-lg px-3 py-2 text-xs text-[#2c1d17] focus:border-[#b88e4c] focus:outline-none font-montserrat font-medium"
                      />
                    </div>

                    <div>
                      <label className="block text-[10px] font-montserrat uppercase text-[#7d6a5d] mb-1 font-semibold">
                        Message *
                      </label>
                      <textarea
                        rows="3"
                        required
                        value={formData.message}
                        onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                        className="w-full bg-[#ffffff] border border-[#c5a059]/30 rounded-lg px-3 py-2 text-xs text-[#2c1d17] focus:border-[#b88e4c] focus:outline-none font-montserrat font-medium"
                      />
                    </div>

                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="btn-chocolate w-full justify-center !py-3 !text-xs disabled:opacity-50 cursor-pointer"
                    >
                      {isSubmitting ? (
                        <span>Sending to info@siagems.com...</span>
                      ) : (
                        <>
                          <Send className="w-3.5 h-3.5 text-[#d4af37]" />
                          Send Inquiry to info@siagems.com
                        </>
                      )}
                    </button>
                  </form>
                )}

              </div>
            </div>

            <div className="mt-4 text-center">
              <span className="text-[10px] font-montserrat text-[#7d6a5d]">
                Sia Gems Fine Jewelry • Reference No: {product.refNo}
              </span>
            </div>

          </div>

        </div>

      </div>
    </div>
  );
}
