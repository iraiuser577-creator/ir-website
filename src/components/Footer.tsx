import { motion } from 'motion/react';
import { Umbrella } from 'lucide-react';

export function Footer() {
  return (
    <footer className="bg-black pt-24 pb-12 border-t border-white/10 relative z-10" id="contact-us">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 lg:gap-24 mb-24">

          <div className="md:col-span-5 lg:col-span-4 flex flex-col">
            {/* <a href="/" className="font-display font-bold text-3xl tracking-tighter mb-6 flex items-center gap-2 text-sky-500">
              <Umbrella size={32} className="fill-current" />
              <span>INCESSANT RAIN</span>
            </a> */}
            <img
              src="/images/ir_logo.png"
              alt="Incessant Rain Logo"
              className="w-30 h-10 object-contain"
            />
            <p className="text-white/60 font-light mb-8 max-w-sm">
              An award-winning visual effects and animation studio pushing the boundaries of digital artistry.
            </p>
            <div className="mt-auto">
              <h4 className="text-sm font-semibold tracking-wider uppercase text-white/50 mb-4">Connect With Us</h4>
              <div className="flex gap-4">
                {['Twitter', 'LinkedIn', 'Instagram', 'Facebook'].map(social => (
                  <a key={social} href="#" className="text-white/80 hover:text-white transition-colors text-sm hover:underline underline-offset-4">
                    {social}
                  </a>
                ))}
              </div>
            </div>
          </div>

          <div className="md:col-span-7 lg:col-span-8 flex flex-col sm:flex-row gap-12 sm:gap-24">
            <div className="flex-1">
              <h4 className="text-xs font-bold tracking-widest text-sky-400 uppercase mb-6">US Office</h4>
              <address className="not-italic text-white/70 font-light space-y-2">
                <p>2435 COLT RD</p>
                <p>Rancho Palos Verdes</p>
                <p>CA 90275</p>
                <a href="tel:1-310-710-0465" className="block mt-4 hover:text-white transition-colors">1-310-710-0465</a>
                <a href="mailto:contact@incessantrain.com" className="block hover:text-white transition-colors">contact@incessantrain.com</a>
              </address>
            </div>

            <div className="flex-1">
              <h4 className="text-xs font-bold tracking-widest text-sky-400 uppercase mb-6">Nepal Office</h4>
              <address className="not-italic text-white/70 font-light space-y-2">
                <p>Museum Road, Chhauni</p>
                <p>Kathmandu, Nepal</p>
                <a href="tel:+977-1-5302445" className="block mt-4 hover:text-white transition-colors">+977-1-5302445\46</a>
                <a href="mailto:info@incessantrain.com" className="block hover:text-white transition-colors">info@incessantrain.com</a>
              </address>
            </div>
          </div>
        </div>

        <div className="flex flex-col sm:flex-row justify-between items-center pt-8 border-t border-white/10 text-white/40 text-sm font-light">
          <p>Copyright © {new Date().getFullYear()} Incessant Rain Studios. All Rights Reserved.</p>
          <div className="flex gap-6 mt-4 sm:mt-0">
            <a href="#" className="hover:text-white/80 transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-white/80 transition-colors">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
