import { useRef, useState, useEffect } from 'react';
import { ArrowUpRight, ArrowLeft, ArrowRight, Compass } from 'lucide-react';

interface Project {
  id: string;
  title: string;
  category: string;
  image: string;
  aspect: string;
  yOffset: number;
}

const projects: Project[] = [
  {
    id: 'game-cinematic',
    title: '',
    category: 'Game Cinematic',
    image: '/images/mayor-of-kingstown.png',
    aspect: 'aspect-[3/4]',
    yOffset: 0
  },
  {
    id: 'feature-film',
    title: '',
    category: 'VFX / Feature',
    image: '/images/percy-jackson.png',
    aspect: 'aspect-square',
    yOffset: 80
  },
  {
    id: 'commercial',
    title: '',
    category: 'Commercial / 3D',
    image: '/images/peacock.png',
    aspect: 'aspect-[4/3]',
    yOffset: -40
  },
  {
    id: 'series',
    title: '',
    category: 'Animation Series',
    image: '/images/pulse.png',
    aspect: 'aspect-[3/4]',
    yOffset: 120
  },
  {
    id: 'game-cinematic',
    title: '',
    category: 'Game Cinematic',
    image: '/images/gangs.png',
    aspect: 'aspect-[3/4]',
    yOffset: 0
  },
  {
    id: 'feature-film',
    title: '',
    category: 'VFX / Feature',
    image: '/images/morning.png',
    aspect: 'aspect-square',
    yOffset: 80
  },
  {
    id: 'commercial',
    title: '',
    category: 'Commercial / 3D',
    image: '/images/the-copen.png',
    aspect: 'aspect-[4/3]',
    yOffset: -40
  },
  {
    id: 'series',
    title: '',
    category: 'Animation Series',
    image: '/images/wednesday.png',
    aspect: 'aspect-[3/4]',
    yOffset: 120
  }
];

export function ProjectsGrid() {
  const [spinDirection, setSpinDirection] = useState<'normal' | 'reverse'>('normal');
  const [isDragging, setIsDragging] = useState(false);
  const [isHovered, setIsHovered] = useState(false);
  const [rotationOffset, setRotationOffset] = useState(0);
  const startX = useRef(0);
  const startRotation = useRef(0);

  const handleMouseDown = (e: React.MouseEvent) => {
    setIsDragging(true);
    startX.current = e.clientX;
    startRotation.current = rotationOffset;
  };

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (!isDragging) return;
      const deltaX = e.clientX - startX.current;
      setRotationOffset(startRotation.current + deltaX * 0.25);
    };

    const handleMouseUp = () => {
      setIsDragging(false);
    };

    if (isDragging) {
      window.addEventListener('mousemove', handleMouseMove);
      window.addEventListener('mouseup', handleMouseUp);
    }

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mouseup', handleMouseUp);
    };
  }, [isDragging]);

  const stepRotation = (direction: 'left' | 'right') => {
    const degreesPerStep = 360 / projects.length;
    setRotationOffset(prev => prev + (direction === 'left' ? degreesPerStep : -degreesPerStep));
  };

  const isPaused = isDragging || isHovered;

  return (
    <section className="projects-carousel-section" id="projects">
      {/* Header */}
      <div className="projects-header">
        <h2>Selected <span>Works</span></h2>
        <p>We partner with visionaries to craft unforgettable visual experiences across film, games, and advertising.</p>
      </div>

      <div className="relative w-full max-w-4xl flex items-center justify-center">

        {/* Left Arrow Button */}
        {/* <button
          onClick={() => {
            setSpinDirection('reverse');
            stepRotation('left');
          }}
          className={`absolute left-4 md:-left-12 z-50 p-4 rounded-full border backdrop-blur-md transition-all duration-300 ${spinDirection === 'reverse'
            ? 'border-sky-400 bg-sky-500/10 text-sky-400 shadow-[0_0_15px_rgba(56,189,248,0.3)]'
            : 'border-white/10 bg-white/[0.05] text-white/60 hover:text-white hover:border-white/20'
            }`}
          aria-label="Previous Project"
        >
          <ArrowLeft className="w-6 h-6" />
        </button> */}

        {/* Right Arrow Button */}
        {/* <button
          onClick={() => {
            setSpinDirection('normal');
            stepRotation('right');
          }}
          className={`absolute right-4 md:-right-12 z-50 p-4 rounded-full border backdrop-blur-md transition-all duration-300 ${spinDirection === 'normal'
            ? 'border-sky-400 bg-sky-500/10 text-sky-400 shadow-[0_0_15px_rgba(56,189,248,0.3)]'
            : 'border-white/10 bg-white/[0.05] text-white/60 hover:text-white hover:border-white/20'
            }`}
          aria-label="Next Project"
        >
          <ArrowRight className="w-6 h-6" />
        </button> */}

        {/* Main 3D Carousel Track */}
        <div
          className="carousel cursor-grab active:cursor-grabbing select-none"
          onMouseDown={handleMouseDown}
          onMouseEnter={() => setIsHovered(true)}
          onMouseLeave={() => setIsHovered(false)}
        >
          <div
            className="carousel-rotation-direction"
            style={{
              transform: `rotateY(${rotationOffset}deg)`,
              transition: isDragging ? 'none' : 'transform 0.6s cubic-bezier(0.22, 1, 0.36, 1)'
            }}
          >
            <ul
              className="carousel-item-wrapper"
              style={{
                "--_num-elements": projects.length,
                animationPlayState: isPaused ? 'paused' : 'running',
                animationDirection: spinDirection
              } as React.CSSProperties}
            >
              {projects.map((project, index) => (
                <li
                  key={project.id}
                  className="carousel-item"
                  style={
                    {
                      "--_index": index + 1,
                      "--_image-url": `url(${project.image})`,
                    } as React.CSSProperties
                  }
                >
                  <a href="#" draggable="false">
                    <div className="poster-overlay">
                      <h3>{project.title}</h3>
                    </div>
                  </a>
                </li>
              ))}

              <li className="carousel-ground"></li>
            </ul>
          </div>
        </div>
      </div>

      {/* Premium Explore Button (Replaced the static cards grid) */}
      <div className="relative z-30 mt-24 mb-12">
        <button className="group relative px-8 py-4 flex items-center gap-3 rounded-full bg-white/[0.03] border border-white/10 text-white font-medium tracking-wide backdrop-blur-md transition-all duration-300 hover:border-sky-400/50 hover:bg-sky-500/5 hover:text-sky-400 hover:shadow-[0_0_30px_rgba(56,189,248,0.15)] overflow-hidden">
          {/* Subtle button glare effect */}
          <span className="absolute inset-0 w-full h-full bg-gradient-to-r from-transparent via-white/5 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000 ease-out" />

          <Compass className="w-5 h-5 transition-transform duration-500 group-hover:rotate-45" />
          <span>Explore Full Portfolio</span>
          <ArrowUpRight className="w-4 h-4 text-white/40 transition-all duration-300 group-hover:text-sky-400 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
        </button>
      </div>
    </section>
  );
}