import React, { useEffect, useState, useRef } from 'react';
import { motion, useAnimation, useInView } from 'framer-motion';
import { useSiteContent } from '@/context/SiteContentContext';

interface Logo {
  company: string;
  light?: string;
  dark?: string;
  mono?: string;
  url?: string;
}

export function LogoCarousel() {
  const { content } = useSiteContent();
  const [isPaused, setIsPaused] = useState(false);
  const controls = useAnimation();
  const containerRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(containerRef, { once: false, amount: 0.3 });

  // Default logos if none provided
  const defaultLogos: Logo[] = [
    { company: "Company 1", light: "https://res.cloudinary.com/subframe/image/upload/v1759011947/uploads/13740/x5hvneysicflhya6blad.png" },
    { company: "Company 2", light: "https://res.cloudinary.com/subframe/image/upload/v1759011948/uploads/13740/plkbasdrluwzrzp9euq1.png" },
    { company: "Company 3", light: "https://res.cloudinary.com/subframe/image/upload/v1759011948/uploads/13740/bbbt8swgabc2l8qsgflf.png" },
    { company: "Company 4", light: "https://res.cloudinary.com/subframe/image/upload/v1759010654/uploads/13740/bc9myidfb7dg59zaqita.svg" },
    { company: "Company 5", light: "https://res.cloudinary.com/subframe/image/upload/v1759011947/uploads/13740/sgntvaf7mge6t1f0xuwq.png" },
    { company: "Company 6", light: "https://res.cloudinary.com/subframe/image/upload/v1759011948/uploads/13740/yhveqxmv72set0r2o0yb.png" },
  ];

  const logos = content?.logos?.length ? content.logos : defaultLogos;

  // Duplicate logos for infinite scroll effect
  const duplicatedLogos = [...logos, ...logos, ...logos];

  // Auto-scroll animation
  useEffect(() => {
    if (isInView && !isPaused && logos.length > 4) {
      controls.start({
        x: [-1200, 0],
        transition: {
          x: {
            repeat: Infinity,
            repeatType: "loop",
            duration: 30,
            ease: "linear",
          },
        },
      });
    } else {
      controls.stop();
    }
  }, [isInView, isPaused, controls, logos.length]);

  // Container variants for stagger effect on initial load
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.2
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20, scale: 0.95 },
    visible: {
      opacity: 1,
      y: 0,
      scale: 1,
      transition: {
        duration: 0.5,
        ease: "easeOut" as const
      }
    }
  };

  // Responsive grid for small screens, carousel for larger screens
  const isCarousel = logos.length > 4;

  if (!isCarousel) {
    // Static grid for few logos
    return (
      <motion.div
        ref={containerRef}
        initial="hidden"
        animate="visible"
        variants={containerVariants}
        className="flex h-44 w-full flex-none items-center justify-center gap-4 px-4 pt-8 pb-2.5 z-10"
      >
        <div className="flex max-w-[1280px] grow shrink-0 basis-0 items-center justify-center gap-4 self-stretch mobile:flex-wrap">
          {logos.map((logo, index) => {
            const logoSrc = logo.light || logo.dark || logo.mono || '';
            return (
              <motion.div
                key={`${logo.company}-${index}`}
                variants={itemVariants}
                className="group flex grow shrink-0 basis-0 items-center justify-center gap-2 self-stretch rounded-lg bg-white/90 dark:bg-black/80 backdrop-blur-sm px-4 py-6 shadow-sm dark:shadow-[0_4px_16px_rgba(0,0,0,0.4)] hover:shadow-md dark:hover:shadow-[0_6px_20px_rgba(0,0,0,0.6)] transition-all duration-300 mobile:h-auto mobile:w-44 mobile:flex-none"
                whileHover={{
                  scale: 1.02,
                  boxShadow: "0 10px 30px rgba(0,0,0,0.1)"
                }}
              >
                <img
                  className="h-10 w-auto object-contain filter grayscale dark:invert dark:brightness-90 opacity-60 group-hover:grayscale-0 group-hover:opacity-100 transition-all duration-300"
                  src={logoSrc}
                  alt={logo.company}
                  loading="lazy"
                />
              </motion.div>
            );
          })}
        </div>
      </motion.div>
    );
  }

  // Infinite scroll carousel for many logos
  return (
    <div
      ref={containerRef}
      className="relative w-full overflow-hidden py-8"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
    >
      {/* Gradient masks for smooth edges - removed to prevent background color strips */}

      {/* Carousel container */}
      <div className="flex h-32 items-center justify-center">
        <motion.div
          animate={controls}
          className="flex gap-6"
          style={{ width: 'max-content' }}
        >
          {duplicatedLogos.map((logo, index) => {
            const logoSrc = logo.light || logo.dark || logo.mono || '';
            return (
              <motion.div
                key={`${logo.company}-${index}`}
                className="group flex-none"
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{
                  delay: index * 0.05,
                  duration: 0.5
                }}
              >
                <div className="flex h-24 w-48 items-center justify-center rounded-lg bg-white/90 dark:bg-black/80 backdrop-blur-sm px-6 py-4 shadow-sm dark:shadow-[0_4px_16px_rgba(0,0,0,0.4)] hover:shadow-lg dark:hover:shadow-[0_6px_20px_rgba(0,0,0,0.6)] transition-all duration-300">
                  <img
                    className="h-12 w-auto object-contain filter grayscale dark:invert dark:brightness-90 opacity-60 group-hover:grayscale-0 group-hover:opacity-100 transition-all duration-300"
                    src={logoSrc}
                    alt={logo.company}
                    loading="lazy"
                  />
                </div>
              </motion.div>
            );
          })}
        </motion.div>
      </div>

      {/* Pause indicator */}
      {isPaused && logos.length > 4 && (
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 10 }}
          className="absolute bottom-2 left-1/2 transform -translate-x-1/2 bg-black/70 text-white text-xs px-3 py-1 rounded-full"
        >
          Paused
        </motion.div>
      )}
    </div>
  );
}