import { motion } from 'motion/react';
import { ArrowRight } from 'lucide-react';

export function Careers() {
  return (
    <section className="py-32 bg-neutral-950 relative z-10" id="careers">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8 }}
          >
            <div className="flex items-center gap-4 mb-6">
              <div className="h-[2px] w-12 bg-cyan-500" />
              <span className="text-xs font-bold tracking-widest text-cyan-400 uppercase">Careers</span>
            </div>
            <h2 className="font-display text-4xl md:text-6xl font-bold tracking-tighter mb-6">
              Join Our <span className="text-white/40">Global Team</span>
            </h2>
            <p className="text-xl text-white/60 font-light mb-8 max-w-lg">
              We are always on the lookout for exceptional talent. Whether you're in Los Angeles or Kathmandu, if you're passionate about storytelling and visual effects, we want to hear from you.
            </p>

            <div className="space-y-4 mb-12">
              {[
                "Senior Animation Supervisor",
                "Look Development Artist",
                "Pipeline Technical Director",
                "VFX Producer"
              ].map((role, i) => (
                <div key={i} className="flex items-center justify-between p-6 rounded-2xl bg-white/5 border border-white/10 hover:bg-white/10 transition-colors group cursor-pointer">
                  <span className="font-bold">{role}</span>
                  <ArrowRight className="w-5 h-5 text-white/40 group-hover:text-cyan-400 group-hover:translate-x-1 transition-all" />
                </div>
              ))}
            </div>

            <button className="px-8 py-4 rounded-full bg-cyan-500 text-white font-semibold hover:bg-cyan-600 transition-colors uppercase tracking-wide text-sm">
              View All Openings
            </button>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="grid grid-cols-2 gap-4"
          >
            <div className="space-y-4 pt-12">
              <div className="aspect-[5/6] rounded-4xl overflow-hidden bg-white/5">
                <img src="/images/team.jpg" alt="Team collaboration" className="w-full h-full object-cover" />
              </div>
            </div>
            <div className="space-y-4">
              <div className="aspect-[4/5] rounded-3xl overflow-hidden bg-white/5">
                <img src="/images/team2.jpg" alt="Creative workspace" className="w-full h-full object-cover" />
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
