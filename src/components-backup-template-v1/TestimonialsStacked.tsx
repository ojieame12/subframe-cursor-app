"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

interface Testimonial {
  id: string;
  role: string;
  name: string;
  title: string;
  company: string;
  companyInitial: string;
  image: string;
  quote: string;
  gradient: string;
}

const testimonials: Testimonial[] = [
  {
    id: "executives",
    role: "Executives",
    name: "Sarah Mitchell",
    title: "CEO",
    company: "TechVentures",
    companyInitial: "T",
    image: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=400&h=400&fit=crop",
    quote: "The strategic communications framework transformed our investor relations and board presentations. We've seen a 200% increase in stakeholder confidence and engagement metrics across all channels.",
    gradient: "from-pink-500/20 to-purple-500/20"
  },
  {
    id: "hr-leaders",
    role: "HR Leaders",
    name: "Priya Patel",
    title: "Chief People Officer",
    company: "GlobalTech",
    companyInitial: "G",
    image: "https://images.unsplash.com/photo-1580489944761-15a19d654956?w=400&h=400&fit=crop",
    quote: "This has been central to our performance and career development initiatives — whether for quarterly reviews or growth conversations, the insights help managers support their teams and empower employees to focus on what matters most.",
    gradient: "from-teal-500/20 to-green-500/20"
  },
  {
    id: "managers",
    role: "Managers",
    name: "Emily Chen",
    title: "Engineering Manager",
    company: "InnovateCo",
    companyInitial: "I",
    image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=400&h=400&fit=crop",
    quote: "The crisis management protocols and communication strategies have been invaluable. During critical moments, having a clear framework helped us maintain team morale and deliver results under pressure.",
    gradient: "from-blue-500/20 to-indigo-500/20"
  },
  {
    id: "employees",
    role: "Team Members",
    name: "David Kim",
    title: "Senior Developer",
    company: "StartupHub",
    companyInitial: "S",
    image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=400&fit=crop",
    quote: "The clarity in communication and well-structured processes have made my work more meaningful. I can focus on delivering quality results knowing that our leadership has a solid strategic foundation.",
    gradient: "from-purple-500/20 to-pink-500/20"
  },
  {
    id: "partners",
    role: "Partners",
    name: "Michael Chen",
    title: "Managing Partner",
    company: "Venture Capital Partners",
    companyInitial: "V",
    image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=400&h=400&fit=crop",
    quote: "Their strategic approach to stakeholder communications has been instrumental in our portfolio companies' success. The frameworks they provide create lasting value.",
    gradient: "from-orange-500/20 to-red-500/20"
  }
];

export function TestimonialsStacked() {
  const [currentIndex, setCurrentIndex] = useState(0);

  const nextTestimonial = () => {
    setCurrentIndex((prev) => (prev + 1) % testimonials.length);
  };

  const prevTestimonial = () => {
    setCurrentIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  };

  return (
    <div className="relative w-full py-20 mobile:py-12 overflow-hidden">
      <div className="max-w-[1280px] mx-auto px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-[48px] leading-tight font-heading text-neutral-900 dark:text-white mobile:text-[32px]">
            Built to power your entire workplace
          </h2>
        </motion.div>

        {/* Cards Container */}
        <div className="relative h-[500px] mobile:h-[600px] mb-20">
          <div className="absolute inset-0 flex items-center justify-center">
            <AnimatePresence mode="popLayout">
              {testimonials.map((testimonial, index) => {
                // Calculate position relative to current index
                const position = index - currentIndex;
                const isActive = position === 0;
                const isPrev = position === -1 || (currentIndex === 0 && index === testimonials.length - 1);
                const isNext = position === 1 || (currentIndex === testimonials.length - 1 && index === 0);
                const isVisible = Math.abs(position) <= 2 ||
                  (currentIndex === 0 && index >= testimonials.length - 2) ||
                  (currentIndex === testimonials.length - 1 && index <= 1);

                if (!isVisible && !isPrev && !isNext) return null;

                return (
                  <motion.div
                    key={testimonial.id}
                    initial={{
                      x: position * 320,
                      scale: isActive ? 1 : 0.85,
                      opacity: 0
                    }}
                    animate={{
                      x: position * 320,
                      scale: isActive ? 1 : 0.85,
                      opacity: isActive ? 1 : 0.6,
                      zIndex: isActive ? 10 : 5 - Math.abs(position)
                    }}
                    exit={{
                      opacity: 0,
                      scale: 0.8
                    }}
                    transition={{
                      type: "spring",
                      stiffness: 300,
                      damping: 30
                    }}
                    className="absolute"
                  >
                    <div className={`w-[280px] rounded-3xl ${
                      isActive
                        ? 'bg-white dark:bg-neutral-900 shadow-2xl'
                        : 'bg-white/80 dark:bg-neutral-900/80 shadow-lg'
                    } overflow-hidden transition-all duration-300`}>
                      {/* Card Background Gradient */}
                      <div className={`absolute inset-0 bg-gradient-to-br ${testimonial.gradient}`} />

                      {/* Card Content */}
                      <div className="relative p-6">
                        {/* Profile Image */}
                        <div className="mb-4">
                          <img
                            src={testimonial.image}
                            alt={testimonial.name}
                            className="w-full h-[280px] object-cover rounded-2xl"
                          />

                          {/* Company Badge */}
                          <div className="absolute bottom-6 left-8 bg-white dark:bg-black rounded-xl px-4 py-2 shadow-lg backdrop-blur-sm bg-opacity-90">
                            <span className="text-[24px] font-bold text-neutral-800 dark:text-white">
                              {testimonial.companyInitial}
                            </span>
                          </div>
                        </div>

                        {/* Role Label */}
                        <p className="text-caption font-caption text-neutral-500 dark:text-neutral-400 uppercase tracking-wide mb-2">
                          {testimonial.role}
                        </p>

                        {/* Name and Title */}
                        <h3 className="text-[18px] font-semibold text-neutral-900 dark:text-white mb-1">
                          {testimonial.name}
                        </h3>
                        <p className="text-body text-neutral-600 dark:text-neutral-400 mb-4">
                          {testimonial.title} • {testimonial.company}
                        </p>

                        {/* Quote Preview (only show for active card) */}
                        {isActive && (
                          <motion.p
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.2 }}
                            className="text-[14px] text-neutral-700 dark:text-neutral-300 line-clamp-3"
                          >
                            "{testimonial.quote}"
                          </motion.p>
                        )}
                      </div>
                    </div>
                  </motion.div>
                );
              })}
            </AnimatePresence>
          </div>
        </div>

        {/* Featured Quote Section (for active testimonial) */}
        <AnimatePresence mode="wait">
          <motion.div
            key={currentIndex}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.4 }}
            className="max-w-3xl mx-auto text-center mb-12"
          >
            <p className="text-italic font-italic text-neutral-700 dark:text-neutral-300 leading-relaxed">
              "{testimonials[currentIndex].quote}"
            </p>
          </motion.div>
        </AnimatePresence>

        {/* Bottom Text */}
        <p className="text-center text-body text-neutral-600 dark:text-neutral-400 max-w-2xl mx-auto mb-12">
          Empower your team to work faster, exceed expectations, and achieve business results.
        </p>
      </div>

      {/* Fixed Navigation Arrows at Bottom */}
      <div className="fixed bottom-8 left-1/2 transform -translate-x-1/2 z-50 flex items-center gap-4">
        {/* Previous Button */}
        <button
          onClick={prevTestimonial}
          className="p-4 rounded-2xl bg-white dark:bg-black shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105 group border border-neutral-200 dark:border-neutral-800 hover:border-brand-primary/30"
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

        {/* Dots Indicator */}
        <div className="flex items-center gap-2 px-4">
          {testimonials.map((_, index) => (
            <button
              key={index}
              onClick={() => setCurrentIndex(index)}
              className="group"
              aria-label={`Go to testimonial ${index + 1}`}
            >
              <motion.div
                className="rounded-full transition-all duration-300"
                animate={{
                  width: currentIndex === index ? 24 : 8,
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

        {/* Next Button */}
        <button
          onClick={nextTestimonial}
          className="p-4 rounded-2xl bg-white dark:bg-black shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105 group border border-neutral-200 dark:border-neutral-800 hover:border-brand-primary/30"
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
    </div>
  );
}