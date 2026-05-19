import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'motion/react';

const services = [
  {
    id: 'animation',
    title: 'Animation',
    description:
      'Creating expressive worlds and believable characters through high-end 3D animation for films, episodic content, and cinematic storytelling.',
    video: '/videos/animation.mp4',
  },
  {
    id: 'vfx',
    title: 'VFX',
    description:
      'Delivering cinematic visual effects, simulations, compositing, and digital environments that seamlessly blend imagination with reality.',
    video: '/videos/vfx.mp4',
  },
  {
    id: 'documentary',
    title: 'Documentary',
    description:
      'Crafting emotionally driven documentary films with powerful storytelling, cinematic visuals, and immersive post-production workflows.',
    video: '/videos/documentary.mp4',
  },
  {
    id: 'tv-commercial',
    title: 'TV Commercial',
    description:
      'Producing visually striking television commercials and branded campaigns designed to captivate audiences across digital and broadcast platforms.',
    video: '/videos/commercial.mp4',
  },
  {
    id: 'metaverse',
    title: 'Metaverse',
    description:
      'Building immersive metaverse experiences, virtual worlds, and interactive digital spaces powered by cutting-edge realtime technologies.',
    video: '/videos/metaverse.mp4',
  },
  {
    id: 'games',
    title: 'Games',
    description:
      'Developing cinematic game assets, trailers, realtime environments, and interactive experiences for modern gaming platforms.',
    video: '/videos/games.mp4',
  },
];

export function Services() {
  return (
    <section className="py-32 bg-black relative z-10" id="services">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          className="mb-24 md:mb-32 max-w-3xl"
        >
          <h2 className="font-display text-4xl md:text-6xl font-bold tracking-tight mb-6">
            Mastering the elements of <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-sky-500">production</span>
          </h2>
          <p className="text-xl text-white/60 font-light leading-relaxed">
            From pre-production concepts to final pixel delivery, our state-of-the-art studio is equipped to handle projects of any scale.
          </p>
        </motion.div>

        <div className="flex flex-col gap-24">
          {services.map((service, index) => (
            <ServiceCard key={service.id} service={service} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}

function ServiceCard({ service, index }: { service: any, index: number }) {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"]
  });

  const imgY = useTransform(scrollYProgress, [0, 1], ["-10%", "10%"]);

  return (
    <div
      id={service.id}
      ref={containerRef}
      className={`flex flex-col ${index % 2 !== 0 ? 'md:flex-row-reverse' : 'md:flex-row'} gap-8 md:gap-16 items-center`}
    >
      {/* Image Side */}
      <div className="w-full md:w-1/2 aspect-[4/3] relative overflow-hidden rounded-2xl">
        <motion.div style={{ y: imgY, scale: 1.1 }} className="absolute inset-0">
          <div className="absolute inset-0 bg-black/20 z-10" />
          <video
            src={service.video}
            autoPlay
            muted
            loop
            playsInline
            className="w-full h-full object-cover"
          >
            Your browser does not support the video tag.
          </video>
        </motion.div>
      </div>

      {/* Content Side */}
      <div className="w-full md:w-1/2 flex flex-col justify-center">
        <motion.div
          initial={{ opacity: 0, x: index % 2 !== 0 ? 30 : -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          <div className="flex items-center gap-4 mb-6">
            <span className="text-xs font-bold tracking-widest text-sky-400 uppercase">0{index + 1}</span>
            <div className="h-[1px] w-12 bg-sky-400/30" />
          </div>
          <h3 className="font-display text-4xl md:text-5xl font-bold mb-6">{service.title}</h3>
          <p className="text-lg text-white/60 mb-8 font-light leading-relaxed">
            {service.description}
          </p>
          <a
            href={`#${service.id}`}
            className="group flex items-center gap-3 text-sm font-semibold tracking-wider uppercase"
          >
            Learn More
            <span className="w-8 h-[1px] bg-white group-hover:w-12 transition-all duration-300" />
          </a>
        </motion.div>
      </div>
    </div>
  );
}
