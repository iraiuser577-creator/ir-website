import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'motion/react';
import { ArrowUpRight, Play } from 'lucide-react';

export function Studio() {
  const containerRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"]
  });

  const bgY = useTransform(scrollYProgress, [0, 1], ["-20%", "20%"]);

  return (
    <section className="relative py-32 bg-black overflow-hidden z-10" id="about-us" ref={containerRef}>
      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-20">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">

          {/* Text Content */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="relative z-30"
          >
            <div className="flex items-center gap-4 mb-8">
              <div className="h-[2px] w-12 bg-sky-500" />
              <span className="text-xs font-bold tracking-widest text-sky-400 uppercase">The Studio</span>
            </div>

            <h2 className="font-display text-4xl md:text-6xl font-bold tracking-tighter mb-8 leading-[1.1]">
              Pioneering <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-sky-400 to-cyan-500 italic">Digital Artistry</span>
            </h2>

            <div className="space-y-6 text-lg text-white/70 font-light max-w-xl">
              <p>
                Incessant Rain Studios is a multi-award-winning animation and visual effects studio with a global footprint. With facilities in the US and Nepal, we blend diverse talent with cutting-edge technology.
              </p>
              <p>
                Our philosophy is simple: technology should serve the story. From high-end character animation to complex environment generation, every pixel we render brings our partners' visions closer to reality.
              </p>
            </div>

            <div className="mt-12 flex items-center gap-6">
              <button className="px-8 py-4 rounded-full bg-white text-black font-semibold hover:bg-neutral-200 hover:scale-105 transition-all duration-300 text-sm tracking-wide uppercase">
                Meet The Team
              </button>
              <button className="group flex items-center gap-3 text-sm font-semibold uppercase tracking-wider text-white hover:text-sky-400 transition-colors">
                Studio Tour
                <ArrowUpRight className="w-4 h-4 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
              </button>
            </div>
          </motion.div>

          {/* Image/Video Grid */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="relative"
          >
            {/* Main Image */}
            <div className="relative rounded-3xl overflow-hidden aspect-[4/5] md:aspect-square bg-neutral-900 shadow-2xl">
              <motion.div style={{ y: bgY, height: "140%" }} className="absolute -top-[20%] inset-x-0 w-full">
                <img
                  src="/images/clay-award.png"
                  alt="Studio Workspace"
                  className="w-full h-full object-fit opacity-80"
                />
              </motion.div>

              {/* <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent flex items-end p-8">
                <div className="flex items-center gap-4 cursor-pointer group">
                  <div className="w-14 h-14 rounded-full bg-white text-black flex items-center justify-center group-hover:scale-110 transition-transform">
                    <Play className="w-6 h-6 ml-1" />
                  </div>
                  <div>
                    <h3 className="text-white font-bold tracking-wide">Behind The Scenes</h3>
                    <p className="text-white/60 text-sm">Play Video</p>
                  </div>
                </div>
              </div> */}
            </div>

            {/* Floating Image element */}
            <motion.div
              initial={{ y: 50, opacity: 0 }}
              whileInView={{ y: 0, opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.6, duration: 0.8 }}
              className="hidden md:block absolute -left-10 lg:-left-10 -bottom-12 w-48 lg:w-64 aspect-[3/4] rounded-2xl overflow-hidden border-4 border-black bg-neutral-900 shadow-2xl z-20"
            >
              <img
                src="/images/artists.jpg"
                alt="Artist at work"
                className="w-full h-full object-cover"
              />
            </motion.div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
