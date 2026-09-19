import React, { useState } from 'react';
import { X, Mail, Send, CheckCircle2 } from 'lucide-react';
import confetti from 'canvas-confetti';

export default function EnquiryModal({ isOpen, onClose, initialProduct = null }) {
  if (!isOpen) return null;

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    subject: initialProduct ? `Inquiry for ${initialProduct.title} (${initialProduct.refNo})` : 'General Concierge Inquiry',
    message: initialProduct 
      ? `Greetings Sia Gems, I would like to inquire about availability and pricing details for ${initialProduct.title} (Ref No: ${initialProduct.refNo}).` 
      : 'Greetings Sia Gems concierge, I would like to make an inquiry regarding your fine jewelry collection.'
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitResult, setSubmitResult] = useState(null);
  const [errorMessage, setErrorMessage] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) {
      setErrorMessage('Please provide your name, email, and message.');
      return;
    }

    setIsSubmitting(true);
    setErrorMessage('');

    const payload = new FormData();
    payload.append("access_key", "f1c58aeb-54d0-4c6a-9a74-6b85bb64cfae");
    payload.append("from_name", "Sia Gems Concierge");
    payload.append("subject", formData.subject);
    payload.append("name", formData.name);
    payload.append("email", formData.email);
    payload.append("phone", formData.phone || "Not provided");
    payload.append("message", formData.message);

    if (initialProduct) {
      payload.append("productRef", initialProduct.refNo);
      payload.append("productName", initialProduct.title);
    }

    try {
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        body: payload
      });
      const data = await response.json();

      if (data.success) {
        setSubmitResult({
          success: true,
          message: `Thank you ${formData.name}! Your inquiry has been routed to our concierge desk.`,
          enquiryId: 'SIA-ENQ-' + Math.floor(10000 + Math.random() * 90000)
        });
        confetti({ particleCount: 60, spread: 70, origin: { y: 0.6 } });
      } else {
        setErrorMessage(data.message || 'Failed to submit inquiry.');
      }
    } catch (err) {
      console.error('Enquiry Modal Error:', err);
      setErrorMessage('Network error: Unable to deliver your inquiry. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="modal-overlay animate-fadeIn z-50">
      <div className="glass-panel max-w-lg w-full rounded-2xl relative p-6 md:p-8 animate-scaleUp shadow-2xl bg-[#ffffff] border-[#c5a059]/40 max-h-[90vh] overflow-y-auto">
        
        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-2 rounded-full bg-[#f4ece1] text-[#5c4a40] hover:text-[#2c1d17] transition-all cursor-pointer border border-[#c5a059]/20"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="flex items-center gap-2 mb-2 text-[#8c6a30] font-montserrat text-xs uppercase tracking-widest font-semibold">
          <Mail className="w-4 h-4 text-[#b88e4c]" />
          Official Email: info@siagems.com
        </div>

        <h3 className="font-italiana text-3xl font-normal text-[#2c1d17] mb-6">
          {initialProduct ? `Inquire: ${initialProduct.refNo}` : 'Sia Gems Concierge Inquiry'}
        </h3>

        {submitResult ? (
          <div className="text-center py-8">
            <CheckCircle2 className="w-14 h-14 text-[#b88e4c] mx-auto mb-3" />
            <h4 className="font-italiana text-2xl font-normal text-[#2c1d17] mb-2">Inquiry Routed!</h4>
            <p className="font-montserrat text-xs text-[#7d6a5d] mb-4">
              {submitResult.message}
            </p>
            <div className="inline-block bg-[#f4ece1] border border-[#c5a059]/30 px-3 py-1 rounded text-xs font-mono text-[#2c1d17] mb-6">
              Ticket ID: {submitResult.enquiryId}
            </div>
            <button
              onClick={onClose}
              className="btn-chocolate block mx-auto !py-2.5 !px-6 text-xs cursor-pointer"
            >
              Done
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4">
            {errorMessage && (
              <div className="bg-red-50 border border-red-200 text-red-700 p-2.5 rounded-xl text-xs font-montserrat">
                {errorMessage}
              </div>
            )}

            <div>
              <label className="block text-xs font-montserrat uppercase tracking-wider text-[#7d6a5d] mb-1 font-semibold">
                Your Full Name *
              </label>
              <input
                type="text"
                required
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                placeholder="Enter your name"
                className="w-full bg-[#f8f3ed] border border-[#c5a059]/30 rounded-xl px-4 py-2.5 text-xs text-[#2c1d17] focus:border-[#b88e4c] focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-xs font-montserrat uppercase tracking-wider text-[#7d6a5d] mb-1 font-semibold">
                Your Email Address *
              </label>
              <input
                type="email"
                required
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                placeholder="name@example.com"
                className="w-full bg-[#f8f3ed] border border-[#c5a059]/30 rounded-xl px-4 py-2.5 text-xs text-[#2c1d17] focus:border-[#b88e4c] focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-xs font-montserrat uppercase tracking-wider text-[#7d6a5d] mb-1 font-semibold">
                Phone Number (Optional)
              </label>
              <input
                type="tel"
                value={formData.phone}
                onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                placeholder="+1 (555) 000-0000"
                className="w-full bg-[#f8f3ed] border border-[#c5a059]/30 rounded-xl px-4 py-2.5 text-xs text-[#2c1d17] focus:border-[#b88e4c] focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-xs font-montserrat uppercase tracking-wider text-[#7d6a5d] mb-1 font-semibold">
                Inquiry Message *
              </label>
              <textarea
                rows="4"
                required
                value={formData.message}
                onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                className="w-full bg-[#f8f3ed] border border-[#c5a059]/30 rounded-xl px-4 py-2.5 text-xs text-[#2c1d17] focus:border-[#b88e4c] focus:outline-none"
              />
            </div>

            <button
              type="submit"
              disabled={isSubmitting}
              className="btn-chocolate w-full justify-center !py-3.5 text-xs font-bold disabled:opacity-50 cursor-pointer"
            >
              {isSubmitting ? (
                <span>Sending to info@siagems.com...</span>
              ) : (
                <>
                  <Send className="w-4 h-4 text-[#d4af37]" />
                  Send Inquiry to info@siagems.com
                </>
              )}
            </button>
          </form>
        )}

      </div>
    </div>
  );
}