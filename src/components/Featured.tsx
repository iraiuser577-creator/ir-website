import { motion, useScroll, useTransform } from 'motion/react';
import { ArrowRight, PlayCircle } from 'lucide-react';
import { useRef } from 'react';

const featuredProjects = [
  {
    id: 'mandala',
    title: 'Mandala',
    subtitle: 'Animated Short Film',
    image: '/images/Mandala_award.png',
    size: 'large'
  },
  {
    id: 'nepal',
    title: 'In-House',
    subtitle: 'In-House',
    image: '/images/clay-bi.png',
    size: 'small'
  },
  {
    id: 'tig-notaro',
    title: 'Visual Effects',
    subtitle: 'Rooto',
    image: '/images/one-piece.png',
    size: 'small'
  }
];

export function Featured() {
  const containerRef = useRef<HTMLDivElement>(null);

  return (
    <section className="py-32 bg-neutral-950 relative z-10 overflow-hidden" id="featured" ref={containerRef}>
      {/* Background glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-sky-900/20 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          className="flex flex-col md:flex-row justify-between items-start md:items-end mb-20"
        >
          <div>
            <div className="flex items-center gap-4 mb-6">
              <div className="h-[2px] w-12 bg-sky-500" />
              <span className="text-xs font-bold tracking-widest text-sky-400 uppercase">Spotlight</span>
            </div>
            <h2 className="font-display text-5xl md:text-7xl font-bold tracking-tighter mb-4">
              Featured <span className="text-white/40">Work</span>
            </h2>
            <p className="text-white/60 text-xl max-w-xl font-light">
              Explore some of our most acclaimed projects bridging global entertainment and artistry.
            </p>
          </div>
          <button className="mt-8 md:mt-0 flex items-center gap-3 text-sm font-bold uppercase tracking-[0.2em] text-white hover:text-sky-400 transition-colors group">
            View Showreel
            <div className="w-10 h-10 rounded-full border border-white/20 flex items-center justify-center group-hover:border-sky-400 group-hover:bg-sky-400/10 transition-all">
              <PlayCircle className="w-5 h-5" />
            </div>
          </button>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8">
          {featuredProjects.map((project, index) => (
            <ProjectItem key={project.id} project={project} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}

function ProjectItem({ project, index }: { project: any, index: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], ["-10%", "10%"]);

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ delay: index * 0.1, duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
      className={`group relative overflow-hidden rounded-3xl cursor-pointer bg-neutral-900 ${project.size === 'large' ? 'md:col-span-2 md:aspect-[21/9]' : 'aspect-square md:aspect-[4/3]'
        }`}
    >
      <motion.div style={{ y, height: "120%" }} className="absolute -top-[10%] inset-x-0 w-full">
        <img
          src={project.image}
          alt={project.title}
          className="absolute inset-0 w-full h-full object-fill transition-transform duration-[1.5s] ease-out group-hover:scale-105 opacity-70 group-hover:opacity-100"
        />
      </motion.div>
      <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent opacity-80 group-hover:opacity-60 transition-opacity duration-500" />

      <div className="absolute inset-0 p-8 md:p-12 flex flex-col justify-end transform translate-y-4 group-hover:translate-y-0 transition-transform duration-500 ease-out">
        <span className="text-xs font-bold tracking-[0.2em] text-sky-300 uppercase mb-3 block opacity-0 group-hover:opacity-100 transition-opacity duration-300 transform translate-y-2 group-hover:translate-y-0 delay-100">
          {project.subtitle}
        </span>
        <h3 className="font-display text-3xl md:text-5xl lg:text-6xl font-bold text-white mb-2 leading-tight">
          {project.title}
        </h3>
        <div className="flex items-center gap-4 mt-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300 delay-200">
          <div className="h-[2px] w-0 bg-white group-hover:w-16 transition-all duration-700 ease-out delay-300" />
          <span className="text-sm font-semibold tracking-wider uppercase text-white">View Details</span>
        </div>
      </div>
    </motion.div>
  );
}
