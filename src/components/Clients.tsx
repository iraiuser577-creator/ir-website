import { motion } from 'motion/react';

const brands = [
  { name: "Amazon Prime", logo: "/images/brands/amazon-prime.png" },
  { name: "Apple TV", logo: "/images/brands/apple-tv.png" },
  { name: "CBS", logo: "/images/brands/cbs.png" },
  { name: "Disney Plus", logo: "/images/brands/disney-plus.png" },
  { name: "Fox Studios", logo: "/images/brands/fox-studios.png" },
  { name: "HBO Max", logo: "/images/brands/hbo-max.png" },
  { name: "Hulu", logo: "/images/brands/hulu.png" },
  { name: "IFRC", logo: "/images/brands/ifrc.png" },
  { name: "NBC", logo: "/images/brands/nbc.png" },
  { name: "Netflix", logo: "/images/brands/netflix.png" },
  { name: "Nickelodeon", logo: "/images/brands/nickelodeon.png" },
  { name: "Paramount", logo: "/images/brands/paramount.png" },
  { name: "Peacock", logo: "/images/brands/peacock.png" },
  { name: "Sony Pictures", logo: "/images/brands/sony-pictures.png" },
  { name: "Titmouse", logo: "/images/brands/titmouse.png" },
  { name: "Warner Bros", logo: "/images/brands/warner-bros.png" },
];



export function Clients() {
  return (
    <section className="py-24 bg-gradient-to-b from-black via-zinc-950 to-black relative z-10 overflow-hidden border-t border-b border-white/5">      <div className="max-w-7xl mx-auto px-6 md:px-12 mb-12 text-center">
      <motion.p
        initial={{ opacity: 0, y: 10 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="text-sm font-semibold tracking-[0.2em] uppercase text-white/40"
      >
        Trusted by the world's leading storytellers
      </motion.p>
    </div>

      <div className="relative flex overflow-x-hidden group">
        <div className="absolute inset-y-0 left-0 w-32 bg-gradient-to-r from-black to-transparent z-10 pointer-events-none" />
        <div className="absolute inset-y-0 right-0 w-32 bg-gradient-to-l from-black to-transparent z-10 pointer-events-none" />

        <div className="flex animate-marquee group-hover:pause gap-16 items-center whitespace-nowrap">
          {[...brands, ...brands, ...brands].map((brand, i) => (
            <motion.div
              key={`${brand.name}-${i}`}
              whileHover={{ y: -4 }}
              className="
    relative
    flex items-center justify-center
    min-w-[190px] md:min-w-[230px]
    rounded-2xl
    px-8 py-5

    bg-zinc-100/90
    backdrop-blur-xl

    border border-white/20

    shadow-[0_8px_30px_rgba(0,0,0,0.15)]

    hover:bg-white
    transition-all duration-500

    overflow-hidden
    group
  "
            >
              {/* soft reflection */}
              <div
                className="
      absolute inset-0
      bg-gradient-to-br
      from-white/60
      via-white/10
      to-transparent
      opacity-60
      pointer-events-none
    "
              />

              <img
                src={brand.logo}
                alt={brand.name}
                className="
      relative z-10
      h-10 md:h-14
      w-auto
      object-contain

      group-hover:scale-105
      transition-transform duration-500
    "
              />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
