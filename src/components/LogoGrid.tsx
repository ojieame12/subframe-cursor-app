import React from 'react';
import { motion } from 'framer-motion';
import { useSiteContent } from '@/context/SiteContentContext';

interface Logo {
  company: string;
  light?: string;
  dark?: string;
  mono?: string;
  featured?: boolean; // For larger display
}

export function LogoGrid({ variant = 'grid' }: { variant?: 'grid' | 'bento' | 'list' }) {
  const { content } = useSiteContent();

  const defaultLogos: Logo[] = [
    { company: "TechCorp", light: "https://res.cloudinary.com/subframe/image/upload/v1759011947/uploads/13740/x5hvneysicflhya6blad.png", featured: true },
    { company: "InnovateCo", light: "https://res.cloudinary.com/subframe/image/upload/v1759011948/uploads/13740/plkbasdrluwzrzp9euq1.png" },
    { company: "GlobalTech", light: "https://res.cloudinary.com/subframe/image/upload/v1759011948/uploads/13740/bbbt8swgabc2l8qsgflf.png" },
    { company: "FutureSoft", light: "https://res.cloudinary.com/subframe/image/upload/v1759010654/uploads/13740/bc9myidfb7dg59zaqita.svg" },
    { company: "DataDrive", light: "https://res.cloudinary.com/subframe/image/upload/v1759011947/uploads/13740/sgntvaf7mge6t1f0xuwq.png" },
    { company: "CloudNine", light: "https://res.cloudinary.com/subframe/image/upload/v1759011948/uploads/13740/yhveqxmv72set0r2o0yb.png" },
  ];

  const logos = content?.logos?.length ? content.logos : defaultLogos;

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.08,
        delayChildren: 0.1
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20, scale: 0.9 },
    visible: {
      opacity: 1,
      y: 0,
      scale: 1,
      transition: {
        type: "spring" as const,
        stiffness: 100,
        damping: 10
      }
    }
  };

  // Bento box layout with different sizes
  if (variant === 'bento') {
    return (
      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.3 }}
        variants={containerVariants}
        className="w-full max-w-6xl mx-auto px-4 py-12"
      >
        <div className="grid grid-cols-6 gap-4 auto-rows-[100px]">
          {logos.map((logo, index) => {
            const logoSrc = logo.light || logo.dark || logo.mono || '';
            const isFeatured = index === 0;
            const isLarge = index % 3 === 0;

            return (
              <motion.div
                key={`${logo.company}-${index}`}
                variants={itemVariants}
                className={`
                  ${isFeatured ? 'col-span-3 row-span-2' : isLarge ? 'col-span-2 row-span-2' : 'col-span-2 row-span-1'}
                  group relative overflow-hidden rounded-xl bg-gradient-to-br from-white to-neutral-50
                  border border-neutral-200 hover:border-neutral-300
                  shadow-sm hover:shadow-xl transition-all duration-300
                  mobile:col-span-3 mobile:row-span-1
                `}
                whileHover={{ scale: 1.02 }}
              >
                <div className="absolute inset-0 bg-gradient-to-br from-transparent to-neutral-100/20" />
                <div className="relative h-full w-full flex items-center justify-center p-6">
                  <img
                    className={`
                      ${isFeatured ? 'h-16' : 'h-10'}
                      w-auto object-contain filter grayscale-[50%] opacity-70
                      group-hover:grayscale-0 group-hover:opacity-100
                      transition-all duration-500 transform group-hover:scale-110
                    `}
                    src={logoSrc}
                    alt={logo.company}
                    loading="lazy"
                  />
                </div>
                {/* Hover overlay with company name */}
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/70 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <p className="text-white text-xs font-medium px-4 py-2">{logo.company}</p>
                </div>
              </motion.div>
            );
          })}
        </div>
      </motion.div>
    );
  }

  // List variant with descriptions
  if (variant === 'list') {
    return (
      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.3 }}
        variants={containerVariants}
        className="w-full max-w-4xl mx-auto px-4 py-12"
      >
        <div className="space-y-4">
          {logos.map((logo, index) => {
            const logoSrc = logo.light || logo.dark || logo.mono || '';

            return (
              <motion.div
                key={`${logo.company}-${index}`}
                variants={itemVariants}
                className="group flex items-center gap-6 p-6 rounded-xl bg-white border border-neutral-200 hover:border-neutral-300 shadow-sm hover:shadow-lg transition-all duration-300"
                whileHover={{ x: 10 }}
              >
                <div className="flex-none w-32 h-16 flex items-center justify-center">
                  <img
                    className="h-12 w-auto object-contain filter grayscale opacity-60 group-hover:grayscale-0 group-hover:opacity-100 transition-all duration-300"
                    src={logoSrc}
                    alt={logo.company}
                    loading="lazy"
                  />
                </div>
                <div className="flex-grow">
                  <h3 className="font-semibold text-neutral-900">{logo.company}</h3>
                  <p className="text-sm text-neutral-600 mt-1">Strategic partnership and collaboration</p>
                </div>
                <motion.div
                  className="flex-none"
                  initial={{ opacity: 0, x: -10 }}
                  whileHover={{ opacity: 1, x: 0 }}
                >
                  <span className="text-brand-primary">→</span>
                </motion.div>
              </motion.div>
            );
          })}
        </div>
      </motion.div>
    );
  }

  // Default grid layout
  return (
    <motion.div
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.3 }}
      variants={containerVariants}
      className="w-full px-4 py-12"
    >
      <div className="max-w-6xl mx-auto">
        <motion.div className="text-center mb-8">
          <span className="text-caption-bold font-caption-bold text-subtext-color">TRUSTED BY</span>
          <h2 className="text-2xl font-semibold text-neutral-900 mt-2">Leading Companies</h2>
        </motion.div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
          {logos.map((logo, index) => {
            const logoSrc = logo.light || logo.dark || logo.mono || '';

            return (
              <motion.div
                key={`${logo.company}-${index}`}
                variants={itemVariants}
                className="group"
              >
                <motion.div
                  className="aspect-square flex items-center justify-center p-6 rounded-lg bg-white border border-neutral-100 shadow-sm hover:shadow-md transition-all duration-300"
                  whileHover={{
                    scale: 1.05,
                    rotate: [0, -1, 1, 0],
                    transition: { duration: 0.3 }
                  }}
                >
                  <img
                    className="h-12 w-auto object-contain filter grayscale opacity-60 group-hover:grayscale-0 group-hover:opacity-100 transition-all duration-500"
                    src={logoSrc}
                    alt={logo.company}
                    loading="lazy"
                  />
                </motion.div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </motion.div>
  );
}