import { motion, useScroll, useTransform } from "motion/react";
import { useRef } from "react";

const movies = [
  {
    id: "hotd",
    title: "HOUSE OF THE DRAGON",
    subtitle: "VFX & Animation",
    image:
      "https://images.unsplash.com/photo-1599839619722-39751411ea63?q=80&w=2000&auto=format&fit=crop", // dark dragon/fantasy vibe
  },
  {
    id: "stranger-things",
    title: "STRANGER THINGS",
    subtitle: "VFX Sequence",
    image:
      "https://images.unsplash.com/photo-1518709268805-4e9042af9f23?q=80&w=2000&auto=format&fit=crop", // dark woods/sci-fi
  },
  {
    id: "jack-ryan",
    title: "JACK RYAN",
    subtitle: "Compositing & Effects",
    image:
      "https://images.unsplash.com/photo-1544735716-392fe2489ffa?q=80&w=2000&auto=format&fit=crop", // action/urban
  },
  {
    id: "see",
    title: "SEE",
    subtitle: "World Building",
    image:
      "https://images.unsplash.com/photo-1473654729523-203e25dfda10?q=80&w=2000&auto=format&fit=crop", // tribal/nature
  },
  {
    id: "plane",
    title: "PLANE",
    subtitle: "Action Sequences",
    image:
      "https://images.unsplash.com/photo-1559688460-752e519c7270?q=80&w=2000&auto=format&fit=crop", // aviation/drama
  },
  {
    id: "gangs-of-london",
    title: "GANGS OF LONDON",
    subtitle: "CG Environments",
    image:
      "https://images.unsplash.com/photo-1605806616949-1e87b487cb2a?q=80&w=2000&auto=format&fit=crop", // rainy city/moody
  },
];

export function VfxGallery() {
  const containerRef = useRef<HTMLDivElement>(null);

  return (
    <div
      className="pt-32 pb-24 min-h-screen bg-black relative overflow-hidden"
      ref={containerRef}
    >
      {/* Background glow */}
      <div className="absolute top-[20%] left-1/2 -translate-x-1/2 w-[800px] h-[800px] bg-sky-900/20 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="mb-16 md:mb-24 text-center md:text-left"
        >
          <div className="flex flex-col md:flex-row justify-between items-end gap-8">
            <div>
              <div className="flex items-center gap-4 mb-6 justify-center md:justify-start">
                <div className="h-[2px] w-12 bg-sky-500" />
                <span className="text-xs font-bold tracking-widest text-sky-400 uppercase">
                  Visual Effects
                </span>
              </div>
              <h1 className="font-display text-5xl md:text-7xl lg:text-8xl font-bold tracking-tighter mb-4 text-white">
                VFX <span className="text-white/30 italic">Gallery</span>
              </h1>
            </div>
            <p className="text-white/60 text-lg max-w-sm font-light text-center md:text-left pb-4">
              Pushing the boundaries of imagination with industry-leading visual
              effects and CGI.
            </p>
          </div>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
          {movies.map((movie, index) => (
            <VfxCard key={movie.id} movie={movie} index={index} />
          ))}
        </div>
      </div>
    </div>
  );
}

function VfxCard({ movie, index }: { movie: any; index: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const y = useTransform(scrollYProgress, [0, 1], ["-10%", "10%"]);

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{
        delay: index * 0.1,
        duration: 0.8,
        ease: [0.16, 1, 0.3, 1],
      }}
      className="group relative overflow-hidden rounded-2xl cursor-pointer bg-neutral-900 aspect-[2/3]"
    >
      <motion.div
        style={{ y, height: "120%" }}
        className="absolute -top-[10%] inset-x-0 w-full"
      >
        <img
          src={movie.image}
          alt={movie.title}
          className="absolute inset-0 w-full h-full object-cover transition-transform duration-[1.5s] ease-out group-hover:scale-110 opacity-60 group-hover:opacity-100"
        />
      </motion.div>
      <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent opacity-90 group-hover:opacity-70 transition-opacity duration-500" />

      <div className="absolute inset-0 p-8 flex flex-col justify-end transform translate-y-4 group-hover:translate-y-0 transition-transform duration-500 ease-out">
        <span className="text-xs font-bold tracking-[0.2em] text-sky-400 uppercase mb-3 block opacity-0 group-hover:opacity-100 transition-opacity duration-300 transform translate-y-2 group-hover:translate-y-0 delay-100">
          {movie.subtitle}
        </span>
        <h3 className="font-display text-3xl font-bold text-white mb-2 leading-tight">
          {movie.title}
        </h3>
        <div className="flex items-center gap-4 mt-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300 delay-200">
          <div className="w-8 h-[2px] bg-sky-500 transition-all duration-500 group-hover:w-12 delay-300" />
        </div>
      </div>
    </motion.div>
  );
}
