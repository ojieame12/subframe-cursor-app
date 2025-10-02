"use client";

import React, { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";

interface Testimonial {
  quote: string;
  name: string;
  company: string;
  role: string;
  avatar: string;
}

const testimonials: Testimonial[] = [
  {
    quote: "Each phase is handled by specialists who work together seamlessly, ensuring nothing falls through the cracks.",
    name: "Taylor Kim",
    company: "Sand Technologies",
    role: "Product Officer",
    avatar: "https://res.cloudinary.com/subframe/image/upload/v1711417513/shared/kwut7rhuyivweg8tmyzl.jpg"
  },
  {
    quote: "The strategic communications plan developed by the team resulted in a 150% increase in media coverage and stakeholder engagement.",
    name: "Michael Chen",
    company: "Global Ventures",
    role: "CEO",
    avatar: "https://res.cloudinary.com/subframe/image/upload/v1711417514/shared/fvpvgkeg6bt4wckqhkub.jpg"
  },
  {
    quote: "Their crisis management expertise helped us navigate through challenging times while maintaining our brand reputation intact.",
    name: "Sarah Johnson",
    company: "Tech Innovations",
    role: "VP Marketing",
    avatar: "https://res.cloudinary.com/subframe/image/upload/v1711417512/shared/tsapaliokvlzxlbzktmk.jpg"
  },
  {
    quote: "The digital transformation strategy exceeded all expectations, delivering measurable results within the first quarter.",
    name: "David Park",
    company: "Future Systems",
    role: "Director of Operations",
    avatar: "https://res.cloudinary.com/subframe/image/upload/v1711417515/shared/yfnzasph0gixfeyk9yvb.jpg"
  },
  {
    quote: "Working with this team has been transformative for our organization's communication strategy and public presence.",
    name: "Emily Rodriguez",
    company: "Healthcare Plus",
    role: "Chief Communications Officer",
    avatar: "https://res.cloudinary.com/subframe/image/upload/v1711417514/shared/o3uysatvfxd3ururdeyc.jpg"
  }
];

export function TestimonialsCarousel() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const intervalRef = useRef<NodeJS.Timeout | null>(null);

  // Auto-advance carousel
  useEffect(() => {
    if (!isPaused) {
      intervalRef.current = setInterval(() => {
        setCurrentIndex((prev) => (prev + 1) % testimonials.length);
      }, 5000); // Change every 5 seconds
    }

    return () => {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
      }
    };
  }, [isPaused]);

  const handleDotClick = (index: number) => {
    setCurrentIndex(index);
    setIsPaused(true);
    // Resume after 8 seconds
    setTimeout(() => setIsPaused(false), 8000);
  };

  const nextTestimonial = () => {
    setCurrentIndex((prev) => (prev + 1) % testimonials.length);
    setIsPaused(true);
    setTimeout(() => setIsPaused(false), 8000);
  };

  const prevTestimonial = () => {
    setCurrentIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length);
    setIsPaused(true);
    setTimeout(() => setIsPaused(false), 8000);
  };

  return (
    <div className="relative w-full overflow-hidden py-20 mobile:py-12">
      {/* Section Header */}
      <div className="max-w-[1280px] mx-auto px-8 mb-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="flex flex-col items-center gap-4"
        >
          <span className="text-caption font-caption text-subtext-color dark:text-neutral-500 tracking-[0.2em]">
            TESTIMONIALS
          </span>
        </motion.div>
      </div>

      {/* Carousel Container */}
      <div className="relative max-w-[1280px] mx-auto px-8">
        <div className="relative flex items-center">
          {/* Previous Button */}
          <button
            onClick={prevTestimonial}
            className="absolute left-0 z-10 p-4 rounded-2xl bg-white dark:bg-black shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105 group border border-neutral-200 dark:border-neutral-800 hover:border-brand-primary/30"
            aria-label="Previous testimonial"
          >
            <svg
              className="w-6 h-6 text-neutral-600 dark:text-neutral-400 group-hover:text-brand-primary transition-all duration-300 group-hover:translate-x-[-2px]"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.5"
              viewBox="0 0 24 24"
            >
              <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
            </svg>
          </button>

          {/* Testimonials */}
          <div className="flex-1 overflow-hidden">
            <AnimatePresence mode="wait">
              <motion.div
                key={currentIndex}
                initial={{ opacity: 0, x: 100 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -100 }}
                transition={{ duration: 0.5, ease: "easeOut" }}
                className="flex justify-center px-16 mobile:px-4"
              >
                <div className="max-w-[768px] w-full">
                  <div className="flex flex-col items-center gap-8">
                    {/* Quote Icon */}
                    <img
                      className="h-12 w-12 flex-none object-contain opacity-20 dark:opacity-10"
                      src="https://res.cloudinary.com/subframe/image/upload/v1759054965/uploads/13740/kad5bgpfnc07sfij87rq.svg"
                      alt="Quote"
                    />

                    {/* Quote Text */}
                    <motion.span
                      initial={{ y: 20, opacity: 0 }}
                      animate={{ y: 0, opacity: 1 }}
                      transition={{ delay: 0.1 }}
                      className="text-center whitespace-pre-wrap text-italic font-italic text-neutral-700 dark:text-neutral-300 leading-relaxed"
                    >
                      "{testimonials[currentIndex].quote}"
                    </motion.span>

                    {/* Author Info */}
                    <motion.div
                      initial={{ y: 20, opacity: 0 }}
                      animate={{ y: 0, opacity: 1 }}
                      transition={{ delay: 0.2 }}
                      className="flex items-center gap-4"
                    >
                      <img
                        className="h-14 w-14 flex-none rounded-full border-2 border-solid border-neutral-200 dark:border-neutral-800 object-cover"
                        src={testimonials[currentIndex].avatar}
                        alt={testimonials[currentIndex].name}
                      />
                      <div className="flex flex-col items-start gap-1">
                        <span className="whitespace-pre-wrap text-body-bold font-body-bold text-neutral-800 dark:text-neutral-200">
                          {testimonials[currentIndex].name}
                        </span>
                        <div className="flex items-center gap-3">
                          <span className="text-caption font-caption text-brand-primary">
                            {testimonials[currentIndex].company}
                          </span>
                          <span className="text-caption font-caption text-subtext-color dark:text-neutral-500">
                            {testimonials[currentIndex].role}
                          </span>
                        </div>
                      </div>
                    </motion.div>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Next Button */}
          <button
            onClick={nextTestimonial}
            className="absolute right-0 z-10 p-4 rounded-2xl bg-white dark:bg-black shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105 group border border-neutral-200 dark:border-neutral-800 hover:border-brand-primary/30"
            aria-label="Next testimonial"
          >
            <svg
              className="w-6 h-6 text-neutral-600 dark:text-neutral-400 group-hover:text-brand-primary transition-all duration-300 group-hover:translate-x-[2px]"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.5"
              viewBox="0 0 24 24"
            >
              <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
            </svg>
          </button>
        </div>

        {/* Navigation Dots */}
        <div className="flex justify-center gap-2 mt-12">
          {testimonials.map((_, index) => (
            <button
              key={index}
              onClick={() => handleDotClick(index)}
              className="group relative"
              aria-label={`Go to testimonial ${index + 1}`}
            >
              <motion.div
                className="rounded-full transition-all duration-300"
                animate={{
                  width: currentIndex === index ? 32 : 8,
                  height: 8,
                  backgroundColor: currentIndex === index
                    ? "rgb(252, 54, 55)"
                    : "rgb(229, 229, 229)",
                }}
                whileHover={{
                  scale: 1.2,
                  backgroundColor: "rgb(252, 54, 55)",
                }}
              />
            </button>
          ))}
        </div>
      </div>

      {/* Subtle Background Pattern */}
      <div className="absolute inset-0 opacity-[0.03] dark:opacity-[0.02] pointer-events-none">
        <div className="absolute inset-0" style={{
          backgroundImage: `radial-gradient(circle at 2px 2px, currentColor 1px, transparent 1px)`,
          backgroundSize: '32px 32px'
        }} />
      </div>
    </div>
  );
}