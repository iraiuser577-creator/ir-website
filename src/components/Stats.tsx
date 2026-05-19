import { motion, useInView } from 'motion/react';
import { useRef, useEffect, useState } from 'react';

const stats = [
  { value: 500, suffix: '+', label: 'Projects Delivered', desc: 'Animation, VFX & Video' },
  { value: 15, suffix: '+', label: 'Years Experience', desc: 'Pioneering digital art' },
  { value: 250, suffix: '+', label: 'Artists', desc: 'Global creative team' },
  { value: 50, suffix: '+', label: 'Awards', desc: 'Industry recognition' },
];

function CountUp({ end, duration = 2 }: { end: number, duration?: number }) {
  const [count, setCount] = useState(0);
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  useEffect(() => {
    if (isInView) {
      let startTime: number;
      let animationFrame: number;

      const step = (timestamp: number) => {
        if (!startTime) startTime = timestamp;
        const progress = Math.min((timestamp - startTime) / (duration * 1000), 1);
        
        // Easing out quint
        const easeOut = 1 - Math.pow(1 - progress, 5);
        setCount(Math.floor(easeOut * end));

        if (progress < 1) {
          animationFrame = window.requestAnimationFrame(step);
        } else {
          setCount(end);
        }
      };

      animationFrame = window.requestAnimationFrame(step);
      return () => window.cancelAnimationFrame(animationFrame);
    }
  }, [end, duration, isInView]);

  return <span ref={ref}>{count}</span>;
}

export function Stats() {
  return (
    <section className="py-32 bg-black relative z-10 border-t border-white/5">
      <div className="absolute inset-0 bg-gradient-to-b from-sky-900/10 to-transparent pointer-events-none" />
      
      <div className="max-w-7xl mx-auto px-6 md:px-12 relative">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          className="text-center mb-24 max-w-3xl mx-auto"
        >
          <h2 className="font-display text-4xl md:text-5xl lg:text-7xl font-bold tracking-tight mb-6">
            By The Numbers
          </h2>
          <p className="text-xl text-white/50 font-light">
            A track record of excellence in visual effects, feature animation, and breathtaking cinematic experiences.
          </p>
        </motion.div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-4 lg:gap-12">
          {stats.map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ delay: i * 0.1, duration: 0.8 }}
              className="flex flex-col items-center text-center group"
            >
              <div className="font-display text-5xl md:text-6xl lg:text-7xl font-bold text-white mb-2 tracking-tighter flex items-baseline">
                <CountUp end={stat.value} />
                <span className="text-sky-500">{stat.suffix}</span>
              </div>
              <div className="h-px w-12 bg-white/20 my-4 group-hover:w-24 group-hover:bg-sky-500/50 transition-all duration-500" />
              <h3 className="text-lg font-semibold text-white/90 uppercase tracking-widest mb-2">{stat.label}</h3>
              <p className="text-sm font-light text-white/50">{stat.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
