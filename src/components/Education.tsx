"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { FeatherChevronLeft, FeatherChevronRight } from "@subframe/core";

interface Education {
  id: string;
  university: string;
  degreeType: string;
  field: string;
  year: string;
  logo: string;
}

const educationItems: Education[][] = [
  [
    {
      id: "benin-bsc",
      university: "University of Benin",
      degreeType: "B.Sc",
      field: "Computer Science",
      year: "2008",
      logo: "https://res.cloudinary.com/subframe/image/upload/v1759403959/uploads/13740/mk8p1nsutyuzkx5hzqky.svg"
    },
    {
      id: "harvard-mba",
      university: "Harvard Business School",
      degreeType: "MBA",
      field: "Business Administration",
      year: "2012",
      logo: "https://res.cloudinary.com/subframe/image/upload/v1759403959/uploads/13740/mk8p1nsutyuzkx5hzqky.svg"
    },
    {
      id: "stanford-ms",
      university: "Stanford University",
      degreeType: "M.Sc",
      field: "Computer Science",
      year: "2015",
      logo: "https://res.cloudinary.com/subframe/image/upload/v1759403959/uploads/13740/mk8p1nsutyuzkx5hzqky.svg"
    },
    {
      id: "mit-cert",
      university: "MIT Sloan",
      degreeType: "Cert",
      field: "Executive Leadership",
      year: "2018",
      logo: "https://res.cloudinary.com/subframe/image/upload/v1759403959/uploads/13740/mk8p1nsutyuzkx5hzqky.svg"
    }
  ],
  [
    {
      id: "oxford-exec",
      university: "Oxford Saïd",
      degreeType: "Exec",
      field: "Strategic Management",
      year: "2020",
      logo: "https://res.cloudinary.com/subframe/image/upload/v1759403959/uploads/13740/mk8p1nsutyuzkx5hzqky.svg"
    },
    {
      id: "wharton-cert",
      university: "Wharton School",
      degreeType: "Cert",
      field: "Digital Transformation",
      year: "2021",
      logo: "https://res.cloudinary.com/subframe/image/upload/v1759403959/uploads/13740/mk8p1nsutyuzkx5hzqky.svg"
    },
    {
      id: "insead-emba",
      university: "INSEAD",
      degreeType: "EMBA",
      field: "Global Business",
      year: "2022",
      logo: "https://res.cloudinary.com/subframe/image/upload/v1759403959/uploads/13740/mk8p1nsutyuzkx5hzqky.svg"
    },
    {
      id: "lse-msc",
      university: "LSE",
      degreeType: "M.Sc",
      field: "Data Science",
      year: "2023",
      logo: "https://res.cloudinary.com/subframe/image/upload/v1759403959/uploads/13740/mk8p1nsutyuzkx5hzqky.svg"
    }
  ]
];

export function Education() {
  const [currentPage, setCurrentPage] = useState(0);

  const nextPage = () => {
    setCurrentPage((prev) => (prev + 1) % educationItems.length);
  };

  const prevPage = () => {
    setCurrentPage((prev) => (prev - 1 + educationItems.length) % educationItems.length);
  };

  return (
    <div className="education-section flex w-full flex-col items-center pb-8 mobile:pb-6 relative z-10 overflow-visible">
      {/* Background Pattern - Flower */}
      <div
        className="absolute -inset-40 opacity-[0.1] dark:opacity-[0.05] dark:invert pointer-events-none"
        style={{
          backgroundImage: `url('/image-flowera.svg')`,
          backgroundPosition: 'left 10% top 70%',
          backgroundSize: '700px',
          backgroundRepeat: 'no-repeat',
          transform: 'rotate(25deg) translateY(0px)'
        }}
      />
      <div className="flex w-full flex-col items-center gap-4 px-4 mobile:px-3 pt-4 pb-2.5 relative z-10">
        <div className="flex w-full max-w-[1024px] flex-col items-start justify-center gap-4">
            <div className="flex w-full flex-col items-start gap-11">
              {/* Header */}
              <div className="flex w-full items-end justify-between mobile:flex-col mobile:items-start mobile:gap-4">
                <motion.div
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.7, ease: "easeOut" }}
                  viewport={{ once: true, margin: "-100px" }}
                  className="flex flex-col items-start justify-end pt-4"
                >
                  <span className="whitespace-pre-wrap text-metric font-metric text-neutral-950 dark:text-white">
                    {"Education & Training"}
                  </span>
                </motion.div>
                <motion.div
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.7, delay: 0.15, ease: "easeOut" }}
                  viewport={{ once: true, margin: "-100px" }}
                  className="flex items-end justify-between pb-2.5"
                >
                  <p className="w-full mobile:w-full max-w-sm whitespace-pre-wrap text-body font-body text-neutral-600 dark:text-neutral-400">
                    {"Continuous learning from world-class institutions, combining technical expertise with strategic business acumen."}
                  </p>
                </motion.div>
              </div>

              {/* Education Grid */}
              <div className="flex w-full flex-col items-start gap-6">
                <motion.div
                  key={currentPage}
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.5, type: "spring", stiffness: 200, damping: 25 }}
                  className="grid grid-cols-4 mobile:grid-cols-2 gap-4 w-full"
                >
                  {educationItems[currentPage].map((edu, index) => (
                    <motion.div
                      key={edu.id}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: index * 0.1 }}
                      whileHover={{
                        y: -4,
                        transition: { duration: 0.3, ease: "easeOut" }
                      }}
                      className="group relative flex h-64 mobile:h-56 items-center justify-center gap-2 rounded-lg bg-white dark:bg-neutral-950 px-2 py-2 shadow-[0_10px_40px_-15px_rgba(0,0,0,0.08)] dark:shadow-[0_10px_40px_-15px_rgba(0,0,0,0.4)] cursor-pointer transition-all duration-500 hover:shadow-[0_20px_60px_-15px_rgba(0,0,0,0.12)] dark:hover:shadow-[0_20px_60px_-15px_rgba(0,0,0,0.5)] overflow-hidden"
                    >
                      {/* Top border line animation */}
                      <div className="absolute top-0 left-0 right-0 h-[2px] bg-brand-primary transform scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left" />

                      <div className="flex grow shrink-0 basis-0 flex-col items-start justify-between self-stretch px-4 py-2">
                        <div className="flex w-full grow shrink-0 basis-0 items-end justify-center gap-9">
                          <div className="flex grow shrink-0 basis-0 flex-col items-start justify-between self-stretch">
                            <div className="flex w-full items-start justify-between">
                              <img
                                className="h-11 flex-none object-cover dark:invert dark:opacity-80 transition-all duration-300 group-hover:dark:opacity-100"
                                src={edu.logo}
                                alt={edu.university}
                              />
                              <span className="whitespace-pre-wrap text-monospace-body font-monospace-body text-neutral-400 dark:text-neutral-500 uppercase">
                                {edu.degreeType}
                              </span>
                            </div>
                            <div className="flex flex-col items-start">
                              <span className="whitespace-pre-wrap text-monospace-body font-monospace-body text-neutral-700 dark:text-neutral-300 transition-colors duration-300 group-hover:text-brand-primary">
                                {edu.university}
                              </span>
                              <span className="whitespace-pre-wrap text-work-ex-2 font-work-ex-2 text-neutral-600 dark:text-neutral-400">
                                {edu.year}
                              </span>
                              <span className="whitespace-pre-wrap text-monospace-body font-monospace-body text-neutral-500 dark:text-neutral-500">
                                {edu.field}
                              </span>
                            </div>
                          </div>
                        </div>
                      </div>
                    </motion.div>
                  ))}
                </motion.div>

                {/* Navigation */}
                <div className="flex w-full items-center gap-2">
                  <div className="flex h-px grow shrink-0 basis-0 items-center gap-2 bg-neutral-200 dark:bg-neutral-800" />
                  <button
                    onClick={prevPage}
                    className="flex h-12 w-12 flex-none items-center justify-center gap-2 border border-solid transition-all duration-300 border-neutral-300 dark:border-neutral-700 hover:border-brand-primary hover:bg-neutral-50 dark:hover:bg-neutral-900"
                    aria-label="Previous education items"
                  >
                    <FeatherChevronLeft className="text-body font-body text-neutral-700 dark:text-neutral-300" />
                  </button>
                  <button
                    onClick={nextPage}
                    className="flex h-12 w-12 flex-none items-center justify-center gap-2 border border-solid transition-all duration-300 border-neutral-300 dark:border-neutral-700 hover:border-brand-primary hover:bg-neutral-50 dark:hover:bg-neutral-900"
                    aria-label="Next education items"
                  >
                    <FeatherChevronRight className="text-body font-body text-neutral-700 dark:text-neutral-300" />
                  </button>
                </div>
              </div>
            </div>
        </div>
      </div>
    </div>
  );
}