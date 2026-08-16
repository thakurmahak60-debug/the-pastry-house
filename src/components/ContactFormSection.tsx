import React, { useState } from 'react';
import { Send, CheckCircle2 } from 'lucide-react';

export const ContactFormSection: React.FC = () => {
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    phone: '',
    occasion: 'Birthday',
    preferredDate: '',
    cakeType: 'Korean Minimalist Cake',
    message: '',
  });

  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <section id="contact" className="py-24 bg-[#FFFDF9] border-b border-[#E8DFC8]/60">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center space-y-3 mb-12">
          <span className="text-xs uppercase tracking-[0.25em] text-[#6B1D2F] font-semibold block">
            GET IN TOUCH
          </span>
          <h2 className="font-serif text-3xl sm:text-5xl text-[#2C1A11] font-normal tracking-tight">
            Let's Create Something Beautiful
          </h2>
          <p className="text-sm text-[#3D281D]/80 font-light max-w-lg mx-auto">
            Fill out the form below for bespoke celebration orders, catering enquiries, or wedding dessert tables.
          </p>
        </div>

        {/* Form Box */}
        <div className="bg-[#FAF7F2] p-8 sm:p-12 rounded-3xl border border-[#E8DFC8] shadow-xs">
          {submitted ? (
            <div className="text-center py-12 space-y-4 animate-fade-in">
              <div className="w-16 h-16 bg-[#6B1D2F] text-white rounded-full flex items-center justify-center mx-auto shadow-md">
                <CheckCircle2 className="w-8 h-8" />
              </div>
              <h3 className="font-serif text-2xl text-[#2C1A11] font-normal">
                Thank you!
              </h3>
              <p className="text-sm text-[#3D281D] font-light max-w-md mx-auto">
                Thank you. Your enquiry has been received. We'll be in touch soon.
              </p>
              <button
                onClick={() => {
                  setSubmitted(false);
                  setFormData({
                    fullName: '',
                    email: '',
                    phone: '',
                    occasion: 'Birthday',
                    preferredDate: '',
                    cakeType: 'Korean Minimalist Cake',
                    message: '',
                  });
                }}
                className="mt-6 px-8 py-3 bg-[#2C1A11] text-white text-xs uppercase tracking-widest font-semibold rounded-full hover:bg-[#6B1D2F] transition-colors"
              >
                Send Another Message
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div>
                  <label className="text-xs uppercase tracking-wider text-[#2C1A11] font-semibold block mb-2">
                    Full Name *
                  </label>
                  <input
                    type="text"
                    required
                    value={formData.fullName}
                    onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                    placeholder="e.g. Ananya Sharma"
                    className="w-full px-4 py-3 bg-[#FFFDF9] border border-[#E8DFC8] rounded-xl text-xs text-[#2C1A11] focus:outline-none focus:border-[#6B1D2F]"
                  />
                </div>

                <div>
                  <label className="text-xs uppercase tracking-wider text-[#2C1A11] font-semibold block mb-2">
                    Email Address *
                  </label>
                  <input
                    type="email"
                    required
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    placeholder="ananya@example.com"
                    className="w-full px-4 py-3 bg-[#FFFDF9] border border-[#E8DFC8] rounded-xl text-xs text-[#2C1A11] focus:outline-none focus:border-[#6B1D2F]"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
                <div>
                  <label className="text-xs uppercase tracking-wider text-[#2C1A11] font-semibold block mb-2">
                    Phone Number *
                  </label>
                  <input
                    type="tel"
                    required
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    placeholder="+91 98765 43210"
                    className="w-full px-4 py-3 bg-[#FFFDF9] border border-[#E8DFC8] rounded-xl text-xs text-[#2C1A11] focus:outline-none focus:border-[#6B1D2F]"
                  />
                </div>

                <div>
                  <label className="text-xs uppercase tracking-wider text-[#2C1A11] font-semibold block mb-2">
                    Occasion
                  </label>
                  <select
                    value={formData.occasion}
                    onChange={(e) => setFormData({ ...formData, occasion: e.target.value })}
                    className="w-full px-4 py-3 bg-[#FFFDF9] border border-[#E8DFC8] rounded-xl text-xs text-[#2C1A11] focus:outline-none focus:border-[#6B1D2F]"
                  >
                    <option value="Birthday">Birthday</option>
                    <option value="Wedding">Wedding</option>
                    <option value="Anniversary">Anniversary</option>
                    <option value="Baby Shower">Baby Shower</option>
                    <option value="Corporate Event">Corporate Event</option>
                    <option value="Just Because">Just Because</option>
                  </select>
                </div>

                <div>
                  <label className="text-xs uppercase tracking-wider text-[#2C1A11] font-semibold block mb-2">
                    Preferred Date
                  </label>
                  <input
                    type="date"
                    required
                    value={formData.preferredDate}
                    onChange={(e) => setFormData({ ...formData, preferredDate: e.target.value })}
                    className="w-full px-4 py-3 bg-[#FFFDF9] border border-[#E8DFC8] rounded-xl text-xs text-[#2C1A11] focus:outline-none focus:border-[#6B1D2F]"
                  />
                </div>
              </div>

              <div>
                <label className="text-xs uppercase tracking-wider text-[#2C1A11] font-semibold block mb-2">
                  Creation Type
                </label>
                <select
                  value={formData.cakeType}
                  onChange={(e) => setFormData({ ...formData, cakeType: e.target.value })}
                  className="w-full px-4 py-3 bg-[#FFFDF9] border border-[#E8DFC8] rounded-xl text-xs text-[#2C1A11] focus:outline-none focus:border-[#6B1D2F]"
                >
                  <option value="Korean Minimalist Cake">Korean Minimalist Celebration Cake</option>
                  <option value="Vintage Piped Heart Cake">Vintage Piped Heart Cake</option>
                  <option value="Signature Strawberry Shortcake">Signature Strawberry Shortcake</option>
                  <option value="Assorted Pastry Box">Assorted Pastry Box</option>
                  <option value="Bespoke Wedding Dessert Table">Bespoke Wedding Dessert Table</option>
                </select>
              </div>

              <div>
                <label className="text-xs uppercase tracking-wider text-[#2C1A11] font-semibold block mb-2">
                  Your Message or Special Request
                </label>
                <textarea
                  rows={4}
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  placeholder="Tell us about color preferences, custom lettering, flavor requests, or dietary restrictions..."
                  className="w-full px-4 py-3 bg-[#FFFDF9] border border-[#E8DFC8] rounded-xl text-xs text-[#2C1A11] focus:outline-none focus:border-[#6B1D2F]"
                />
              </div>

              <button
                type="submit"
                className="w-full py-4 bg-[#2C1A11] text-white hover:bg-[#6B1D2F] text-xs uppercase tracking-[0.2em] font-semibold rounded-full transition-all duration-300 shadow-md flex items-center justify-center space-x-2"
              >
                <Send className="w-4 h-4" />
                <span>Send Enquiry</span>
              </button>
            </form>
          )}
        </div>
      </div>
    </section>
  );
};
