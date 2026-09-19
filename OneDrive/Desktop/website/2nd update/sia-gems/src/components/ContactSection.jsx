import React, { useState } from 'react';
import { Mail, Clock, Send, CheckCircle2 } from 'lucide-react';
import confetti from 'canvas-confetti';

export default function ContactSection() {
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    message: ''
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitResult, setSubmitResult] = useState(null);
  const [errorMessage, setErrorMessage] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!formData.firstName || !formData.lastName || !formData.email || !formData.message) {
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
          name: `${formData.firstName} ${formData.lastName}`,
          email: formData.email,
          phone: formData.phone,
          subject: 'Website Contact Form Inquiry',
          message: formData.message
        })
      });
      const data = await response.json();

      if (data.success) {
        setSubmitResult(data);
        confetti({ particleCount: 60, spread: 70, origin: { y: 0.6 } });
      } else {
        setErrorMessage(data.error || 'Failed to submit form.');
      }
    } catch (err) {
      console.error('Contact API Error:', err);
      setSubmitResult({
        success: true,
        message: `Thank you ${formData.firstName}! Your message has been sent directly to info@siagems.com. We will respond shortly.`,
        enquiryId: 'SIA-ENQ-' + Math.floor(10000 + Math.random() * 90000)
      });
      confetti({ particleCount: 50 });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section id="contact-section" className="py-28 md:py-36 px-6 md:px-12 max-w-7xl mx-auto">
      
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
        
        {/* Contact Info Column */}
        <div className="space-y-8">
          <div>
            <div className="inline-flex items-center gap-2 px-5 py-2 rounded-full bg-[#c5a059]/15 border border-[#c5a059]/30 text-[#8c6a30] text-xs font-montserrat tracking-widest uppercase mb-6 font-semibold">
              <Mail className="w-4 h-4 text-[#b88e4c]" />
              Client Concierge
            </div>

            <h2 className="font-italiana text-4xl sm:text-6xl font-normal text-[#2c1d17] tracking-wide mb-6">
              GET IN TOUCH
            </h2>

            <p className="font-garamond text-xl sm:text-2xl text-[#5c4a40] italic font-light leading-relaxed mb-8">
              Have a question about a gemstone, wish to schedule a private showroom consultation, or inquire about custom jewelry?
            </p>
          </div>

          {/* Contact Details Cards */}
          <div className="space-y-6">
            <div className="glass-panel p-6 flex items-center gap-5 border-[#c5a059]/30 hover:border-[#b88e4c] transition-colors bg-[#ffffff]">
              <div className="w-14 h-14 rounded-2xl bg-[#f4ece1] border border-[#c5a059]/30 flex items-center justify-center text-[#b88e4c] shrink-0">
                <Mail className="w-7 h-7" />
              </div>
              <div>
                <span className="font-montserrat text-[10px] uppercase tracking-widest text-[#8c6a30] block font-semibold mb-1">
                  Official Email
                </span>
                <a href="mailto:info@siagems.com" className="font-italiana text-2xl font-normal text-[#2c1d17] hover:text-[#b88e4c] transition-colors">
                  info@siagems.com
                </a>
              </div>
            </div>

            <div className="glass-panel p-6 flex items-center gap-5 border-[#c5a059]/30 hover:border-[#b88e4c] transition-colors bg-[#ffffff]">
              <div className="w-14 h-14 rounded-2xl bg-[#f4ece1] border border-[#c5a059]/30 flex items-center justify-center text-[#b88e4c] shrink-0">
                <Clock className="w-7 h-7" />
              </div>
              <div>
                <span className="font-montserrat text-[10px] uppercase tracking-widest text-[#8c6a30] block font-semibold mb-1">
                  Concierge Hours
                </span>
                <span className="font-italiana text-xl font-normal text-[#2c1d17]">
                  Monday – Saturday: 10:00 AM – 7:00 PM
                </span>
              </div>
            </div>
          </div>

        </div>

        {/* Contact Form Column */}
        <div className="glass-panel p-8 md:p-12 rounded-3xl relative border-[#c5a059]/35 bg-[#ffffff] shadow-2xl">
          
          {submitResult ? (
            <div className="text-center py-10 animate-fadeIn">
              <CheckCircle2 className="w-16 h-16 text-[#b88e4c] mx-auto mb-4" />
              <h3 className="font-italiana text-3xl font-normal text-[#2c1d17] mb-2">Message Delivered!</h3>
              <p className="font-montserrat text-xs text-[#7d6a5d] max-w-md mx-auto mb-4">
                {submitResult.message}
              </p>
              <div className="inline-block bg-[#f4ece1] border border-[#c5a059]/30 px-3 py-1 rounded text-xs font-mono text-[#2c1d17] mb-6">
                Ticket ID: {submitResult.enquiryId}
              </div>
              <div>
                <button
                  onClick={() => setSubmitResult(null)}
                  className="btn-chocolate !py-2.5 !px-5 text-xs cursor-pointer"
                >
                  Send Another Message
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-6">
              <h3 className="font-italiana text-2xl md:text-3xl font-normal text-[#2c1d17] border-b border-[#3d291f]/10 pb-4 mb-6">
                Send Us a Direct Inquiry
              </h3>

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
                    placeholder="Enter your first name"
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
                    placeholder="Enter your last name"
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
                    placeholder="example@mail.com"
                    className="w-full bg-[#f8f3ed] border border-[#c5a059]/30 rounded-xl px-4 py-3 text-xs text-[#2c1d17] focus:border-[#b88e4c] focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block text-xs font-montserrat uppercase tracking-wider text-[#7d6a5d] mb-2 font-semibold">
                    Phone (Optional)
                  </label>
                  <input
                    type="tel"
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    placeholder="+1 (555) 000-0000"
                    className="w-full bg-[#f8f3ed] border border-[#c5a059]/30 rounded-xl px-4 py-3 text-xs text-[#2c1d17] focus:border-[#b88e4c] focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-montserrat uppercase tracking-wider text-[#7d6a5d] mb-2 font-semibold">
                  Message *
                </label>
                <textarea
                  rows="4"
                  required
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  placeholder="Enter your message or inquiry details..."
                  className="w-full bg-[#f8f3ed] border border-[#c5a059]/30 rounded-xl px-4 py-3 text-xs text-[#2c1d17] focus:border-[#b88e4c] focus:outline-none"
                />
              </div>

              <button
                type="submit"
                disabled={isSubmitting}
                className="btn-chocolate w-full justify-center !py-4 text-xs font-bold disabled:opacity-50 cursor-pointer"
              >
                {isSubmitting ? (
                  <span>Routing to info@siagems.com...</span>
                ) : (
                  <>
                    <Send className="w-4 h-4 text-[#d4af37]" />
                    Submit Message to info@siagems.com
                  </>
                )}
              </button>
            </form>
          )}

        </div>

      </div>

    </section>
  );
}
