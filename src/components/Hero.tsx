import { useRef, useState, useEffect } from 'react';
import { Canvas } from '@react-three/fiber';
import { motion, useScroll, useTransform, useSpring } from 'motion/react';
import { Scene } from './3d/Scene';

export function Hero() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end start'],
  });

  const smoothY = useSpring(scrollYProgress, { stiffness: 100, damping: 30 });

  const y = useTransform(smoothY, [0, 1], ['0%', '60%']);
  const opacity = useTransform(smoothY, [0, 0.8], [1, 0]);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      // Normalize mouse coordinates to -1 to 1 range relative to window
      const x = (e.clientX / window.innerWidth) * 2 - 1;
      const y = -(e.clientY / window.innerHeight) * 2 + 1;
      setMousePosition({ x, y });
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  return (
    <div ref={containerRef} className="relative h-screen min-h-[800px] flex items-center justify-center overflow-hidden bg-gradient-to-b from-black via-neutral-950 to-black">
      {/* 3D Canvas Background */}
      <div className="absolute inset-0 z-0">
        <Canvas camera={{ position: [0, 0, 8], fov: 50 }} dpr={[1, 2]}>
          <Scene />
        </Canvas>
      </div>

      {/* Hero Content */}
      <motion.div
        style={{ y, opacity }}
        className="relative z-10 flex flex-col items-center justify-center text-center px-6 pointer-events-none"
      >
        {/* <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
          className="inline-block mb-6 px-5 py-2 rounded-full border border-white/10 bg-white/5 backdrop-blur-md shadow-2xl"
        >
          <span className="text-xs font-semibold tracking-[0.2em] uppercase text-white/80">
            Welcome to Incessant Rain
          </span>
        </motion.div> */}

        <motion.h1
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.4, ease: [0.16, 1, 0.3, 1] }}
          className="font-display text-5xl md:text-7xl lg:text-[4rem] font-bold tracking-tighter max-w-6xl leading-[0.95]"
        >
          {/* We Breathe Life Into <br className="hidden md:block" /> */}
          {/* <span className="text-transparent bg-clip-text bg-gradient-to-br from-sky-300 via-sky-500 to-cyan-500 italic pr-4">Imagination</span> */}
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="mt-8 text-lg md:text-2xl text-white/60 max-w-2xl font-light"
        >
          {/* Specializing in 3D character animation, visual effects for feature films, television, game cinematics, and immersive storytelling. */}
        </motion.p>

        <motion.div
          initial={{ opacity: 0, scale: 0.9, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="mt-94 flex flex-col sm:flex-row gap-6 pointer-events-auto"
        >
          <a
            href="#featured"
            className="px-10 py-5 rounded-full bg-white text-black font-semibold hover:bg-neutral-200 hover:scale-105 transition-all duration-300 text-sm tracking-wide uppercase"
          >
            Explore Our Work
          </a>
          <a
            href="#contact-us"
            className="px-10 py-5 rounded-full border-2 border-white/20 hover:border-white/50 hover:bg-white/10 transition-all duration-300 text-white font-medium backdrop-blur-sm text-sm tracking-wide uppercase"
          >
            Get in Touch
          </a>
        </motion.div>
      </motion.div>

      {/* Scroll Indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2, duration: 1 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-3"
      >
        <span className="text-[10px] uppercase tracking-[0.3em] text-white/40 font-semibold">Scroll</span>
        <motion.div
          animate={{ height: ["0rem", "3rem", "0rem"], top: ["0%", "50%", "100%"] }}
          transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
          className="w-[1px] h-12 bg-white/40 originate-top"
        />
      </motion.div>
    </div>
  );
}
