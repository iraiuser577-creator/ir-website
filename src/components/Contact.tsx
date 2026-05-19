import { motion } from 'motion/react';
import { Send, MapPin, Phone, Mail } from 'lucide-react';
import { useState } from 'react';

export function Contact() {
  const [formState, setFormState] = useState<'idle' | 'submitting' | 'success'>('idle');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setFormState('submitting');
    // Simulate form submission
    setTimeout(() => {
      setFormState('success');
      setTimeout(() => setFormState('idle'), 3000);
    }, 1500);
  };

  return (
    <section className="py-32 bg-black relative z-10 border-t border-white/5" id="contact">
      <div className="absolute inset-0 bg-gradient-to-t from-sky-900/10 to-transparent pointer-events-none" />
      
      <div className="max-w-7xl mx-auto px-6 md:px-12 relative">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          className="mb-20 text-center max-w-3xl mx-auto"
        >
          <div className="flex items-center justify-center gap-4 mb-6">
            <div className="h-[2px] w-12 bg-sky-500" />
            <span className="text-xs font-bold tracking-widest text-sky-400 uppercase">Contact Us</span>
            <div className="h-[2px] w-12 bg-sky-500" />
          </div>
          <h2 className="font-display text-5xl md:text-7xl font-bold tracking-tighter mb-6">
            Let's create something <span className="text-white/40 italic">extraordinary.</span>
          </h2>
          <p className="text-xl text-white/60 font-light">
            Whether you have a project in mind or just want to say hello, our inbox is always open.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24">
          {/* Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8 }}
            className="bg-neutral-900/50 backdrop-blur-md border border-white/10 rounded-3xl p-8 md:p-12 shadow-2xl relative overflow-hidden"
          >
            <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-sky-500 via-cyan-500 to-sky-500" />
            
            <form onSubmit={handleSubmit} className="space-y-8 relative z-10">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div className="space-y-2">
                  <label htmlFor="firstName" className="text-xs font-bold tracking-widest uppercase text-white/50 ml-2">First Name</label>
                  <input 
                    type="text" 
                    id="firstName" 
                    required
                    className="w-full bg-black/50 border border-white/10 rounded-xl px-5 py-4 text-white focus:outline-none focus:border-sky-500 focus:ring-1 focus:ring-sky-500 transition-all"
                    placeholder="Jane"
                  />
                </div>
                <div className="space-y-2">
                  <label htmlFor="lastName" className="text-xs font-bold tracking-widest uppercase text-white/50 ml-2">Last Name</label>
                  <input 
                    type="text" 
                    id="lastName" 
                    className="w-full bg-black/50 border border-white/10 rounded-xl px-5 py-4 text-white focus:outline-none focus:border-sky-500 focus:ring-1 focus:ring-sky-500 transition-all"
                    placeholder="Doe"
                  />
                </div>
              </div>
              
              <div className="space-y-2">
                <label htmlFor="email" className="text-xs font-bold tracking-widest uppercase text-white/50 ml-2">Email Address</label>
                <input 
                  type="email" 
                  id="email" 
                  required
                  className="w-full bg-black/50 border border-white/10 rounded-xl px-5 py-4 text-white focus:outline-none focus:border-sky-500 focus:ring-1 focus:ring-sky-500 transition-all"
                  placeholder="jane@example.com"
                />
              </div>
              
              <div className="space-y-2">
                <label htmlFor="subject" className="text-xs font-bold tracking-widest uppercase text-white/50 ml-2">Subject</label>
                <select 
                  id="subject"
                  className="w-full bg-black/50 border border-white/10 rounded-xl px-5 py-4 text-white focus:outline-none focus:border-sky-500 focus:ring-1 focus:ring-sky-500 transition-all appearance-none"
                >
                  <option value="project">New Project Inquiry</option>
                  <option value="career">Career / Internship</option>
                  <option value="press">Press / Media</option>
                  <option value="other">Other</option>
                </select>
              </div>
              
              <div className="space-y-2">
                <label htmlFor="message" className="text-xs font-bold tracking-widest uppercase text-white/50 ml-2">Message</label>
                <textarea 
                  id="message" 
                  required
                  rows={5}
                  className="w-full bg-black/50 border border-white/10 rounded-xl px-5 py-4 text-white focus:outline-none focus:border-sky-500 focus:ring-1 focus:ring-sky-500 transition-all resize-none"
                  placeholder="Tell us about your project..."
                />
              </div>
              
              <button 
                type="submit" 
                disabled={formState !== 'idle'}
                className="w-full py-5 rounded-xl bg-white text-black font-bold uppercase tracking-widest text-sm hover:bg-sky-400 hover:text-white transition-all duration-300 flex items-center justify-center gap-3 disabled:opacity-70 disabled:cursor-not-allowed group"
              >
                {formState === 'idle' && (
                  <>
                    Send Message
                    <Send className="w-4 h-4 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                  </>
                )}
                {formState === 'submitting' && 'Sending...'}
                {formState === 'success' && 'Message Sent!'}
              </button>
            </form>
          </motion.div>
          
          {/* Contact Info */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="flex flex-col justify-center space-y-12"
          >
            <div>
              <h3 className="font-display text-3xl font-bold mb-8">Offices</h3>
              
              <div className="space-y-10">
                <div className="flex gap-6 items-start group">
                  <div className="w-12 h-12 rounded-full border border-white/10 bg-white/5 flex items-center justify-center flex-shrink-0 group-hover:bg-sky-500/20 group-hover:border-sky-500/50 transition-all">
                    <MapPin className="w-5 h-5 text-white/70 group-hover:text-sky-400 transition-colors" />
                  </div>
                  <div>
                    <h4 className="text-xl font-bold mb-2">United States</h4>
                    <address className="not-italic text-white/60 font-light leading-relaxed">
                      2435 Colt Rd<br />
                      Rancho Palos Verdes<br />
                      CA 90275
                    </address>
                  </div>
                </div>
                
                <div className="flex gap-6 items-start group">
                  <div className="w-12 h-12 rounded-full border border-white/10 bg-white/5 flex items-center justify-center flex-shrink-0 group-hover:bg-sky-500/20 group-hover:border-sky-500/50 transition-all">
                    <MapPin className="w-5 h-5 text-white/70 group-hover:text-sky-400 transition-colors" />
                  </div>
                  <div>
                    <h4 className="text-xl font-bold mb-2">Nepal</h4>
                    <address className="not-italic text-white/60 font-light leading-relaxed">
                      Museum Road, Chhauni<br />
                      Kathmandu, Nepal
                    </address>
                  </div>
                </div>
              </div>
            </div>
            
            <div className="h-px w-full bg-white/10" />
            
            <div>
              <h3 className="font-display text-3xl font-bold mb-8">Reach Out</h3>
              <div className="space-y-6">
                <a href="tel:1-310-710-0465" className="flex items-center gap-6 group w-fit">
                  <div className="w-12 h-12 rounded-full border border-white/10 bg-white/5 flex items-center justify-center flex-shrink-0 group-hover:bg-cyan-500/20 group-hover:border-cyan-500/50 transition-all">
                    <Phone className="w-5 h-5 text-white/70 group-hover:text-cyan-400 transition-colors" />
                  </div>
                  <span className="text-lg text-white/70 font-light group-hover:text-white transition-colors">1-310-710-0465</span>
                </a>
                
                <a href="mailto:contact@incessantrain.com" className="flex items-center gap-6 group w-fit">
                  <div className="w-12 h-12 rounded-full border border-white/10 bg-white/5 flex items-center justify-center flex-shrink-0 group-hover:bg-cyan-500/20 group-hover:border-cyan-500/50 transition-all">
                    <Mail className="w-5 h-5 text-white/70 group-hover:text-cyan-400 transition-colors" />
                  </div>
                  <span className="text-lg text-white/70 font-light group-hover:text-white transition-colors break-all">contact@incessantrain.com</span>
                </a>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
