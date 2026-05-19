import { motion, useScroll, useTransform } from "motion/react";
import { useRef } from "react";

const videos = [
  {
    id: "nepal-1",
    title: "Nepal a Filmmaking Destination",
    subtitle: "Make Nepal your next film destination",
    image:
      "https://images.unsplash.com/photo-1544735716-392fe2489ffa?q=80&w=3000&auto=format&fit=crop",
    align: "left",
  },
  {
    id: "moving-mountains-1",
    title: "Moving Mountains: The Awakening",
    subtitle: "Post-earthquake documentary",
    image:
      "https://images.unsplash.com/photo-1543321528-912b7a488e00?q=80&w=3000&auto=format&fit=crop",
    align: "right",
  },
  {
    id: "nepal-2",
    title: "MAKE NEPAL YOUR NEXT FILM DESTINATION",
    subtitle: "Exclusive filmmaking destination",
    image:
      "https://images.unsplash.com/photo-1518709268805-4e9042af9f23?q=80&w=3000&auto=format&fit=crop",
    align: "left",
  },
  {
    id: "moving-mountains-2",
    title: "Moving Mountains",
    subtitle: "Behind the scenes",
    image:
      "https://images.unsplash.com/photo-1605806616949-1e87b487cb2a?q=80&w=3000&auto=format&fit=crop",
    align: "right",
  },
];

export function VideoGallery() {
  const containerRef = useRef<HTMLDivElement>(null);

  return (
    <div
      className="pt-32 pb-24 min-h-screen bg-black relative"
      ref={containerRef}
    >
      {/* Abstract background */}
      <div className="fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-[600px] bg-sky-900/10 rounded-full blur-[150px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="mb-16 md:mb-24 text-center"
        >
          <div className="flex items-center gap-4 mb-6 justify-center">
            <div className="h-[2px] w-12 bg-sky-500" />
            <span className="text-xs font-bold tracking-widest text-sky-400 uppercase">
              Video Library
            </span>
            <div className="h-[2px] w-12 bg-sky-500" />
          </div>
          <h1 className="font-display text-5xl md:text-7xl font-bold tracking-tighter mb-4 text-white">
            Cinematic <span className="text-white/30 italic">Videos</span>
          </h1>
          <p className="text-white/60 text-lg max-w-2xl mx-auto font-light pb-4">
            Explore our documentary and filmmaking destination videos showcasing
            extraordinary craft.
          </p>
        </motion.div>

        <div className="flex flex-col gap-12 md:gap-24">
          {videos.map((video, index) => (
            <VideoBanner key={video.id} video={video} index={index} />
          ))}
        </div>
      </div>
    </div>
  );
}

function VideoBanner({ video, index }: { video: any; index: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const y = useTransform(scrollYProgress, [0, 1], ["-15%", "15%"]);

  const isLeft = video.align === "left";

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
      className={`group relative overflow-hidden rounded-2xl cursor-pointer bg-neutral-900 w-full md:w-[85%] lg:w-[75%] aspect-[16/6] md:aspect-[21/6] ${isLeft ? "self-start" : "self-end"}`}
    >
      <motion.div
        style={{ y, height: "130%" }}
        className="absolute -top-[15%] inset-x-0 w-full"
      >
        <img
          src={video.image}
          alt={video.title}
          className="absolute inset-0 w-full h-full object-cover transition-transform duration-[2s] ease-out group-hover:scale-105 opacity-60 group-hover:opacity-90"
        />
      </motion.div>
      <div
        className={`absolute inset-0 bg-gradient-to-r ${isLeft ? "from-black/90 via-black/40 to-transparent" : "from-transparent via-black/40 to-black/90"} opacity-80 group-hover:opacity-90 transition-opacity duration-500`}
      />

      <div
        className={`absolute inset-0 p-8 md:p-16 flex flex-col justify-center ${isLeft ? "items-start text-left" : "items-end text-right"}`}
      >
        <span className="text-xs md:text-sm font-bold tracking-[0.2em] text-sky-400 uppercase mb-4 block opacity-0 group-hover:opacity-100 transition-opacity duration-500 transform translate-y-4 group-hover:translate-y-0 delay-100">
          Play Video
        </span>
        <h3 className="font-display text-2xl md:text-4xl lg:text-5xl font-bold text-white mb-2 leading-tight max-w-xl">
          {video.title}
        </h3>
        <p className="text-white/60 text-sm md:text-base mt-2 max-w-sm">
          {video.subtitle}
        </p>
        <div className="flex items-center gap-4 mt-6 opacity-0 group-hover:opacity-100 transition-opacity duration-500 delay-200">
          <div className="w-12 h-[2px] bg-sky-500 transition-all duration-700 ease-out group-hover:w-24 delay-300" />
        </div>
      </div>
    </motion.div>
  );
}
