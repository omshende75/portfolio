import React, { useState } from 'react';
import { Mail, MapPin, Send, Loader2, Check, AlertCircle } from 'lucide-react';
import { SOCIAL_LINKS, PORTFOLIO_OWNER } from '../constants';
import Reveal from './Reveal';

const Contact: React.FC = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });
  
  const [errors, setErrors] = useState({
    name: '',
    email: '',
    message: ''
  });

  const [status, setStatus] = useState<'idle' | 'submitting' | 'success'>('idle');

  const validateForm = () => {
    let isValid = true;
    const newErrors = { name: '', email: '', message: '' };

    // Name Validation
    if (!formData.name.trim()) {
      newErrors.name = 'Name is required';
      isValid = false;
    }

    // Email Validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!formData.email.trim()) {
      newErrors.email = 'Email is required';
      isValid = false;
    } else if (!emailRegex.test(formData.email)) {
      newErrors.email = 'Please enter a valid email address';
      isValid = false;
    }

    // Message Validation
    if (!formData.message.trim()) {
      newErrors.message = 'Message is required';
      isValid = false;
    } else if (formData.message.trim().length < 10) {
      newErrors.message = 'Message must be at least 10 characters long';
      isValid = false;
    }

    setErrors(newErrors);
    return isValid;
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    
    // Clear error for this field when user starts typing
    if (errors[name as keyof typeof errors]) {
      setErrors(prev => ({ ...prev, [name]: '' }));
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!validateForm()) {
      return;
    }

    setStatus('submitting');
    
    // Simulate API call
    setTimeout(() => {
      setStatus('success');
      setFormData({ name: '', email: '', subject: '', message: '' });
      setErrors({ name: '', email: '', message: '' });
      
      // Reset status after 3 seconds
      setTimeout(() => setStatus('idle'), 3000);
    }, 2000);
  };

  return (
    <section id="contact" className="py-24 bg-slate-50 dark:bg-dark-bg relative transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          
          {/* Info */}
          <div>
            <Reveal>
              <h2 className="text-3xl md:text-5xl font-bold text-slate-900 dark:text-white mb-6">Let's build something <br/> <span className="text-blue-500">extraordinary.</span></h2>
            </Reveal>
            <Reveal delay={0.1}>
              <p className="text-slate-600 dark:text-gray-400 text-lg mb-10">
                I'm currently available for freelance projects and full-time roles. If you have an idea that needs a futuristic touch, I'd love to hear about it.
              </p>
            </Reveal>
            
            <Reveal delay={0.2}>
              <div className="space-y-6">
                <div className="flex items-center gap-4 text-slate-700 dark:text-gray-300">
                  <div className="p-3 glass-panel rounded-full text-blue-600 dark:text-blue-400">
                     <Mail size={20} />
                  </div>
                  <span>omshende5005@gmail.com</span>
                </div>
                <div className="flex items-center gap-4 text-slate-700 dark:text-gray-300">
                  <div className="p-3 glass-panel rounded-full text-purple-600 dark:text-purple-400">
                     <MapPin size={20} />
                  </div>
                  <span>Pune, India</span>
                </div>
              </div>
            </Reveal>

            <Reveal delay={0.3}>
              <div className="mt-12">
                 <h4 className="text-slate-900 dark:text-white font-semibold mb-4">Connect</h4>
                 <div className="flex gap-4">
                    {SOCIAL_LINKS.map(link => (
                      <a 
                        key={link.platform} 
                        href={link.url} 
                        target="_blank" 
                        rel="noopener noreferrer"
                        className="px-6 py-3 glass-card rounded-lg text-slate-600 dark:text-gray-400 hover:text-blue-600 dark:hover:text-white hover:bg-white dark:hover:bg-white/10 transition-all"
                      >
                          {link.platform}
                      </a>
                    ))}
                 </div>
              </div>
            </Reveal>
          </div>

          {/* Form */}
          <Reveal delay={0.2}>
            <div className="glass-card p-8 rounded-2xl border border-slate-200 dark:border-white/5 bg-white/50 dark:bg-slate-800/40">
              <form className="space-y-6" onSubmit={handleSubmit} noValidate>
                 <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                       <label htmlFor="name" className="text-sm font-medium text-slate-600 dark:text-gray-400">Name <span className="text-red-500">*</span></label>
                       <input 
                          type="text" 
                          name="name" 
                          id="name"
                          value={formData.name} 
                          onChange={handleChange}
                          className={`w-full bg-white dark:bg-slate-900/50 border rounded-lg px-4 py-3 text-slate-900 dark:text-white outline-none transition-all disabled:opacity-50 ${
                            errors.name 
                              ? 'border-red-500 focus:ring-2 focus:ring-red-500/20' 
                              : 'border-slate-200 dark:border-slate-700 focus:ring-2 focus:ring-blue-500 focus:border-transparent'
                          }`}
                          placeholder="John Doe" 
                          disabled={status === 'submitting'}
                       />
                       {errors.name && (
                         <p className="text-red-500 text-xs flex items-center gap-1 mt-1">
                           <AlertCircle size={12} /> {errors.name}
                         </p>
                       )}
                    </div>
                    <div className="space-y-2">
                       <label htmlFor="email" className="text-sm font-medium text-slate-600 dark:text-gray-400">Email <span className="text-red-500">*</span></label>
                       <input 
                          type="email" 
                          name="email" 
                          id="email"
                          value={formData.email} 
                          onChange={handleChange}
                          className={`w-full bg-white dark:bg-slate-900/50 border rounded-lg px-4 py-3 text-slate-900 dark:text-white outline-none transition-all disabled:opacity-50 ${
                            errors.email 
                              ? 'border-red-500 focus:ring-2 focus:ring-red-500/20' 
                              : 'border-slate-200 dark:border-slate-700 focus:ring-2 focus:ring-blue-500 focus:border-transparent'
                          }`}
                          placeholder="john@example.com" 
                          disabled={status === 'submitting'}
                       />
                       {errors.email && (
                         <p className="text-red-500 text-xs flex items-center gap-1 mt-1">
                           <AlertCircle size={12} /> {errors.email}
                         </p>
                       )}
                    </div>
                 </div>
                 <div className="space-y-2">
                    <label htmlFor="subject" className="text-sm font-medium text-slate-600 dark:text-gray-400">Subject</label>
                    <input 
                      type="text" 
                      name="subject" 
                      id="subject"
                      value={formData.subject} 
                      onChange={handleChange}
                      className="w-full bg-white dark:bg-slate-900/50 border border-slate-200 dark:border-slate-700 rounded-lg px-4 py-3 text-slate-900 dark:text-white focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all disabled:opacity-50" 
                      placeholder="Project collaboration" 
                      disabled={status === 'submitting'}
                    />
                 </div>
                 <div className="space-y-2">
                    <label htmlFor="message" className="text-sm font-medium text-slate-600 dark:text-gray-400">Message <span className="text-red-500">*</span></label>
                    <textarea 
                      name="message" 
                      id="message"
                      rows={4} 
                      value={formData.message} 
                      onChange={handleChange}
                      className={`w-full bg-white dark:bg-slate-900/50 border rounded-lg px-4 py-3 text-slate-900 dark:text-white outline-none transition-all disabled:opacity-50 ${
                        errors.message 
                          ? 'border-red-500 focus:ring-2 focus:ring-red-500/20' 
                          : 'border-slate-200 dark:border-slate-700 focus:ring-2 focus:ring-blue-500 focus:border-transparent'
                      }`}
                      placeholder="Tell me about your project..." 
                      disabled={status === 'submitting'}
                    />
                    {errors.message && (
                      <p className="text-red-500 text-xs flex items-center gap-1 mt-1">
                        <AlertCircle size={12} /> {errors.message}
                      </p>
                    )}
                 </div>
                 <button 
                  type="submit" 
                  disabled={status !== 'idle'}
                  className={`w-full font-bold py-4 rounded-lg flex items-center justify-center gap-2 transition-all transform hover:-translate-y-1 ${
                    status === 'success' 
                      ? 'bg-green-600 hover:bg-green-500 text-white cursor-default hover:translate-y-0' 
                      : 'bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-500 hover:to-purple-500 text-white'
                  } disabled:opacity-80 disabled:hover:translate-y-0 disabled:cursor-not-allowed`}
                 >
                    {status === 'submitting' ? (
                      <>
                        <Loader2 size={18} className="animate-spin" /> Sending...
                      </>
                    ) : status === 'success' ? (
                      <>
                        <Check size={18} /> Message Sent!
                      </>
                    ) : (
                      <>
                        Send Message <Send size={18} />
                      </>
                    )}
                 </button>
              </form>
            </div>
          </Reveal>

        </div>
        
        <footer className="mt-24 pt-8 border-t border-slate-200 dark:border-slate-800 text-center text-slate-500 dark:text-gray-500 text-sm">
           <p>© {new Date().getFullYear()} {PORTFOLIO_OWNER}. Built with React, Tailwind & Gemini AI.</p>
        </footer>
      </div>
    </section>
  );
};

export default Contact;