"use client";
import { motion, AnimatePresence } from "framer-motion";
import React, { useState, useEffect, useRef } from "react";

interface TimelineEntry {
  year: string;
  role: string;
  company: string;
  description: string;
  achievements?: string[];
  teamSize?: number;
}

export const TimelineAutoplay = ({ data }: { data: TimelineEntry[] }) => {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const intervalRef = useRef<NodeJS.Timeout | null>(null);

  // Autoplay functionality
  useEffect(() => {
    if (!isPaused) {
      intervalRef.current = setInterval(() => {
        setActiveIndex((prev) => (prev + 1) % data.length);
      }, 4000); // Change every 4 seconds
    }

    return () => {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
      }
    };
  }, [isPaused, data.length]);

  const handleYearClick = (index: number) => {
    setActiveIndex(index);
    setIsPaused(true);

    // Resume autoplay after 8 seconds of inactivity
    setTimeout(() => {
      setIsPaused(false);
    }, 8000);
  };

  return (
    <div className="w-full py-8 overflow-hidden">
      <div className="max-w-6xl mx-auto px-8">
        <div className="flex flex-col items-center mb-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="flex flex-col items-center gap-4"
          >
            <span className="text-caption font-caption text-subtext-color dark:text-neutral-500 tracking-[0.2em] transition-colors">
              WORK EXPERIENCE
            </span>
          </motion.div>
        </div>

        <div className="relative">
          {/* Years and Timeline */}
          <div className="mb-8">
            {/* Years Row */}
            <div className="relative mb-6 h-12">
              {data.map((item, index) => {
                // Position first at 0%, last at 100%, others distributed between
                let position;
                if (index === 0) {
                  position = 0;
                } else if (index === data.length - 1) {
                  position = 100;
                } else {
                  // Distribute middle items evenly between first and last
                  position = ((index) / (data.length - 1)) * 100;
                }

                return (
                  <button
                    key={`year-${index}`}
                    className="absolute transition-all duration-500 cursor-pointer bg-transparent hover:bg-transparent focus:outline-none focus:bg-transparent active:bg-transparent border-none p-0"
                    style={{
                      left: `${position}%`,
                      transform: index === 0 ? 'translateX(0)' : index === data.length - 1 ? 'translateX(-100%)' : 'translateX(-50%)',
                      background: 'transparent',
                    }}
                    onClick={() => handleYearClick(index)}
                    onMouseEnter={() => {
                      setActiveIndex(index);
                      setIsPaused(true);
                    }}
                    onMouseLeave={() => {
                      setTimeout(() => setIsPaused(false), 2000);
                    }}
                  >
                    <motion.span
                      className="font-work-ex inline-block bg-transparent"
                      style={{ background: 'transparent' }}
                      animate={{
                        fontSize: activeIndex === index ? "48px" : "28px",
                        lineHeight: activeIndex === index ? "48px" : "28px",
                        color: activeIndex === index ? (document.documentElement.classList.contains('dark') ? "rgb(245, 245, 245)" : "rgb(23, 23, 23)") : (document.documentElement.classList.contains('dark') ? "rgb(115, 115, 115)" : "rgb(163, 163, 163)"),
                        fontWeight: 400,
                        opacity: activeIndex === index ? 1 : 0.4,
                        background: 'transparent',
                      }}
                      transition={{ duration: 0.5, ease: "easeInOut" }}
                    >
                      {item.year}
                    </motion.span>
                  </button>
                );
              })}
            </div>

            {/* Dots and Line Row */}
            <div className="relative h-3">
              {/* Background Line */}
              <div className="absolute left-0 right-0 top-1/2 h-[1px] bg-neutral-200 dark:bg-neutral-800 -translate-y-1/2 transition-colors" />

              {/* Progress Line */}
              <motion.div
                className="absolute left-0 top-1/2 h-[2px] bg-brand-primary -translate-y-1/2"
                animate={{
                  width: `${((activeIndex + 1) / data.length) * 100}%`,
                }}
                transition={{ duration: 0.5, ease: "easeOut" }}
              />

              {/* Dots Container */}
              <div className="relative h-full">
                {data.map((item, index) => {
                  // Same positioning as years
                  let position;
                  if (index === 0) {
                    position = 0;
                  } else if (index === data.length - 1) {
                    position = 100;
                  } else {
                    position = ((index) / (data.length - 1)) * 100;
                  }

                  return (
                  <div
                    key={`dot-${index}`}
                    className="absolute"
                    style={{
                      left: `${position}%`,
                      transform: index === 0 ? 'translateX(0)' : index === data.length - 1 ? 'translateX(-100%)' : 'translateX(-50%)',
                    }}
                  >
                    <motion.div
                      className="relative flex items-center justify-center"
                      animate={{
                        scale: activeIndex === index ? 1.3 : 1,
                      }}
                      transition={{ duration: 0.3 }}
                    >
                      <motion.div
                        className="w-3 h-3 rounded-full outline outline-[5px] outline-[#F5F5F5] dark:outline-[#0A0A0A]"
                        animate={{
                          backgroundColor: activeIndex === index
                            ? "rgb(252, 54, 55)"
                            : index < activeIndex
                            ? "rgb(252, 54, 55)"
                            : "rgb(212, 212, 212)",
                        }}
                        transition={{ duration: 0.3 }}
                      />
                      {activeIndex === index && (
                        <motion.div
                          className="absolute inset-0 bg-brand-primary/20 rounded-full"
                          initial={{ scale: 1 }}
                          animate={{ scale: 2.5, opacity: 0 }}
                          transition={{ duration: 1.5, repeat: Infinity }}
                        />
                      )}
                    </motion.div>
                  </div>
                );
                })}
              </div>
            </div>
          </div>

          {/* Job Details Display - Fixed Position */}
          <div className="relative min-h-[180px] mt-8">
            {/* Single detail card centered with fixed width */}
            <div className="flex justify-center">
              <AnimatePresence mode="wait">
                {data.map((item, index) => {
                  if (index !== activeIndex) return null;

                  return (
                    <motion.div
                      key={`detail-${index}`}
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      transition={{
                        duration: 0.4,
                        ease: "easeInOut",
                      }}
                      className="flex gap-8 justify-center"
                    >
                          {/* Left Column - Job Title and Company */}
                          <div className="flex-shrink-0 w-[320px] text-right">
                            <h3 className="text-italic font-italic text-neutral-900 dark:text-neutral-200 mb-3 leading-[40px] tracking-[-0.02em] whitespace-pre-line transition-colors">
                              {(() => {
                                const role = item.role;
                                // Handle titles that already have line breaks
                                if (role.includes('\n')) return role;

                                const words = role.split(' ');

                                // Special cases for common patterns
                                if (role === "Chief Technology Officer") {
                                  return "Chief\nTechnology Officer";
                                } else if (role === "VP Engineering") {
                                  return "VP\nEngineering";
                                } else if (role === "Senior Project Manager") {
                                  return "Senior\nProject Manager";
                                } else if (role === "Technical Lead") {
                                  return "Technical\nLead";
                                } else if (role === "Senior Developer") {
                                  return "Senior\nDeveloper";
                                } else if (role === "Software Engineer") {
                                  return "Software\nEngineer";
                                } else if (role === "Junior Developer") {
                                  return "Junior\nDeveloper";
                                } else if (role === "Analyst Intern") {
                                  return "Analyst\nIntern";
                                }

                                // Generic handling
                                if (words.length === 1) {
                                  return role + '\n ';
                                } else if (words.length === 2) {
                                  return words.join('\n');
                                } else if (words.length === 3) {
                                  // For 3 words, usually put first word on line 1, rest on line 2
                                  return `${words[0]}\n${words.slice(1).join(' ')}`;
                                } else {
                                  // Multiple words - split at midpoint
                                  const midPoint = Math.ceil(words.length / 2);
                                  return `${words.slice(0, midPoint).join(' ')}\n${words.slice(midPoint).join(' ')}`;
                                }
                              })()}
                            </h3>

                            {/* Company - Below job title */}
                            <p className="text-caption font-caption text-brand-primary uppercase tracking-[0.12em]">
                              {item.company}
                            </p>
                          </div>

                          {/* Right Column - Description */}
                          <div className="w-[400px]">
                            <p className="text-body font-body text-neutral-600 dark:text-neutral-300 leading-[1.6] transition-colors">
                              {item.description}
                            </p>
                          </div>
                    </motion.div>
                  );
                })}
              </AnimatePresence>
            </div>
          </div>

          {/* Navigation Dots */}
          <div className="flex justify-center gap-2 mt-6">
            {data.map((_, index) => (
              <button
                key={`nav-${index}`}
                onClick={() => handleYearClick(index)}
                className="group"
              >
                <motion.div
                  className="w-2 h-2 rounded-full transition-all"
                  animate={{
                    width: activeIndex === index ? 24 : 8,
                    backgroundColor: activeIndex === index
                      ? "rgb(252, 54, 55)"
                      : "rgb(229, 229, 229)",
                  }}
                  transition={{ duration: 0.3 }}
                />
              </button>
            ))}
          </div>

          {/* Pause/Play Indicator */}
          <div className="text-center mt-4">
            <motion.p
              className="text-caption font-caption text-neutral-300 dark:text-neutral-600 transition-colors"
              animate={{ opacity: isPaused ? 0.6 : 0.3 }}
              transition={{ duration: 0.3 }}
            >
              {isPaused ? "Timeline paused" : "Timeline playing"}
            </motion.p>
          </div>
        </div>
      </div>
    </div>
  );
};