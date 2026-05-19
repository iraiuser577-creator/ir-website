import { motion } from "motion/react";
import { Linkedin } from "lucide-react";

const leaders = [
  {
    name: "Kiran Bhakta Joshi",
    role: "Founder & CEO",
    bio: "Former Disney Animation Supervisor with over two decades of experience in the animation industry. Kiran has supervised animation for blockbuster hits like 'Beauty and the Beast', 'Aladdin', 'The Lion King', and 'The Hunchback of Notre Dame' before founding Incessant Rain.",
    image:
      "/kiran_sir.png", // Placeholder image representing CEO
    linkedin: "#",
  },
];

export function Leadership() {
  return (
    <section
      className="py-32 bg-black relative z-10 border-t border-white/5"
      id="leadership"
    >
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        {/* <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          className="mb-24 md:mb-32 max-w-6xl"
        >
          <div className="flex items-center gap-4 mb-6">
            <div className="h-[2px] w-12 bg-cyan-500" />
            <span className="text-xs font-bold tracking-widest text-cyan-400 uppercase">
              Leadership
            </span>
          </div>
          <h2 className="font-display text-4xl md:text-6xl font-bold tracking-tight mb-6">
            Visionaries behind <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-sky-500">
              the magic.
            </span>
          </h2>
          <p className="text-xl text-white/60 font-light leading-relaxed">
            Guided by industry veterans with deep roots in global entertainment,
            taking storytelling to the next dimension.
          </p>
        </motion.div> */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          className="mb-20 text-center max-w-2xl mx-auto"
        >
          <div className="flex items-center justify-center gap-4 mb-6">
            <div className="h-[2px] w-12 bg-sky-500" />
            <span className="text-xs font-bold tracking-widest text-sky-400 uppercase">Leadership</span>
            <div className="h-[2px] w-12 bg-sky-500" />
          </div>
          <h2 className="font-display text-5xl md:text-7xl font-bold tracking-tighter mb-6">
            Visionaries behind    <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-sky-500">
              the magic.
            </span>
          </h2>
          <p className="text-xl text-white/60 font-light">
            Guided by industry veterans with deep roots in global entertainment,
            taking storytelling to the next dimension.          </p>
        </motion.div>

        <div className="flex justify-center">
          {leaders.map((leader, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ delay: i * 0.1, duration: 0.8 }}
              className="group max-w-xl w-full"
            >
              <div className="relative aspect-[3/4] w-full rounded-3xl overflow-hidden mb-8 bg-neutral-900 shadow-2xl">
                <img
                  src={leader.image}
                  alt={leader.name}
                  className="w-full h-full object-cover grayscale opacity-80 group-hover:grayscale-0 group-hover:scale-105 group-hover:opacity-100 transition-all duration-700 ease-out"
                />
                <div className="absolute inset-x-0 bottom-0 p-6 flex justify-end">
                  <a
                    href={leader.linkedin}
                    className="w-12 h-12 rounded-full bg-white/10 backdrop-blur-md flex items-center justify-center hover:bg-cyan-500 hover:text-white transition-colors transform translate-y-4 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 duration-300"
                  >
                    <Linkedin className="w-5 h-5" />
                  </a>
                </div>
              </div>

              <div>
                <h3 className="font-display text-3xl font-bold mb-2 text-white">
                  {leader.name}
                </h3>
                <h4 className="text-sm font-bold tracking-widest text-sky-400 uppercase mb-6">
                  {leader.role}
                </h4>
                <p className="text-white/60 font-light leading-relaxed">
                  {leader.bio}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
