import React, { useState } from 'react';
import { personalInfo } from '../data/portfolio';
import { Mail, MapPin, Phone, Github, Linkedin, Send, CheckCircle2, AlertCircle, Sparkles } from 'lucide-react';
import { Card3D } from './Card3D';

export const Contact: React.FC = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });

  const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');
  const [errorMessage, setErrorMessage] = useState('');

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!formData.name.trim() || !formData.email.trim() || !formData.message.trim()) {
      setStatus('error');
      setErrorMessage('Please fill in your name, email, and message.');
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(formData.email)) {
      setStatus('error');
      setErrorMessage('Please enter a valid email address.');
      return;
    }

    setStatus('submitting');
    setErrorMessage('');

    try {
      const response = await fetch(`https://formsubmit.co/ajax/${encodeURIComponent(personalInfo.email)}`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/json',
        },
        body: JSON.stringify({
          name: formData.name.trim(),
          email: formData.email.trim(),
          _replyto: formData.email.trim(),
          subject: formData.subject.trim() || `Portfolio Direct Message from ${formData.name.trim()}`,
          message: formData.message.trim(),
          _template: 'table',
          _captcha: 'false',
        }),
      });

      const result = await response.json().catch(() => null);

      if (response.ok || (result && (result.success === 'true' || result.success === true))) {
        setStatus('success');
      } else {
        throw new Error(result?.message || 'Failed to dispatch message to inbox.');
      }
    } catch (err: any) {
      console.error('Contact form submission error:', err);
      setStatus('error');
      setErrorMessage(
        'Automated dispatch encountered an issue (e.g. adblocker or network restriction). You can still send your message directly using the email client link below.'
      );
    }
  };

  return (
    <section id="contact" className="py-20 relative dark:border-[#1F2937] border-slate-200 border-t dark:bg-[#0B1020] bg-slate-50/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="flex items-center gap-3 mb-2">
          <span className="text-xs font-bold text-blue-600 dark:text-[#06B6D4] px-2.5 py-1 rounded-md dark:bg-[#2563EB]/15 bg-blue-50 dark:border-[#2563EB]/30 border-blue-200 border font-mono">
            10
          </span>
          <h2 className="font-display text-2xl sm:text-3xl font-extrabold dark:text-[#F8FAFC] text-slate-900 tracking-tight flex items-center gap-2">
            <span>Direct Communication & Inquiries</span>
            <Sparkles className="w-4 h-4 text-blue-500 dark:text-[#06B6D4]" />
          </h2>
        </div>
        <p className="dark:text-[#94A3B8] text-slate-700 text-sm mb-12 font-medium">
          Open to software developer roles, full-stack apprenticeships, and engineering collaborations
        </p>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Contact Information & Channels (Col span 5) */}
          <div className="lg:col-span-5 space-y-6">
            <Card3D intensity={8} depth={20} className="w-full">
              <div className="dark:bg-[#111827] bg-blue-50/40 rounded-2xl p-6 sm:p-8 dark:border-[#1F2937] border-slate-300 border shadow-md space-y-6">
                <h3 
                  className="font-display text-lg font-bold dark:text-[#F8FAFC] text-slate-900 flex items-center gap-2"
                  style={{ transform: 'translateZ(15px)' }}
                >
                  <span className="w-2 h-2 rounded-full bg-blue-600 dark:bg-[#06B6D4] animate-pulse" />
                  Verified Contact Channels
                </h3>

                <div 
                  className="space-y-4"
                  style={{ transform: 'translateZ(12px)' }}
                >
                  <a
                    href={`mailto:${personalInfo.email}`}
                    className="flex items-start gap-3.5 p-3.5 rounded-xl dark:bg-[#0B1020] bg-white dark:border-[#1F2937] border-slate-300 border hover:border-blue-400 dark:hover:border-[#2563EB]/50 transition-colors group shadow-xs"
                  >
                    <div className="p-2.5 rounded-lg dark:bg-[#111827] bg-slate-100 dark:border-[#1F2937] border-slate-200 border text-blue-600 dark:text-[#06B6D4] group-hover:scale-110 transition-transform">
                      <Mail className="w-5 h-5 text-blue-600 dark:text-[#06B6D4]" />
                    </div>
                    <div>
                      <span className="text-xs dark:text-[#94A3B8] text-slate-600 block font-medium">Direct Email</span>
                      <span className="text-sm font-bold dark:text-[#F8FAFC] text-slate-900 group-hover:text-blue-600 dark:group-hover:text-[#06B6D4] transition-colors font-mono">
                        {personalInfo.email}
                      </span>
                    </div>
                  </a>

                  <div className="flex items-start gap-3.5 p-3.5 rounded-xl dark:bg-[#0B1020] bg-white dark:border-[#1F2937] border-slate-300 border shadow-xs">
                    <div className="p-2.5 rounded-lg dark:bg-[#111827] bg-slate-100 dark:border-[#1F2937] border-slate-200 border text-blue-600 dark:text-[#06B6D4]">
                      <MapPin className="w-5 h-5 text-blue-600 dark:text-[#06B6D4]" />
                    </div>
                    <div>
                      <span className="text-xs dark:text-[#94A3B8] text-slate-600 block font-medium">Location</span>
                      <span className="text-sm font-bold dark:text-[#F8FAFC] text-slate-900">
                        {personalInfo.location}
                      </span>
                    </div>
                  </div>

                  <div className="flex items-start gap-3.5 p-3.5 rounded-xl dark:bg-[#0B1020] bg-white dark:border-[#1F2937] border-slate-300 border shadow-xs">
                    <div className="p-2.5 rounded-lg dark:bg-[#111827] bg-slate-100 dark:border-[#1F2937] border-slate-200 border text-blue-600 dark:text-[#06B6D4]">
                      <Phone className="w-5 h-5 text-blue-600 dark:text-[#06B6D4]" />
                    </div>
                    <div>
                      <span className="text-xs dark:text-[#94A3B8] text-slate-600 block font-medium">Phone</span>
                      <span className="text-sm font-bold dark:text-[#F8FAFC] text-slate-900 font-mono">
                        {personalInfo.phone}
                      </span>
                    </div>
                  </div>
                </div>

                {/* Social Buttons */}
                <div 
                  className="pt-4 dark:border-[#1F2937] border-slate-200 border-t"
                  style={{ transform: 'translateZ(14px)' }}
                >
                  <span className="text-xs font-bold dark:text-[#94A3B8] text-slate-800 block mb-3 uppercase tracking-wider font-display">
                    Professional Networks
                  </span>
                  <div className="flex items-center gap-3">
                    <a
                      href={personalInfo.linkedin}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex-1 inline-flex items-center justify-center gap-2 py-2.5 rounded-xl dark:bg-[#0B1020] bg-slate-50 hover:bg-slate-100 dark:hover:bg-[#1F2937] dark:border-[#1F2937] border-slate-200 border hover:border-blue-400 dark:hover:border-[#2563EB]/50 text-xs font-semibold dark:text-[#F8FAFC] text-slate-800 hover:text-blue-600 transition-all hover:scale-105"
                    >
                      <Linkedin className="w-4 h-4 text-blue-600 dark:text-[#06B6D4]" />
                      <span>LinkedIn</span>
                    </a>

                    <a
                      href={personalInfo.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex-1 inline-flex items-center justify-center gap-2 py-2.5 rounded-xl dark:bg-[#0B1020] bg-slate-50 hover:bg-slate-100 dark:hover:bg-[#1F2937] dark:border-[#1F2937] border-slate-200 border hover:border-blue-400 dark:hover:border-[#2563EB]/50 text-xs font-semibold dark:text-[#F8FAFC] text-slate-800 hover:text-blue-600 transition-all hover:scale-105"
                    >
                      <Github className="w-4 h-4 text-blue-600 dark:text-[#06B6D4]" />
                      <span>GitHub</span>
                    </a>
                  </div>
                </div>
              </div>
            </Card3D>
          </div>

          {/* Form (Col span 7) */}
          <div className="lg:col-span-7">
            <Card3D intensity={6} depth={15} className="w-full">
              <div className="dark:bg-[#111827] bg-blue-50/40 rounded-2xl p-6 sm:p-8 dark:border-[#1F2937] border-slate-300 border shadow-md">
                <h3 
                  className="font-display text-lg font-bold dark:text-[#F8FAFC] text-slate-900 mb-6"
                  style={{ transform: 'translateZ(15px)' }}
                >
                  Send a Direct Message
                </h3>

                {status === 'success' ? (
                  <div className="p-6 sm:p-8 rounded-2xl bg-emerald-500/10 border border-emerald-500/30 text-center space-y-4">
                    <div className="w-14 h-14 rounded-full bg-emerald-500/20 text-emerald-600 dark:text-emerald-400 flex items-center justify-center mx-auto border border-emerald-500/40">
                      <CheckCircle2 className="w-8 h-8" />
                    </div>
                    <div>
                      <h4 className="font-display text-lg sm:text-xl font-bold dark:text-[#F8FAFC] text-slate-900">
                        Message Sent Successfully!
                      </h4>
                      <p className="text-xs sm:text-sm dark:text-[#94A3B8] text-slate-700 font-medium mt-2 max-w-md mx-auto leading-relaxed">
                        Thank you, <strong className="dark:text-[#F8FAFC] text-slate-900">{formData.name}</strong>. Your message and contact details have been transmitted directly to <strong className="text-blue-600 dark:text-[#06B6D4] font-mono">{personalInfo.email}</strong>. I will get back to you shortly at <strong className="dark:text-[#F8FAFC] text-slate-900 font-mono">{formData.email}</strong>.
                      </p>
                    </div>
                    <div className="pt-2">
                      <button
                        onClick={() => {
                          setStatus('idle');
                          setFormData({ name: '', email: '', subject: '', message: '' });
                        }}
                        className="px-5 py-2.5 text-xs rounded-xl bg-blue-600 hover:bg-blue-700 dark:bg-[#2563EB] dark:hover:bg-[#1D4ED8] text-white font-semibold transition-all shadow-md hover:scale-105 cursor-pointer"
                      >
                        Send Another Message
                      </button>
                    </div>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-4">
                    {status === 'error' && (
                      <div className="p-4 rounded-xl bg-rose-500/10 border border-rose-500/30 space-y-2 text-xs text-rose-600 dark:text-rose-300 font-medium">
                        <div className="flex items-start gap-2.5">
                          <AlertCircle className="w-4 h-4 text-rose-600 shrink-0 mt-0.5" />
                          <span>{errorMessage}</span>
                        </div>
                        <div className="pt-1 pl-6">
                          <a
                            href={`mailto:${personalInfo.email}?subject=${encodeURIComponent(formData.subject || `Portfolio Inquiry from ${formData.name}`)}&body=${encodeURIComponent(`Name: ${formData.name}\nEmail: ${formData.email}\n\nMessage:\n${formData.message}`)}`}
                            className="inline-flex items-center gap-1.5 text-xs text-blue-600 dark:text-[#06B6D4] hover:underline font-bold"
                          >
                            <span>Open in your default email application instead &rarr;</span>
                          </a>
                        </div>
                      </div>
                    )}

                    <div 
                      className="grid grid-cols-1 sm:grid-cols-2 gap-4"
                      style={{ transform: 'translateZ(12px)' }}
                    >
                      <div>
                        <label htmlFor="name" className="block text-xs font-semibold dark:text-[#94A3B8] text-slate-800 mb-1.5">
                          Your Name *
                        </label>
                        <input
                          type="text"
                          id="name"
                          name="name"
                          value={formData.name}
                          onChange={handleChange}
                          placeholder="e.g. John Doe"
                          required
                          className="w-full px-3.5 py-2.5 rounded-xl dark:bg-[#0B1020] bg-slate-50 dark:border-[#1F2937] border-slate-300 border text-sm dark:text-[#F8FAFC] text-slate-900 placeholder-slate-400 focus:outline-none focus:border-blue-600 focus:ring-1 focus:ring-blue-600 dark:focus:border-[#2563EB] dark:focus:ring-[#2563EB] transition-all shadow-inner font-medium"
                        />
                      </div>

                      <div>
                        <label htmlFor="email" className="block text-xs font-semibold dark:text-[#94A3B8] text-slate-800 mb-1.5">
                          Your Email *
                        </label>
                        <input
                          type="email"
                          id="email"
                          name="email"
                          value={formData.email}
                          onChange={handleChange}
                          placeholder="e.g. john@example.com"
                          required
                          className="w-full px-3.5 py-2.5 rounded-xl dark:bg-[#0B1020] bg-slate-50 dark:border-[#1F2937] border-slate-300 border text-sm dark:text-[#F8FAFC] text-slate-900 placeholder-slate-400 focus:outline-none focus:border-blue-600 focus:ring-1 focus:ring-blue-600 dark:focus:border-[#2563EB] dark:focus:ring-[#2563EB] transition-all shadow-inner font-medium"
                        />
                      </div>
                    </div>

                    <div style={{ transform: 'translateZ(12px)' }}>
                      <label htmlFor="subject" className="block text-xs font-semibold dark:text-[#94A3B8] text-slate-800 mb-1.5">
                        Subject
                      </label>
                      <input
                        type="text"
                        id="subject"
                        name="subject"
                        value={formData.subject}
                        onChange={handleChange}
                        placeholder="e.g. Internship Opportunity / Collaboration"
                        className="w-full px-3.5 py-2.5 rounded-xl dark:bg-[#0B1020] bg-slate-50 dark:border-[#1F2937] border-slate-300 border text-sm dark:text-[#F8FAFC] text-slate-900 placeholder-slate-400 focus:outline-none focus:border-blue-600 focus:ring-1 focus:ring-blue-600 dark:focus:border-[#2563EB] dark:focus:ring-[#2563EB] transition-all shadow-inner font-medium"
                      />
                    </div>

                    <div style={{ transform: 'translateZ(12px)' }}>
                      <label htmlFor="message" className="block text-xs font-semibold dark:text-[#94A3B8] text-slate-800 mb-1.5">
                        Message *
                      </label>
                      <textarea
                        id="message"
                        name="message"
                        rows={4}
                        value={formData.message}
                        onChange={handleChange}
                        placeholder="Share your inquiry or project requirements..."
                        required
                        className="w-full px-3.5 py-2.5 rounded-xl dark:bg-[#0B1020] bg-slate-50 dark:border-[#1F2937] border-slate-300 border text-sm dark:text-[#F8FAFC] text-slate-900 placeholder-slate-400 focus:outline-none focus:border-blue-600 focus:ring-1 focus:ring-blue-600 dark:focus:border-[#2563EB] dark:focus:ring-[#2563EB] transition-all resize-none shadow-inner font-medium"
                      />
                    </div>

                    {/* Submit Button */}
                    <div style={{ transform: 'translateZ(15px)' }}>
                      <button
                        type="submit"
                        disabled={status === 'submitting'}
                        className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-3 rounded-xl bg-blue-600 hover:bg-blue-700 dark:bg-[#2563EB] dark:hover:bg-[#1D4ED8] text-white font-semibold text-sm shadow-md shadow-blue-500/25 dark:shadow-[#2563EB]/30 transition-all hover:scale-105 active:scale-95 border border-blue-500/40 dark:border-[#2563EB]/50 cursor-pointer disabled:opacity-50"
                      >
                        {status === 'submitting' ? (
                          <>
                            <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                            <span>Sending to {personalInfo.email}...</span>
                          </>
                        ) : (
                          <>
                            <Send className="w-4 h-4 text-white" />
                            <span>Send Message</span>
                          </>
                        )}
                      </button>
                    </div>
                  </form>
                )}
              </div>
            </Card3D>
          </div>

        </div>

      </div>
    </section>
  );
};
