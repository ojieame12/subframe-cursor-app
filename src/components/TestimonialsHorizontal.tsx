"use client";

import React, { useState, useRef } from "react";
import { motion, AnimatePresence, useMotionValue, useTransform } from "framer-motion";
import { FeatherChevronLeft, FeatherChevronRight } from "@subframe/core";

interface Testimonial {
  id: string;
  quote: string;
  name: string;
  company: string;
  role: string;
  image: string;
  logo?: string;
}

const testimonials: Testimonial[] = [
  {
    id: "1",
    quote: "Each phase is handled by specialists who work together seamlessly, ensuring nothing falls through the cracks. The strategic approach transformed our entire communication framework.",
    name: "Taylor Kim",
    company: "Sand Technologies",
    role: "Product Officer",
    image: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=400&h=400&fit=crop",
    logo: "https://res.cloudinary.com/subframe/image/upload/v1711417529/shared/ixjzepxndhkdpah53gix.png"
  },
  {
    id: "2",
    quote: "The crisis management expertise helped us navigate through challenging times while maintaining our brand reputation intact. Results exceeded all expectations within the first quarter.",
    name: "Michael Chen",
    company: "Global Ventures",
    role: "CEO",
    image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=400&h=400&fit=crop",
    logo: "https://res.cloudinary.com/subframe/image/upload/v1759011947/uploads/13740/x5hvneysicflhya6blad.png"
  },
  {
    id: "3",
    quote: "Their strategic communications plan resulted in a 150% increase in media coverage and stakeholder engagement. The frameworks they provide create lasting value for our organization.",
    name: "Sarah Johnson",
    company: "Tech Innovations",
    role: "VP Marketing",
    image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=400&h=400&fit=crop",
    logo: "https://res.cloudinary.com/subframe/image/upload/v1759011948/uploads/13740/plkbasdrluwzrzp9euq1.png"
  },
  {
    id: "4",
    quote: "Working with this team has been transformative for our organization's communication strategy and public presence. The insights help managers support their teams effectively.",
    name: "Emily Rodriguez",
    company: "Healthcare Plus",
    role: "Chief Communications Officer",
    image: "https://images.unsplash.com/photo-1580489944761-15a19d654956?w=400&h=400&fit=crop",
    logo: "https://res.cloudinary.com/subframe/image/upload/v1759011948/uploads/13740/bbbt8swgabc2l8qsgflf.png"
  },
  {
    id: "5",
    quote: "The digital transformation strategy exceeded all expectations, delivering measurable results across all channels. We've seen unprecedented growth in engagement metrics.",
    name: "David Park",
    company: "Future Systems",
    role: "Director of Operations",
    image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=400&fit=crop",
    logo: "https://res.cloudinary.com/subframe/image/upload/v1759010654/uploads/13740/bc9myidfb7dg59zaqita.svg"
  }
];

export function TestimonialsHorizontal() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isDragging, setIsDragging] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const goToNext = () => {
    setCurrentIndex((prev) => (prev + 1) % testimonials.length);
  };

  const goToPrev = () => {
    setCurrentIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  };

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    mouseX.set((e.clientX - rect.left - rect.width / 2) / rect.width);
    mouseY.set((e.clientY - rect.top - rect.height / 2) / rect.height);
  };

  const handleMouseLeave = () => {
    mouseX.set(0);
    mouseY.set(0);
  };

  return (
    <div className="testimonials-section flex w-full flex-col items-center pb-16 mobile:pb-12 relative z-20">
      <div className="flex w-full flex-col items-center gap-4 px-4 mobile:px-3 pt-4 pb-2.5">
        <div className="flex w-full max-w-[1024px] grow shrink-0 basis-0 flex-col items-start justify-center gap-4">
        {/* Header with Navigation */}
        <div className="flex w-full items-center gap-2 mb-4 mobile:flex-col mobile:gap-3">
          <div className="flex flex-col items-start justify-center gap-4 pr-4 mobile:pr-0 mobile:items-center">
            <span className="text-caption font-caption text-subtext-color dark:text-neutral-500 tracking-[0.2em] mobile:text-[11px]">
              TESTIMONIALS &amp; REFERRALS
            </span>
          </div>
          <div className="flex h-px grow shrink-0 basis-0 items-center gap-2 bg-neutral-200 dark:bg-neutral-800 mobile:w-full" />
          <div className="flex gap-2 mobile:hidden">
            <button
              onClick={goToPrev}
              className="flex h-12 w-12 flex-none items-center justify-center gap-2 border border-solid transition-all duration-300 border-neutral-300 dark:border-neutral-700 hover:border-brand-primary hover:bg-neutral-50 dark:hover:bg-neutral-900"
            >
              <FeatherChevronLeft className="text-body font-body text-neutral-700 dark:text-neutral-300" />
            </button>
            <button
              onClick={goToNext}
              className="flex h-12 w-12 flex-none items-center justify-center gap-2 border border-solid transition-all duration-300 border-neutral-300 dark:border-neutral-700 hover:border-brand-primary hover:bg-neutral-50 dark:hover:bg-neutral-900"
            >
              <FeatherChevronRight className="text-body font-body text-neutral-700 dark:text-neutral-300" />
            </button>
          </div>
        </div>

        {/* Cards Display with 3D Perspective */}
        <div
          ref={containerRef}
          className="relative w-full overflow-visible mobile:overflow-hidden"
          onMouseMove={handleMouseMove}
          onMouseLeave={handleMouseLeave}
          style={{
            perspective: '1800px',
            transformStyle: 'preserve-3d'
          }}
        >
          {/* Cards Container - Horizontal Layout with Depth */}
          <div className="relative flex items-center py-8 mobile:py-4" style={{ minHeight: '400px', transformStyle: 'preserve-3d' }}>
            <motion.div
              className="flex gap-4 mobile:gap-2"
              animate={{
                x: typeof window !== 'undefined' && window.innerWidth < 768
                  ? -currentIndex * (window.innerWidth - 24) // Full width minus padding on mobile
                  : -currentIndex * (1024 + 16), // Desktop calculation
              }}
              transition={{
                type: "spring",
                stiffness: 300,
                damping: 35,
                mass: 1
              }}
              drag="x"
              dragConstraints={{
                left: typeof window !== 'undefined' && window.innerWidth < 768
                  ? -((testimonials.length - 1) * (window.innerWidth - 24))
                  : -((testimonials.length - 1) * 1040),
                right: 0
              }}
              dragElastic={0.2}
              onDragStart={() => setIsDragging(true)}
              onDragEnd={(_, info) => {
                setIsDragging(false);
                const swipeThreshold = 100;
                if (info.offset.x > swipeThreshold) {
                  goToPrev();
                } else if (info.offset.x < -swipeThreshold) {
                  goToNext();
                }
              }}
            >
              {testimonials.map((testimonial, index) => {
                const isActive = index === currentIndex;
                const offset = index - currentIndex;

                const rotateY = useTransform(mouseX, [-0.5, 0.5], [5, -5]);
                const rotateX = useTransform(mouseY, [-0.5, 0.5], [-5, 5]);

                return (
                  <motion.div
                    key={testimonial.id}
                    animate={{
                      scale: isActive ? 1 : (typeof window !== 'undefined' && window.innerWidth < 768 ? 0.9 : 0.85),
                      opacity: isActive ? 1 : (typeof window !== 'undefined' && window.innerWidth < 768 ? 0.5 : 0.3),
                      rotateY: typeof window !== 'undefined' && window.innerWidth < 768 ? 0 : offset * 15,
                      z: typeof window !== 'undefined' && window.innerWidth < 768 ? 0 : (isActive ? 0 : -200),
                      filter: isActive ? 'blur(0px)' : (typeof window !== 'undefined' && window.innerWidth < 768 ? 'blur(0px)' : 'blur(2px)')
                    }}
                    whileHover={{
                      scale: isActive ? 1.02 : 0.87,
                      transition: { duration: 0.3 }
                    }}
                    transition={{
                      type: "spring",
                      stiffness: 300,
                      damping: 30
                    }}
                    style={{
                      rotateY: isActive ? rotateY : offset * 15,
                      rotateX: isActive ? rotateX : 0,
                      transformStyle: 'preserve-3d',
                      boxShadow: isActive
                        ? '0 30px 70px -20px rgba(0, 0, 0, 0.04), 0 15px 45px -15px rgba(0, 0, 0, 0.02)'
                        : '0 15px 30px -10px rgba(0, 0, 0, 0.02), 0 5px 15px -5px rgba(0, 0, 0, 0.01)'
                    }}
                    className="group flex w-[1024px] mobile:w-[calc(100vw-24px)] flex-none flex-col items-start gap-8 mobile:gap-6 rounded-lg bg-white dark:bg-neutral-950 px-12 mobile:px-6 py-12 mobile:py-8 cursor-pointer dark:[box-shadow:none]"
                  >
              {/* Quote Icon Border with Staggered Animation */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: isActive ? 0.2 : 0, duration: 0.5 }}
                className="flex w-full flex-col items-start gap-6 border-t border-solid border-brand-primary transition-all duration-500"
              >
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: isActive ? 1 : 0.8 }}
                  transition={{ delay: isActive ? 0.3 : 0, type: "spring", stiffness: 400 }}
                  className="flex flex-col items-start gap-6 border-x border-b border-solid border-brand-primary px-3 py-3 transition-all duration-500"
                >
                  <img
                    className="h-6 w-6 flex-none object-contain"
                    src="https://res.cloudinary.com/subframe/image/upload/v1759054965/uploads/13740/kad5bgpfnc07sfij87rq.svg"
                    alt="Quote"
                  />
                </motion.div>
              </motion.div>

              {/* Content Area with Staggered Animations */}
              <div className="flex w-full items-start gap-12 mobile:flex-col mobile:gap-6">
                <div className="flex grow shrink-0 basis-0 flex-col items-start gap-10 self-stretch">
                  {/* Quote Text */}
                  <motion.span
                    initial={{ opacity: 0, x: -30 }}
                    animate={{ opacity: isActive ? 1 : 0.5, x: 0 }}
                    transition={{ delay: isActive ? 0.4 : 0, duration: 0.6 }}
                    className="w-full whitespace-pre-wrap text-[32px] mobile:text-[20px] leading-[1.4] mobile:leading-[1.5] text-neutral-700 dark:text-neutral-300 transition-colors duration-500"
                    style={{ fontFamily: 'SpectralJF', fontStyle: 'italic' }}
                  >
                    {testimonial.quote}
                  </motion.span>

                  {/* Author Info */}
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: isActive ? 1 : 0.5, y: 0 }}
                    transition={{ delay: isActive ? 0.5 : 0, duration: 0.5 }}
                    className="flex items-center gap-4"
                  >
                    <motion.img
                      whileHover={{ scale: 1.1 }}
                      transition={{ type: "spring", stiffness: 300 }}
                      className="h-12 w-12 flex-none rounded-full object-cover border-2 border-neutral-300 dark:border-neutral-800"
                      src={testimonial.image}
                      alt={testimonial.name}
                    />
                    <div className="flex flex-col items-start gap-1">
                      <span className="whitespace-pre-wrap text-body-bold font-body-bold text-neutral-900 dark:text-white">
                        {testimonial.name}
                      </span>
                      <div className="flex items-start gap-4">
                        <span className="text-caption font-caption text-brand-primary">
                          {testimonial.company}
                        </span>
                        <span className="text-caption font-caption text-neutral-600 dark:text-neutral-400">
                          {testimonial.role}
                        </span>
                      </div>
                    </div>
                  </motion.div>
                </div>

                {/* Company Logo with Hover Effect */}
                {testimonial.logo && (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: isActive ? 1 : 0.3, scale: isActive ? 1 : 0.9 }}
                    transition={{ delay: isActive ? 0.6 : 0, duration: 0.5 }}
                    whileHover={{ scale: 1.05, transition: { duration: 0.2 } }}
                    className="flex w-48 flex-none items-center justify-center self-stretch border border-solid border-neutral-300 dark:border-neutral-700 px-6 py-4 transition-all duration-500 bg-white dark:bg-transparent"
                  >
                    <img
                      className="h-16 w-auto object-contain mobile:h-12 opacity-70 dark:opacity-50 dark:invert"
                      src={testimonial.logo}
                      alt={`${testimonial.company} logo`}
                    />
                  </motion.div>
                )}
              </div>
                  </motion.div>
                );
              })}
            </motion.div>
          </div>
        </div>

        {/* Mobile Swipe Buttons */}
        <div className="hidden mobile:flex justify-between items-center mt-6 w-full">
          <button
            onClick={goToPrev}
            className="p-3 rounded-full bg-white dark:bg-neutral-900 shadow-md"
            aria-label="Previous testimonial"
          >
            <FeatherChevronLeft className="w-5 h-5 text-neutral-700 dark:text-neutral-300" />
          </button>

          {/* Mobile Dots */}
          <div className="flex gap-2">
            {testimonials.map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentIndex(index)}
                aria-label={`Go to testimonial ${index + 1}`}
                className={`transition-all duration-300 rounded-full ${
                  currentIndex === index
                    ? 'w-8 h-2 bg-brand-primary'
                    : 'w-2 h-2 bg-neutral-300 dark:bg-neutral-700'
                }`}
              />
            ))}
          </div>

          <button
            onClick={goToNext}
            className="p-3 rounded-full bg-white dark:bg-neutral-900 shadow-md"
            aria-label="Next testimonial"
          >
            <FeatherChevronRight className="w-5 h-5 text-neutral-700 dark:text-neutral-300" />
          </button>
        </div>

        {/* Desktop Animated Dots Indicator with Progress */}
        <div className="mobile:hidden flex justify-center gap-2 mt-4 w-full">
          {testimonials.map((_, index) => (
            <motion.button
              key={index}
              onClick={() => setCurrentIndex(index)}
              className="group relative"
              aria-label={`Go to testimonial ${index + 1}`}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.05 + 0.5 }}
            >
              <motion.div
                className="rounded-full transition-all duration-300 relative overflow-hidden"
                animate={{
                  width: currentIndex === index ? 32 : 8,
                  height: 8,
                  backgroundColor: currentIndex === index
                    ? "rgb(252, 54, 55)"
                    : "rgb(229, 229, 229)",
                }}
                whileHover={{
                  scale: 1.3,
                  backgroundColor: "rgb(252, 54, 55)",
                }}
              >
                {currentIndex === index && (
                  <motion.div
                    className="absolute inset-0 bg-gradient-to-r from-transparent via-white to-transparent opacity-30"
                    animate={{
                      x: [-32, 32]
                    }}
                    transition={{
                      repeat: Infinity,
                      duration: 2,
                      ease: "linear"
                    }}
                  />
                )}
              </motion.div>
            </motion.button>
          ))}
        </div>
        </div>
      </div>
    </div>
  );
}