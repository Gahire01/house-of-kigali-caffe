import React, { useState } from 'react';
import { Phone, MapPin, Mail, Send, CheckCircle2, MessageSquare, AlertCircle } from 'lucide-react';
import { BusinessInfo, ContactFormData } from '../types';

interface ContactSectionProps {
  businessInfo: BusinessInfo;
}

export const ContactSection: React.FC<ContactSectionProps> = ({ businessInfo }) => {
  const [formData, setFormData] = useState<ContactFormData>({
    name: '',
    phone: '',
    email: '',
    subject: 'General Inquiry',
    message: '',
  });

  const [submitted, setSubmitted] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name.trim() || !formData.phone.trim() || !formData.message.trim()) {
      setErrorMsg('Please fill in your name, phone number, and message.');
      return;
    }

    setErrorMsg('');
    setSubmitted(true);
  };

  const handleSendViaWhatsApp = () => {
    const text = `Hello House of Coffee,%0A%0AMy Name: ${encodeURIComponent(formData.name)}%0APhone: ${encodeURIComponent(formData.phone)}%0ASubject: ${encodeURIComponent(formData.subject)}%0AMessage: ${encodeURIComponent(formData.message || 'I would like to inquire about your café services/cakes/menu.')}`;
    window.open(`https://wa.me/250788306997?text=${text}`, '_blank');
  };

  return (
    <section id="contact" className="py-20 sm:py-28 bg-[#FAF7F2] text-[#261B14] relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#EFE6DC] text-[#7A4E30] text-xs font-semibold uppercase tracking-wider mb-4">
            <Mail className="w-3.5 h-3.5 text-[#8D5B38]" />
            <span>Get in Touch</span>
          </div>

          <h2 className="font-serif text-3xl sm:text-5xl font-bold tracking-tight text-[#261B14] mb-4">
            Contact House of Coffee
          </h2>

          <p className="text-sm sm:text-base text-[#665041] leading-relaxed">
            Have questions about our custom celebration cakes, menu items, or want to make a group reservation? Reach out directly.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          
          {/* Contact Details Card */}
          <div className="lg:col-span-5 space-y-6">
            <div className="p-8 rounded-3xl bg-[#2D1F17] text-[#FAF7F2] border border-[#473223] shadow-xl space-y-6">
              <div>
                <h3 className="font-serif text-2xl font-bold text-white mb-2">
                  Direct Channels
                </h3>
                <p className="text-xs sm:text-sm text-[#C4A992]">
                  We respond promptly via WhatsApp and phone calls during daily business hours.
                </p>
              </div>

              <div className="space-y-4 pt-2">
                <a
                  href={`tel:${businessInfo.phoneRaw}`}
                  className="flex items-start gap-3 p-4 rounded-2xl bg-[#3D291D] hover:bg-[#4E3526] transition-colors group"
                >
                  <div className="w-10 h-10 rounded-xl bg-[#8D5B38] text-white flex items-center justify-center shrink-0 group-hover:scale-105 transition-transform">
                    <Phone className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="text-[11px] uppercase tracking-wider text-[#C4A992] font-semibold block">
                      Call the Café
                    </span>
                    <span className="font-serif text-base sm:text-lg font-bold text-white group-hover:text-[#E8BD94]">
                      {businessInfo.phone}
                    </span>
                  </div>
                </a>

                <a
                  href={businessInfo.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-start gap-3 p-4 rounded-2xl bg-[#25D366]/20 border border-[#25D366]/40 hover:bg-[#25D366]/30 transition-colors group"
                >
                  <div className="w-10 h-10 rounded-xl bg-[#25D366] text-[#111B21] flex items-center justify-center shrink-0 group-hover:scale-105 transition-transform">
                    <MessageSquare className="w-5 h-5 fill-current" />
                  </div>
                  <div>
                    <span className="text-[11px] uppercase tracking-wider text-[#25D366] font-semibold block">
                      WhatsApp Quick Chat
                    </span>
                    <span className="font-serif text-base sm:text-lg font-bold text-white">
                      +250 788 306 997
                    </span>
                  </div>
                </a>

                <div className="flex items-start gap-3 p-4 rounded-2xl bg-[#3D291D] text-xs text-[#DDD0C4]">
                  <div className="w-10 h-10 rounded-xl bg-[#8D5B38] text-white flex items-center justify-center shrink-0">
                    <MapPin className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="text-[11px] uppercase tracking-wider text-[#C4A992] font-semibold block mb-1">
                      Kigali Location
                    </span>
                    <p className="leading-snug text-white font-medium">
                      3334+6R4, Market, KN 2 St, Kigali
                    </p>
                    <p className="text-[11px] text-[#A69080] mt-0.5">
                      Located in Kigali City Market
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Form Card */}
          <div className="lg:col-span-7">
            <div className="p-8 sm:p-10 rounded-3xl bg-white border border-[#E8DDCF] shadow-lg">
              {submitted ? (
                <div className="text-center py-10 space-y-4">
                  <div className="w-16 h-16 rounded-full bg-[#EBF7EE] text-[#25D366] mx-auto flex items-center justify-center">
                    <CheckCircle2 className="w-8 h-8" />
                  </div>
                  <h3 className="font-serif text-2xl font-bold text-[#261B14]">
                    Thank You, {formData.name}!
                  </h3>
                  <p className="text-sm text-[#665041] max-w-md mx-auto">
                    Your inquiry has been recorded. For instant confirmation or cake orders, you can also forward your message directly to our WhatsApp.
                  </p>
                  <div className="pt-4 flex flex-col sm:flex-row justify-center gap-3">
                    <button
                      onClick={handleSendViaWhatsApp}
                      className="px-6 py-3 rounded-full bg-[#25D366] text-[#111B21] font-bold text-xs sm:text-sm flex items-center justify-center gap-2 shadow"
                    >
                      <MessageSquare className="w-4 h-4 fill-current" />
                      <span>Send to WhatsApp</span>
                    </button>
                    <button
                      onClick={() => {
                        setSubmitted(false);
                        setFormData({ name: '', phone: '', email: '', subject: 'General Inquiry', message: '' });
                      }}
                      className="px-6 py-3 rounded-full bg-[#F4EDE5] text-[#70482B] text-xs font-semibold"
                    >
                      Send Another Message
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <h3 className="font-serif text-xl sm:text-2xl font-bold text-[#261B14] mb-2">
                    Send a Message
                  </h3>

                  {errorMsg && (
                    <div className="p-3 rounded-xl bg-red-50 border border-red-200 text-xs text-red-700 flex items-center gap-2">
                      <AlertCircle className="w-4 h-4 shrink-0" />
                      <span>{errorMsg}</span>
                    </div>
                  )}

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-semibold text-[#5C4638] mb-1">
                        Your Name *
                      </label>
                      <input
                        type="text"
                        required
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        placeholder="e.g. Marie Claire"
                        className="w-full px-4 py-2.5 rounded-xl bg-[#FAF7F2] border border-[#E3D5C5] focus:outline-none focus:ring-2 focus:ring-[#8D5B38] text-xs sm:text-sm text-[#261B14]"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-[#5C4638] mb-1">
                        Phone Number *
                      </label>
                      <input
                        type="tel"
                        required
                        value={formData.phone}
                        onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                        placeholder="+250 ..."
                        className="w-full px-4 py-2.5 rounded-xl bg-[#FAF7F2] border border-[#E3D5C5] focus:outline-none focus:ring-2 focus:ring-[#8D5B38] text-xs sm:text-sm text-[#261B14]"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-semibold text-[#5C4638] mb-1">
                        Email Address (Optional)
                      </label>
                      <input
                        type="email"
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        placeholder="name@example.com"
                        className="w-full px-4 py-2.5 rounded-xl bg-[#FAF7F2] border border-[#E3D5C5] focus:outline-none focus:ring-2 focus:ring-[#8D5B38] text-xs sm:text-sm text-[#261B14]"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-[#5C4638] mb-1">
                        Subject
                      </label>
                      <select
                        value={formData.subject}
                        onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                        className="w-full px-4 py-2.5 rounded-xl bg-[#FAF7F2] border border-[#E3D5C5] focus:outline-none focus:ring-2 focus:ring-[#8D5B38] text-xs sm:text-sm text-[#261B14]"
                      >
                        <option value="Custom Cake Inquiry">Custom Cake Inquiry</option>
                        <option value="Table / Seating Inquiry">Table / Seating Inquiry</option>
                        <option value="Takeaway / Delivery Question">Takeaway / Delivery Question</option>
                        <option value="General Inquiry">General Inquiry</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-[#5C4638] mb-1">
                      Your Message *
                    </label>
                    <textarea
                      rows={4}
                      required
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      placeholder="Tell us what you would like to know or order..."
                      className="w-full px-4 py-2.5 rounded-xl bg-[#FAF7F2] border border-[#E3D5C5] focus:outline-none focus:ring-2 focus:ring-[#8D5B38] text-xs sm:text-sm text-[#261B14]"
                    />
                  </div>

                  <div className="pt-2 flex flex-col sm:flex-row gap-3">
                    <button
                      type="submit"
                      id="btn-contact-submit"
                      className="flex-1 py-3 px-6 rounded-full bg-[#8D5B38] hover:bg-[#A36C45] text-white font-semibold text-xs sm:text-sm shadow flex items-center justify-center gap-2 transition-all"
                    >
                      <Send className="w-4 h-4" />
                      <span>Submit Inquiry</span>
                    </button>

                    <button
                      type="button"
                      onClick={handleSendViaWhatsApp}
                      className="py-3 px-6 rounded-full bg-[#25D366] hover:bg-[#20bd5a] text-[#111B21] font-bold text-xs sm:text-sm flex items-center justify-center gap-2 shadow transition-all"
                    >
                      <MessageSquare className="w-4 h-4 fill-current" />
                      <span>Send via WhatsApp</span>
                    </button>
                  </div>
                </form>
              )}
            </div>
          </div>

        </div>

      </div>
    </section>
  );
};
