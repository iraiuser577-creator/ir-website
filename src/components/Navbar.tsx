import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Menu, X } from "lucide-react";
import { Link, useLocation } from "react-router-dom";

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const links = [
    "HOME",
    "VFX",
    "ANIMATION",
    "VIDEO",
    "CAREERS",
    "ABOUT US",
    "CONTACT",
  ];

  const getPath = (link: string) => {
    switch (link) {
      case "HOME":
        return "/";
      case "VFX":
        return "/vfx";
      case "VIDEO":
        return "/video";
      case "ANIMATION":
        return "/#services";
      case "CAREERS":
        return "/#careers";
      case "ABOUT US":
        return "/#about-us";
      case "CONTACT":
        return "/#contact";
      default:
        return "/";
    }
  };

  return (
    <>
      <motion.nav
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${scrolled
          ? "bg-black/60 backdrop-blur-lg border-b border-white/5 py-4"
          : "bg-transparent py-6"
          }`}
      >
        <div className="max-w-7xl mx-auto px-6 md:px-12 flex justify-between items-center">
          <Link
            to="/"
            className="font-display font-bold text-2xl tracking-tighter cursor-pointer flex items-center gap-2 text-sky-500 hover:text-sky-400 transition-colors"
          >
            <img
              src="/images/ir_logo.png"
              alt="Incessant Rain Logo"
              className="w-30 h-10 object-contain"
            />


          </Link>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center gap-6 lg:gap-8">
            {links.map((link) => {
              const target = getPath(link);
              const isActive =
                (target.startsWith("/#") &&
                  location.hash === target.replace("/", "")) ||
                (!target.startsWith("/#") && location.pathname === target);

              return (
                <a
                  key={link}
                  href={target}
                  className={`text-xs font-bold tracking-widest uppercase transition-colors ${isActive
                    ? "text-sky-400 border-b border-sky-400 pb-1"
                    : "text-white/70 hover:text-white"
                    }`}
                >
                  {link}
                </a>
              );
            })}
          </div>

          {/* Mobile Menu Toggle */}
          <button
            className="md:hidden text-white"
            onClick={() => setMobileMenuOpen(true)}
            aria-label="Open Mobile Menu"
          >
            <Menu className="w-6 h-6" />
          </button>
        </div>
      </motion.nav>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[60] bg-black/95 backdrop-blur-md flex flex-col justify-center items-center"
          >
            <button
              className="absolute top-6 right-6 text-white p-2"
              onClick={() => setMobileMenuOpen(false)}
            >
              <X className="w-8 h-8" />
            </button>
            <div className="flex flex-col items-center gap-8">
              {links.map((link, i) => {
                const target = getPath(link);
                return (
                  <motion.a
                    key={link}
                    href={target}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: i * 0.1 }}
                    onClick={() => setMobileMenuOpen(false)}
                    className="font-display text-4xl font-bold tracking-tight text-white hover:text-sky-400 transition-colors"
                  >
                    {link}
                  </motion.a>
                );
              })}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
