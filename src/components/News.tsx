import { motion } from 'motion/react';
import { ArrowRight } from 'lucide-react';

const articles = [
  {
    "category": "Culture",
    "date": "April 20, 2026",
    "title": "Sharing Nepal’s Creative Vision in Dallas",
    "description": "Highlights from presenting our film in development and exploring investment opportunities at the Nepalese American Chamber of Commerce event in Dallas.",
    "image": "/images/event1.jpg",
    "link": "https://www.linkedin.com/feed/update/urn:li:activity:7460437114778849281/"
  },

  {
    "category": "Culture",
    "date": "April 20, 2026",
    "title": "Clay Bird Selected for RiverRun International Film Festival",
    "description": "Our film Clay Bird has been officially selected for the Oscar-qualifying RiverRun International Film Festival in Winston-Salem, NC.",
    "image": "/images/event2.jpg",
    "link": "https://lnkd.in/g_8vzRZj"
  },

  {
    "category": "Culture",
    "date": "April 20, 2026",
    "title": "Incessant Rain Studios at GDC San Francisco: Showcasing Yeti Quest",
    "description": "A first look at Yeti Quest — a story-driven adventure inspired by the legendary Yeti, unveiled at the Game Developers Conference in San Francisco.",
    "image": "/images/event3.jpg",
    "link": "https://www.linkedin.com/feed/update/urn:li:activity:7434724719997878272/"
  }

];

export function News() {
  return (
    <section className="py-32 bg-neutral-950 relative z-10 overflow-hidden" id="news">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-20">
          <div>
            <div className="flex items-center gap-4 mb-6">
              <div className="h-[2px] w-12 bg-cyan-500" />
              <span className="text-xs font-bold tracking-widest text-cyan-400 uppercase">Journal</span>
            </div>
            <h2 className="font-display text-5xl md:text-6xl font-bold tracking-tighter mb-4">
              Latest <span className="text-white/40">Updates</span>
            </h2>
          </div>
          <button className="mt-8 md:mt-0 flex items-center gap-2 text-sm font-semibold uppercase tracking-wider text-white hover:text-cyan-400 transition-colors group border-b border-white hover:border-cyan-400 pb-1">
            Read All News
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {articles.map((article, i) => (
            <motion.a
              key={i}
              href={article.link}
              target={article.link.startsWith('http') ? '_blank' : '_self'}
              rel="noreferrer"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ delay: i * 0.1, duration: 0.6 }}
              className="group flex flex-col cursor-pointer"
            >
              <div className="aspect-[4/3] w-full rounded-2xl overflow-hidden mb-6 relative">
                <img
                  src={article.image}
                  alt={article.title}
                  className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-black/20 group-hover:bg-transparent transition-colors duration-500" />
              </div>

              <div className="flex gap-4 items-center text-xs font-bold tracking-widest uppercase mb-4">
                <span className="text-cyan-400">{article.category}</span>
                <span className="w-1 h-1 rounded-full bg-white/30" />
                <span className="text-white/40">{article.date}</span>
              </div>

              <h3 className="font-display text-2xl font-bold text-white mb-3 group-hover:text-cyan-400 transition-colors duration-300">
                {article.title}
              </h3>

              <p className="text-white/60 font-light line-clamp-2">
                {article.description}
              </p>
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  );
}
