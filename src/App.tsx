"use client";

import React, { useEffect, useRef, useState } from "react";
import { motion, useScroll, useTransform, useInView, AnimatePresence } from "framer-motion";
import { Preloader } from "@/components/Preloader";
import { Button } from "@/ui/components/Button";
import { FeatherMenu } from "@subframe/core";
import { FeatherMoon } from "@subframe/core";
import { FeatherSun } from "@subframe/core";
import { FeatherArrowUpRight } from "@subframe/core";
import { useSiteContent } from "@/context/SiteContentContext";
import { useDarkMode } from "@/context/DarkModeContext";
import { ImageSlot } from "@/components/ImageSlot";
import { MotifOverlay } from "@/components/MotifOverlay";
import { LogoCarousel } from "@/components/LogoCarousel";
import { LogoGrid } from "@/components/LogoGrid";
import { TestimonialsCarousel } from "@/components/TestimonialsCarousel";
import { TestimonialsPersona } from "@/components/TestimonialsPersona";
import { TestimonialsStacked } from "@/components/TestimonialsStacked";
import { TestimonialsHorizontal } from "@/components/TestimonialsHorizontal";
import { TimelineAutoplay } from "@/components/TimelineAutoplay";
import { Certifications } from "@/components/Certifications";
import { Education } from "@/components/Education";
import { Contact } from "@/components/Contact";
import { Footer } from "@/components/Footer";

// Interactive Skillsets Component
const SkillsetsInteractive = () => {
  const [activeSkill, setActiveSkill] = useState<number | null>(null);
  const [hoveredSkill, setHoveredSkill] = useState<number | null>(null);

  const skills = [
    {
      num: "01",
      skill: "Strategic Communications",
      title: "Strategic Communications",
      description: [
        "Led comprehensive communication strategies for Fortune 500 companies and international organizations, managing portfolios of $5-21M across diverse stakeholder groups.",
        "Implemented crisis management protocols that successfully navigated organizations through the Covid-19 pandemic, maintaining 100% stakeholder confidence and engagement."
      ]
    },
    {
      num: "02",
      skill: "Crisis Management",
      title: "Crisis Management",
      description: [
        "Developed and executed rapid-response communication strategies during critical organizational challenges, maintaining brand reputation and stakeholder trust.",
        "Successfully managed crisis communications for over 15 major incidents, achieving 95% positive sentiment recovery within targeted timeframes."
      ]
    },
    {
      num: "03",
      skill: "Media Relations",
      title: "Media Relations",
      description: [
        "Built and maintained relationships with top-tier media outlets, securing over 200+ positive media placements annually across print, digital, and broadcast channels.",
        "Trained C-suite executives in media engagement, resulting in 40% increase in positive media coverage and brand visibility."
      ]
    },
    {
      num: "04",
      skill: "Digital Marketing",
      title: "Digital Marketing",
      description: [
        "Spearheaded digital transformation initiatives that increased online engagement by 150% and generated $3M+ in attributed revenue growth.",
        "Implemented data-driven marketing strategies across multiple platforms, achieving 35% reduction in customer acquisition costs."
      ]
    },
    {
      num: "05",
      skill: "Public Speaking",
      title: "Public Speaking",
      description: [
        "Delivered keynote presentations at 50+ international conferences, reaching audiences of 10,000+ industry professionals and thought leaders.",
        "Designed and facilitated executive workshops on communication excellence, with 98% participant satisfaction ratings."
      ]
    }
  ];

  const displayedSkill = hoveredSkill !== null ? hoveredSkill : activeSkill !== null ? activeSkill : null;

  return (
    <div className="flex w-full items-start gap-8 mobile:flex-col mobile:flex-nowrap mobile:gap-4">
      {/* Skills List */}
      <div className="flex w-[600px] flex-none flex-col items-start mobile:w-full mobile:grow mobile:shrink-0 mobile:basis-0">
        {skills.map((item, index) => (
          <motion.div
            key={item.num}
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: index * 0.1, ease: "easeOut" }}
            viewport={{ once: true, margin: "-50px" }}
            onMouseEnter={() => setHoveredSkill(index)}
            onMouseLeave={() => setHoveredSkill(null)}
            onClick={() => setActiveSkill(index)}
            className={`group relative flex w-full items-end justify-between border-b border-solid border-neutral-200 dark:border-neutral-800 pr-6 py-6 cursor-pointer transition-all duration-300 ${
              index === activeSkill ? 'border-b-2 border-brand-primary dark:border-brand-primary' : ''
            }`}
          >
            {/* Progress indicator */}
            <motion.div
              className="absolute left-0 bottom-0 h-[2px] bg-brand-primary"
              initial={{ width: 0 }}
              animate={{
                width: index === displayedSkill ? '100%' : '0%',
                opacity: index === displayedSkill ? 1 : 0
              }}
              transition={{ duration: 0.3, ease: "easeOut" }}
            />

            <div className="flex items-start gap-6">
              <motion.span
                animate={{
                  color: index === displayedSkill ? 'rgb(252, 54, 55)' : index === activeSkill ? 'rgb(252, 54, 55, 0.7)' : 'rgb(163, 163, 163)'
                }}
                transition={{ duration: 0.3 }}
                className="whitespace-pre-wrap text-caption font-caption"
              >
                {item.num}
              </motion.span>
              <motion.span
                animate={{
                  color: index === displayedSkill
                    ? document.documentElement.classList.contains('dark') ? 'rgb(255, 255, 255)' : 'rgb(23, 23, 23)'
                    : index === activeSkill
                    ? document.documentElement.classList.contains('dark') ? 'rgb(229, 229, 229)' : 'rgb(64, 64, 64)'
                    : document.documentElement.classList.contains('dark') ? 'rgb(115, 115, 115)' : 'rgb(163, 163, 163)'
                }}
                transition={{ duration: 0.3 }}
                className="whitespace-pre-wrap text-work-ex font-work-ex mobile:text-work-ex-2 mobile:font-work-ex-2"
              >
                {item.skill}
              </motion.span>
            </div>

            <AnimatePresence>
              {index === displayedSkill && (
                <motion.div
                  initial={{ opacity: 0, rotate: -90, scale: 0 }}
                  animate={{ opacity: 1, rotate: 0, scale: 1 }}
                  exit={{ opacity: 0, rotate: 90, scale: 0 }}
                  transition={{ duration: 0.3, ease: "easeOut" }}
                  className="text-brand-primary"
                >
                  <FeatherArrowUpRight className="w-5 h-5 stroke-[1]" />
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        ))}
      </div>

      {/* Skill Description with AnimatePresence */}
      <div className="relative flex grow shrink-0 basis-0 flex-col items-start justify-start self-stretch pl-8 pr-2 pt-3.5">
        <div className="flex w-full grow shrink-0 basis-0 items-start justify-between px-12 py-2 mobile:pl-0 mobile:pr-12 mobile:py-2">
          <div className="relative flex w-full max-w-4xl flex-col items-start gap-6 min-h-[200px]">
            <AnimatePresence mode="wait">
              {displayedSkill !== null ? (
                <motion.div
                  key={displayedSkill}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -20 }}
                  transition={{ duration: 0.4, ease: "easeOut" }}
                  className="flex flex-col gap-6"
                >
                  {/* Skill number indicator */}
                  <motion.div
                    initial={{ scale: 0.8, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    transition={{ delay: 0.1, duration: 0.3 }}
                    className="text-brand-primary text-caption font-caption tracking-wider"
                  >
                    {skills[displayedSkill].num}
                  </motion.div>

                  {/* Description paragraphs with staggered animation */}
                  {skills[displayedSkill].description.map((desc, i) => (
                  <motion.p
                    key={i}
                    initial={{ x: -20, opacity: 0 }}
                    animate={{ x: 0, opacity: 1 }}
                    transition={{ delay: 0.15 + (i * 0.1), duration: 0.4 }}
                    className="whitespace-pre-wrap text-body font-body text-neutral-700 dark:text-neutral-400 transition-colors"
                  >
                    {desc}
                  </motion.p>
                ))}

                {/* Progress dots */}
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.4, duration: 0.3 }}
                  className="flex gap-2 mt-4"
                >
                  {skills.map((_, i) => (
                    <motion.div
                      key={i}
                      className="w-2 h-2 rounded-full transition-all duration-300"
                      animate={{
                        backgroundColor: i === displayedSkill ? 'rgb(252, 54, 55)' : 'rgb(229, 229, 229)',
                        scale: i === displayedSkill ? 1.2 : 1
                      }}
                    />
                  ))}
                </motion.div>
              </motion.div>
              ) : (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="flex items-center justify-center h-full"
                >
                  <p className="text-body font-body text-neutral-500 dark:text-neutral-600">
                    Hover over a skill to see details
                  </p>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </div>
  );
};

// Animated Metric Component with group hover support
const AnimatedMetric = ({ value, className = "" }: { value: string, className?: string }) => {
  const [displayValue, setDisplayValue] = useState(value);
  const [isHovered, setIsHovered] = useState(false);
  const spanRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const element = spanRef.current;
    if (!element) return;

    // Find parent with 'group' class
    const groupParent = element.closest('.group');
    if (!groupParent) return;

    const handleMouseEnter = () => setIsHovered(true);
    const handleMouseLeave = () => setIsHovered(false);

    groupParent.addEventListener('mouseenter', handleMouseEnter);
    groupParent.addEventListener('mouseleave', handleMouseLeave);

    return () => {
      groupParent.removeEventListener('mouseenter', handleMouseEnter);
      groupParent.removeEventListener('mouseleave', handleMouseLeave);
    };
  }, []);

  useEffect(() => {
    if (!isHovered) {
      setDisplayValue(value);
      return;
    }

    // Extract number and suffix from value
    const match = value.match(/^([\$]?)([0-9]+\.?[0-9]*)([MK+%]*)$/);
    if (!match) {
      setDisplayValue(value);
      return;
    }

    const [, prefix, numStr, suffix] = match;
    const targetNum = parseFloat(numStr);
    const startNum = targetNum * 0.7; // Start from 70% of target
    const duration = 600; // Animation duration in ms
    const steps = 30;
    const stepDuration = duration / steps;

    let currentStep = 0;
    const timer = setInterval(() => {
      currentStep++;
      const progress = currentStep / steps;
      // Ease out cubic for smoother animation
      const easeOutCubic = 1 - Math.pow(1 - progress, 3);
      const currentNum = startNum + (targetNum - startNum) * easeOutCubic;

      if (currentStep >= steps) {
        setDisplayValue(value);
        clearInterval(timer);
      } else {
        setDisplayValue(`${prefix}${currentNum.toFixed(numStr.includes('.') ? 1 : 0)}${suffix}`);
      }
    }, stepDuration);

    return () => clearInterval(timer);
  }, [isHovered, value]);

  return (
    <span ref={spanRef} className={className}>
      {displayValue}
    </span>
  );
};

function App() {
  const { content } = useSiteContent();
  const { isDarkMode, toggleDarkMode } = useDarkMode();
  const { scrollY } = useScroll();
  const [isLoading, setIsLoading] = useState(true);

  // Get section visibility configuration
  const sectionVisibility = content?.meta?.sectionVisibility || {
    hero: true,
    logos: true,
    story: true,
    achievements: true,
    experience: true,
    skills: true,
    education: true,
    certifications: false,
    testimonials: true,
    contact: true,
  };

  // Determine which education mode to show
  const showEducation = sectionVisibility.education && content?.intake?.preferences?.eduMode !== 'certifications';
  const showCertifications = sectionVisibility.certifications || content?.intake?.preferences?.eduMode === 'certifications' || content?.intake?.preferences?.eduMode === 'both';
  const showTestimonials = sectionVisibility.testimonials && content?.intake?.preferences?.showTestimonials !== false;

  // Subtle parallax effects
  const flowerY = useTransform(scrollY, [0, 500], [0, 50]);

  // Split name into letters for animation (dynamic)
  const fullName =
    content?.hero?.fullName ||
    `${content?.intake?.firstName ?? "Favour"} ${content?.intake?.lastName ?? "Chiebueze"}.`;

  // Hardcode highlight for "eze" in "Chiebueze"
  const safe = fullName;
  const spaceIndex = safe.indexOf(" ");
  const ezeStart = safe.indexOf("eze");

  const firstName = safe.slice(0, spaceIndex + 1).split("");
  const lastNamePart1 = ezeStart > -1 ? safe.slice(spaceIndex + 1, ezeStart).split("") : safe.slice(spaceIndex + 1, -4).split("");
  const lastNamePart2 = ezeStart > -1 ? safe.slice(ezeStart, ezeStart + 3).split("") : "eze".split("");
  const lastNamePart3 = ezeStart > -1 ? safe.slice(ezeStart + 3).split("") : safe.slice(-1).split("");

  // Stagger animation for hero
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.04,
        delayChildren: 0.2,
      }
    }
  };

  const letterVariants = {
    hidden: {
      opacity: 0,
      y: 20,
      filter: "blur(10px)"
    },
    visible: {
      opacity: 1,
      y: 0,
      filter: "blur(0px)",
      transition: {
        duration: 0.5,
        ease: [0.215, 0.61, 0.355, 1.0] as any
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.8,
        delay: 1.2, // Delay until name animation completes
        ease: [0.215, 0.61, 0.355, 1.0] as any
      }
    }
  };

  // Work Experience Timeline Data - Horizontal (8+ years)
  const workExperienceData = [
    {
      year: "2024",
      role: "Chief Technology Officer",
      company: "FINVERSE",
      description: "Leading digital transformation initiatives across global markets with a team of 150+ engineers. Architected migration to microservices reducing costs by 40% while scaling to handle $10B+ in daily transactions.",
      teamSize: 150,
      achievements: [
        "Scaled platform to handle $10B+ in transactions",
        "Reduced infrastructure costs by 40%",
        "Launched AI-powered fraud detection system"
      ]
    },
    {
      year: "2022",
      role: "VP Engineering",
      company: "TECHFORGE SOLUTIONS",
      description: "Built and scaled engineering teams from 20 to 85 professionals across 3 global offices. Established DevOps culture and implemented CI/CD pipelines reducing deployment time from days to hours.",
      teamSize: 85,
      achievements: [
        "Scaled engineering team 4x in 18 months",
        "Achieved 99.99% uptime SLA",
        "Reduced time to market by 60%"
      ]
    },
    {
      year: "2021",
      role: "Senior Project Manager",
      company: "GLOBAL FINANCIAL",
      description: "Lead portfolio of 5-7 concurrent digital transformation projects with $12M combined budgets. Implemented enterprise-wide project methodology increasing on-time delivery by 28%.",
      teamSize: 45,
      achievements: [
        "Implemented enterprise-wide project methodology",
        "Increased on-time delivery by 28%",
        "Managed $12M+ annual project budgets"
      ]
    },
    {
      year: "2019",
      role: "Technical Lead",
      company: "PROSPA",
      description: "Architected core payment infrastructure processing $2B+ annually. Led team of 15 engineers building real-time transaction processing engine with sub-100ms latency.",
      teamSize: 15,
      achievements: [
        "Built real-time payment processing engine",
        "Integrated with 50+ financial institutions",
        "Optimized transaction speed by 300%"
      ]
    },
    {
      year: "2017",
      role: "Senior Developer",
      company: "FLUTTERWAVE",
      description: "Developed critical payment gateway components handling 1M+ daily transactions. Implemented security protocols achieving PCI DSS Level 1 compliance.",
      teamSize: 8,
      achievements: [
        "Achieved PCI DSS Level 1 compliance",
        "Reduced payment failures by 45%",
        "Built fraud detection algorithms"
      ]
    },
    {
      year: "2015",
      role: "Software Engineer",
      company: "GLOBACOM",
      description: "Built telecommunications management systems serving 45M+ subscribers. Optimized database queries reducing response times by 80%.",
      teamSize: 12,
      achievements: [
        "Optimized systems for 45M+ users",
        "Reduced query times by 80%",
        "Automated deployment processes"
      ]
    },
    {
      year: "2013",
      role: "Junior Developer",
      company: "ANDELA",
      description: "Contributed to enterprise applications for Fortune 500 clients. Participated in agile development teams delivering features on 2-week sprints.",
      achievements: [
        "Delivered 50+ features to production",
        "Maintained 95% code coverage",
        "Mentored 5 junior developers"
      ]
    },
    {
      year: "2011",
      role: "Analyst Intern",
      company: "PAYSTACK",
      description: "Supported data analysis and reporting for strategic initiatives. Created automated dashboards saving 20 hours weekly in manual reporting.",
      achievements: [
        "Automated reporting processes",
        "Identified key growth opportunities",
        "Supported product launch strategies"
      ]
    },
  ];

  // Counter animation component
  const Counter = ({ value, suffix = "", className = "" }: { value: number; suffix?: string; className?: string }) => {
    const [count, setCount] = React.useState(0);
    const countRef = useRef(null);
    const isInView = useInView(countRef, { once: true });

    useEffect(() => {
      if (!isInView) return;

      const duration = 2000;
      const steps = 60;
      const increment = value / steps;
      let current = 0;

      const timer = setInterval(() => {
        current += increment;
        if (current >= value) {
          setCount(value);
          clearInterval(timer);
        } else {
          setCount(Math.floor(current));
        }
      }, duration / steps);

      return () => clearInterval(timer);
    }, [isInView, value]);

    return <span ref={countRef} className={className}>{count}{suffix}</span>;
  };

  return (
    <>
      {isLoading && (
        <Preloader onLoadComplete={() => setIsLoading(false)} />
      )}

      <AnimatePresence>
        {!isLoading && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5, ease: "easeInOut" }}
            className="w-full"
          >
      {/* Header with subtle entrance - moved outside main wrapper for proper fixed positioning */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.5 }}
        className="fixed top-0 left-0 right-0 z-50 flex h-16 w-full items-start justify-between overflow-hidden bg-white/90 dark:bg-black/90 backdrop-blur-md border-b border-neutral-200 dark:border-neutral-800 transition-all"
        >
          <div className="flex items-start self-stretch mobile:h-auto mobile:grow mobile:shrink-0 mobile:basis-0 mobile:self-stretch">
            <div className="flex w-16 flex-none flex-col items-start gap-2 self-stretch mobile:hidden">
              <img
                className="w-full grow shrink-0 basis-0 object-cover mobile:hidden"
                src="https://res.cloudinary.com/subframe/image/upload/v1759069788/uploads/13740/pnlmshvthjedose3czuw.png"
              />
            </div>
            <div className="flex w-48 flex-none items-center justify-center self-stretch bg-neutral-900 px-2 py-8 mobile:h-auto mobile:grow mobile:shrink-0 mobile:basis-0 mobile:self-stretch">
              <motion.div
                className="flex items-center min-h-[48px]"
                style={{
                  overflow: "hidden",
                  paddingTop: "8px",
                  paddingBottom: "8px"
                }}
                initial={{ maxWidth: 0 }}
                animate={{ maxWidth: "100%" }}
                transition={{
                  duration: 1.2,
                  delay: 0.5,
                  ease: [0.25, 0.1, 0.25, 1]
                }}
              >
                <span className="text-[20px] leading-[48px] font-logo-blesson text-white whitespace-nowrap inline-block">
                  Favour
                </span>
              </motion.div>
            </div>
          </div>
          <div className="flex items-center justify-center gap-4 self-stretch">
            <button
              className="mobile:hidden relative flex items-center justify-center gap-4 px-10 py-3 min-w-[240px] bg-neutral-900 dark:bg-black text-white transition-all duration-300 shadow-lg dark:shadow-[0_8px_24px_rgba(0,0,0,0.8)] text-sm font-caption overflow-hidden group"
              onClick={(event: React.MouseEvent<HTMLButtonElement>) => {}}
            >
              <div className="absolute bottom-0 left-0 right-0 h-1 dark:h-0.5 bg-brand-primary transition-all duration-300 ease-out group-hover:h-full" />
              <span className="relative z-10 transition-all duration-300 group-hover:text-white">Download Resume</span>
              <FeatherArrowUpRight className="relative z-10 w-5 h-5 stroke-[1] text-white transition-all duration-300 group-hover:translate-x-1 group-hover:-translate-y-1" />
            </button>
            <div className="flex items-center justify-center self-stretch">
              <button
                onClick={toggleDarkMode}
                className="flex w-20 flex-none flex-col items-center justify-center gap-2 self-stretch border-l border-solid border-neutral-border dark:border-neutral-700 px-2 py-2 transition-colors hover:bg-neutral-50 dark:hover:bg-neutral-800 cursor-pointer"
                aria-label="Toggle dark mode"
              >
                {isDarkMode ? (
                  <FeatherSun className="text-body font-body text-neutral-600 dark:text-neutral-300" />
                ) : (
                  <FeatherMoon className="text-body font-body text-neutral-600 dark:text-neutral-300" />
                )}
              </button>
              <div className="flex w-20 flex-none flex-col items-center justify-center gap-2 self-stretch border-l border-solid border-neutral-border dark:border-neutral-700 px-2 py-2 transition-colors hover:bg-neutral-50 dark:hover:bg-neutral-800">
                <FeatherMenu className="text-body font-body text-neutral-600 dark:text-neutral-300" />
              </div>
            </div>
          </div>
      </motion.div>


      {/* Main content wrapper */}
      <div className="flex w-full flex-col items-start gap-2 overflow-hidden mobile:h-auto mobile:w-full relative transition-colors duration-300 z-10">

        {/* Work Experience Section */}
        <div className="flex w-full flex-col items-center justify-center gap-2 mobile:h-auto mobile:w-full mobile:flex-none relative pt-20">
          <div className="w-full max-w-[1280px] px-8 mobile:px-4">
            <motion.div
              initial="hidden"
              animate="visible"
              variants={containerVariants}
              className="flex max-w-[1024px] mx-auto flex-col items-start justify-center gap-4 pt-36 pb-5 mobile:h-auto mobile:w-full mobile:flex-none mobile:items-center mobile:justify-center mobile:pt-28 mobile:pb-2"
          >
            <motion.div
              variants={containerVariants}
              className="whitespace-pre-wrap text-heading-1 font-heading-1 text-neutral-800 dark:text-neutral-200 mobile:text-header-mobile mobile:font-header-mobile mobile:text-center transition-colors"
            >
              <div>
                {firstName.map((letter: string, index: number) => (
                  <motion.span
                    key={`first-${index}`}
                    variants={letterVariants}
                    style={{ display: "inline-block" }}
                  >
                    {letter === " " ? "\u00A0" : letter}
                  </motion.span>
                ))}
              </div>
              <div>
                {lastNamePart1.map((letter: string, index: number) => (
                  <motion.span
                    key={`last1-${index}`}
                    variants={letterVariants}
                    style={{ display: "inline-block" }}
                  >
                    {letter === " " ? "\u00A0" : letter}
                  </motion.span>
                ))}
                {lastNamePart2.map((letter: string, index: number) => (
                  <motion.span
                    key={`last2-${index}`}
                    variants={letterVariants}
                    style={{ display: "inline-block" }}
                  >
                    {letter === " " ? "\u00A0" : letter}
                  </motion.span>
                ))}
                {lastNamePart3.map((letter: string, index: number) => (
                  <motion.span
                    key={`last3-${index}`}
                    variants={letterVariants}
                    style={{ display: "inline-block" }}
                  >
                    {letter === " " ? "\u00A0" : letter}
                  </motion.span>
                ))}
              </div>
            </motion.div>

            <motion.div
              variants={itemVariants}
              className="flex w-full items-start justify-between py-2 mobile:flex-col mobile:flex-nowrap mobile:items-center mobile:justify-center mobile:gap-6"
            >
              <div className="flex items-start gap-4 mobile:flex-col mobile:flex-nowrap mobile:items-center mobile:justify-center mobile:gap-2">
                <img
                  className="h-11 w-11 flex-none object-cover dark:invert dark:brightness-90 transition-all"
                  src="https://res.cloudinary.com/subframe/image/upload/v1759010654/uploads/13740/bc9myidfb7dg59zaqita.svg"
                />
                <div className="flex flex-col items-start gap-2 mobile:items-center mobile:justify-center">
                  <span className="text-action font-action text-default-font dark:text-neutral-200 mobile:text-action mobile:font-action transition-colors">
                    {content?.hero?.role || "Chief Technology Officer"}
                  </span>
                  <div className="flex items-start gap-2">
                    <span className="text-monospace-body font-monospace-body text-neutral-400 dark:text-neutral-500 transition-colors">
                      {content?.hero?.yearsExperience ?? 15} Years
                    </span>
                    <span className="text-labels font-labels text-neutral-400 dark:text-neutral-500 transition-colors">
                      .
                    </span>
                    <span className="text-monospace-body font-monospace-body text-neutral-400 dark:text-neutral-500 transition-colors">
                      {content?.hero?.location || "New York"}
                    </span>
                  </div>
                </div>
              </div>

              <div className="flex w-144 flex-none flex-col items-start gap-4 mobile:h-auto mobile:w-full mobile:flex-none mobile:items-center mobile:justify-center">
                <span className="text-heading-2 font-heading-2 text-neutral-600 dark:text-neutral-400 mobile:text-mobile mobile:font-mobile mobile:text-center transition-colors">
                  {content?.hero?.subtitle || "Building scalable fintech infrastructure that powers the next\n                  generation of digital banking."}
                </span>
                <div className="flex items-center gap-3">
                  <button
                    className="mobile:h-auto mobile:w-auto mobile:flex-none relative flex items-center justify-center gap-4 px-10 py-3 min-w-[220px] bg-neutral-900 dark:bg-black text-white transition-all duration-300 shadow-lg dark:shadow-[0_8px_24px_rgba(0,0,0,0.8)] text-sm font-caption overflow-hidden group"
                    onClick={(event: React.MouseEvent<HTMLButtonElement>) => {}}
                  >
                    <div className="absolute bottom-0 left-0 right-0 h-1 dark:h-0.5 bg-brand-primary transition-all duration-300 ease-out group-hover:h-full" />
                    <span className="relative z-10 transition-all duration-300 group-hover:text-white">Book A Call</span>
                    <FeatherArrowUpRight className="relative z-10 w-5 h-5 stroke-[1] text-white transition-all duration-300 group-hover:translate-x-1 group-hover:-translate-y-1" />
                  </button>
                  <button
                    className="mobile:h-auto mobile:w-auto mobile:flex-none relative flex items-center justify-center gap-4 px-10 py-3 min-w-[220px] bg-transparent dark:bg-transparent border border-neutral-500 dark:border-neutral-600 text-neutral-900 dark:text-white transition-all duration-300 text-sm font-caption overflow-hidden group"
                    onClick={() => window.open('https://linkedin.com', '_blank')}
                  >
                    <div className="absolute bottom-0 left-0 right-0 h-1 dark:h-0.5 bg-brand-primary transition-all duration-300 ease-out group-hover:h-full" />
                    <span className="relative z-10 transition-all duration-300 group-hover:text-white">Visit LinkedIn</span>
                    <FeatherArrowUpRight className="relative z-10 w-5 h-5 stroke-[1] transition-all duration-300 group-hover:text-white group-hover:translate-x-1 group-hover:-translate-y-1" />
                  </button>
                </div>
              </div>
            </motion.div>
            </motion.div>
          </div>

          {/* Decorative flower with subtle parallax */}
          <motion.img
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 3, delay: 1.5, ease: "easeOut" }}
            style={{ y: flowerY }}
            className="w-192 flex-none absolute -bottom-80 -left-20 pointer-events-none"
            src="https://res.cloudinary.com/subframe/image/upload/v1759047069/uploads/13740/piyoby3fy6dl77cperqk.png"
            alt=""
          />

          {/* Motif overlays for hero section - temporarily disabled due to rogue profile photo */}
          {/* {content?.motifs
            ?.filter((m) => !m.section || m.section === "hero")
            .map((m) =>
              m.x != null && m.y != null && m.widthPct != null ? (
                <MotifOverlay
                  key={m.id}
                  url={m.url}
                  x={m.x}
                  y={m.y}
                  widthPct={m.widthPct}
                  zIndex={m.zIndex}
                  anchor={m.anchor || "center"}
                />
              ) : null
            )} */}
        </div>

        {/* Company Logos - Enhanced Carousel */}
        {sectionVisibility.logos && (
          <div className="w-full">
            <LogoCarousel />
          </div>
        )}

        {/* Alternative Logo Display Options - Uncomment to use */}
        {/* <LogoGrid variant="grid" /> */}
        {/* <LogoGrid variant="bento" /> */}
        {/* <LogoGrid variant="list" /> */}

        {/* Background Image Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          viewport={{ once: true, margin: "-50px" }}
          className="flex w-full flex-col items-center justify-center gap-2 px-2 py-2"
        >
          <div className="flex h-96 w-full max-w-[1280px] flex-none flex-col items-start gap-2 rounded-lg px-6 py-2 bg-[url('https://res.cloudinary.com/subframe/image/upload/v1759069958/uploads/13740/sthrevquh56mih0uoryw.png')] bg-cover bg-no-repeat z-10 mobile:bg-[url('https://res.cloudinary.com/subframe/image/upload/v1759050549/uploads/13740/q2iaz5jubrb1altwyvix.png')] mobile:bg-cover mobile:bg-[center_right_-38rem] mobile:bg-no-repeat mobile:z-10" />
        </motion.div>

        {/* Story Section */}
        {sectionVisibility.story && (
        <div className="w-full max-w-[1280px] mx-auto px-8 mobile:px-4">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="flex w-full flex-col items-center justify-center gap-2 pt-16 pb-2 mobile:pt-16 mobile:pb-2"
        >
          <span className="text-caption font-caption text-subtext-color dark:text-neutral-500 tracking-[0.2em] transition-colors">
            MY STORY
          </span>
          <span className="text-heading-2 font-heading-2 text-neutral-900 dark:text-neutral-200 mobile:text-head-mobile mobile:font-head-mobile mobile:text-center mt-4 transition-colors">
            It started with a simple question:
          </span>
          </motion.div>
        </div>

        {/* Italic Quote */}
        <div className="w-full max-w-[1280px] mx-auto px-8 mobile:px-4">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="flex w-full flex-col items-center justify-center gap-2 pt-4 pb-2"
          >
            <span className="max-w-3xl text-heading-2 text-neutral-600 dark:text-neutral-400 text-center italic transition-colors" style={{ fontFamily: 'SpectralJF', fontStyle: 'italic' }}>
              "Why does moving money feel harder than sending an email?"
            </span>
          </motion.div>
        </div>

        {/* Story Content */}
        <div className="w-full max-w-[1280px] mx-auto px-8 mobile:px-4">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="flex w-full flex-col items-center justify-center gap-2 pt-9 pb-2 mobile:pt-9 mobile:pb-2"
          >
            <span className="max-w-3xl whitespace-pre-wrap text-body font-body text-neutral-600 dark:text-neutral-400 text-center mobile:h-auto mobile:w-full mobile:flex-none mobile:text-body-mobile mobile:font-body-mobile transition-colors">
              {content?.story?.paragraphs?.[0]
                ? content.story.paragraphs[0]
                : "Fifteen years ago, I watched my immigrant parents struggle to send money home—\ndays of waiting, excessive fees, and endless paperwork. That frustration sparked a\ncareer-long mission to rebuild financial infrastructure from first principles."}
            </span>
          </motion.div>
        </div>

        <div className="w-full max-w-[1280px] mx-auto px-8 mobile:px-4">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="flex w-full flex-col items-center justify-center gap-2 pt-9 pb-2 mobile:pt-9 mobile:pb-2"
          >
            <span className="max-w-3xl whitespace-pre-wrap text-body font-body text-neutral-600 dark:text-neutral-400 text-center mobile:text-body-mobile mobile:font-body-mobile transition-colors">
              {content?.story?.paragraphs?.[1] ? (
                content.story.paragraphs[1]
              ) : (
                <>
                  Today, as CTO at FinVerse, I lead {" "}
                  <Counter value={content?.achievements?.[0]?.metricValue ?? 150} suffix={content?.achievements?.[0]?.metricSuffix ?? "+"} />{" "}
                  engineers in architecting systems that process ${" "}
                  <Counter value={content?.achievements?.[1]?.metricValue ?? 2} suffix={content?.achievements?.[1]?.metricSuffix ?? ""} />{" "}
                  billion daily with five-nines reliability. We've reduced transaction costs by {" "}
                  <Counter value={content?.achievements?.[2]?.metricValue ?? 95} suffix={content?.achievements?.[2]?.metricSuffix ?? "%"} />
                  % and settlement times from days to milliseconds. But the numbers only tell part of the story.
                </>
              )}
            </span>
          </motion.div>
        </div>
        )}

        {/* Final Section */}
        {sectionVisibility.story && (
        <div className="w-full flex justify-center">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="flex max-w-[1280px] items-end justify-center gap-4 px-8 pt-8 pb-2 mobile:h-auto mobile:w-full mobile:max-w-[1280px] mobile:flex-none mobile:flex-col mobile:flex-nowrap mobile:items-center mobile:justify-center mobile:gap-4 mobile:px-4"
        >
          <div className="flex flex-col items-start gap-4 mobile:h-auto mobile:w-full mobile:flex-none mobile:items-center mobile:justify-start mobile:px-8 mobile:py-6">
            <img
              className="h-11 w-11 flex-none object-contain"
              src="https://res.cloudinary.com/subframe/image/upload/v1759054965/uploads/13740/kad5bgpfnc07sfij87rq.svg"
            />
            <span className="w-112 whitespace-pre-wrap text-heading-2 font-heading-2 text-neutral-600 dark:text-neutral-400 mobile:h-auto mobile:w-full mobile:flex-none mobile:text-mobile mobile:font-mobile mobile:text-center transition-colors">
              {
                "Each phase is handled by specialists who work together seamlessly, ensuring nothing falls \nthrough the cracks. "
              }
            </span>
          </div>
          <div className="flex w-80 flex-none flex-col items-start gap-4 pb-2 mobile:items-center mobile:justify-start">
            <span className="whitespace-pre-wrap text-body font-body text-neutral-600 dark:text-neutral-400 mobile:text-center transition-colors">
              {
                "What drives me is the grandmother in Lagos who can now receive remittances instantly, the entrepreneur in São Paulo who can access global markets, and the refugee in Berlin who can establish financial identity. Technology should erase borders, not create them."
              }
            </span>
            <div className="flex items-center gap-4">
              <img
                className="h-11 w-11 flex-none rounded-full object-cover"
                src="https://res.cloudinary.com/subframe/image/upload/v1711417513/shared/kwut7rhuyivweg8tmyzl.jpg"
              />
              <span className="whitespace-pre-wrap text-body font-body text-neutral-600 dark:text-neutral-400 transition-colors">
                {"Taylor Kim"}
              </span>
            </div>
          </div>
          </motion.div>
        </div>
        )}

        {/* Achievements Section - Seamless Flow */}
        {sectionVisibility.achievements && (
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 1.5, ease: "easeOut" }}
          viewport={{ once: true, margin: "-150px" }}
          className="flex w-full flex-col items-center pb-4 mobile:h-auto mobile:w-full mobile:flex-none"
        >
          <div className="flex w-full flex-col items-center gap-4 px-4 pt-16 pb-2.5 z-10">
            <div className="flex w-full max-w-[1024px] grow shrink-0 basis-0 flex-col items-start justify-center gap-4">
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 1.2, ease: "easeOut" }}
                viewport={{ once: true, margin: "-50px" }}
                className="flex flex-col items-start justify-center gap-4 pr-4"
              >
                <span className="text-caption font-caption text-subtext-color dark:text-neutral-500 tracking-[0.2em] transition-colors">
                  MY ACHIEVEMENTS
                </span>
              </motion.div>
              <div className="flex w-full grow shrink-0 basis-0 flex-col items-center justify-center gap-4">
                <div className="flex w-full grow shrink-0 basis-0 items-start gap-4">
                  {/* Dark Feature Card */}
                  <motion.div
                    initial={{ opacity: 0, y: 15 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 1.4, delay: 0.2, ease: "easeOut" }}
                    viewport={{ once: true, margin: "-100px" }}
                    whileHover={{
                      y: -4,
                      scale: 1.02,
                      transition: { duration: 0.4, ease: "easeOut" }
                    }}
                    className="group relative flex h-144 w-80 flex-none flex-col items-start gap-6 rounded-lg bg-[#0A0A09] dark:bg-gradient-to-r dark:from-[#0A0A0A] dark:via-[#0C0C0C] dark:to-[#0A0A0A] px-6 py-6 shadow-lg dark:shadow-[0_8px_32px_rgba(0,0,0,0.6)] cursor-pointer transition-all duration-500 hover:shadow-[0_20px_40px_rgba(252,54,55,0.15)] dark:hover:shadow-[0_20px_50px_rgba(252,54,55,0.2)] overflow-hidden border border-transparent hover:border-brand-primary/20"
                  >
                    {/* Background image with scale effect */}
                    <div
                      className="absolute inset-0 bg-bottom bg-contain bg-no-repeat transition-transform duration-500 ease-out group-hover:scale-110"
                      style={{
                        backgroundImage: "url('https://res.cloudinary.com/subframe/image/upload/v1759159498/uploads/13740/nw1rr4pjq2latsoufktn.png')"
                      }}
                    />
                    <div className="relative z-10 flex w-full flex-col items-start gap-6">
                      <span className="text-monospace-body font-monospace-body text-neutral-400 dark:text-neutral-500">
                        Galaxosmithkline
                      </span>
                      <div className="flex w-full flex-col items-start gap-6 pr-4 pt-4">
                        <AnimatedMetric
                          value="6+"
                          className="w-full whitespace-pre-wrap text-metric font-metric text-white dark:text-neutral-200"
                        />
                      </div>
                      <span className="whitespace-pre-wrap text-body font-body text-neutral-300 dark:text-neutral-400">
                        {
                          "Impact Reports to \nInternational Development \nOrganizations"
                        }
                      </span>
                    </div>
                  </motion.div>
                  <div className="flex grow shrink-0 basis-0 flex-col items-start gap-4 self-stretch">
                    {/* MTN Card */}
                    <motion.div
                      initial={{ opacity: 0, y: 15 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      transition={{ duration: 1.4, delay: 0.3, ease: "easeOut" }}
                      viewport={{ once: true, margin: "-100px" }}
                      whileHover={{
                        y: -2,
                        scale: 1.01,
                        transition: { duration: 0.3, ease: "easeOut" }
                      }}
                      className="group relative flex w-full grow shrink-0 basis-0 items-center justify-center gap-2 rounded-lg bg-white dark:bg-neutral-950 px-6 shadow-sm dark:shadow-[0_4px_16px_rgba(0,0,0,0.4)] cursor-pointer transition-all duration-300 hover:shadow-md dark:hover:shadow-[0_6px_20px_rgba(0,0,0,0.6)] hover:bg-neutral-50 dark:hover:bg-black overflow-hidden"
                    >
                      {/* Animated accent line */}
                      <div className="absolute top-0 left-0 right-0 h-[2px] bg-brand-primary transform scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left" />
                      <div className="flex grow shrink-0 basis-0 flex-col items-start justify-between self-stretch pr-2 pt-5 pb-6">
                        <span className="text-monospace-body font-monospace-body text-neutral-500 transition-colors duration-300 dark:group-hover:text-neutral-400">
                          MTN
                        </span>
                        <div className="flex w-full items-end justify-between">
                          <div className="flex flex-col items-start justify-end pt-4">
                            <AnimatedMetric
                              value="100%"
                              className="whitespace-pre-wrap text-metric font-metric text-neutral-950 dark:text-neutral-200 transition-all duration-500 dark:group-hover:text-transparent dark:group-hover:bg-clip-text dark:group-hover:bg-gradient-to-r dark:group-hover:from-brand-primary dark:group-hover:to-red-400"
                            />
                            <span className="whitespace-pre-wrap text-body font-body text-neutral-700 dark:text-neutral-400 transition-colors duration-300 dark:group-hover:text-neutral-300 duration-300 dark:group-hover:text-neutral-300">
                              {"Communication strategy "}
                            </span>
                          </div>
                          <span className="w-72 flex-none whitespace-pre-wrap text-body font-body text-neutral-600 dark:text-neutral-400 transition-colors duration-300 dark:group-hover:text-neutral-300">
                            {
                              "Cohesive Crisis Management Communication strategy \nsuccessfully implemented during the Covid-19 pandemic"
                            }
                          </span>
                        </div>
                      </div>
                    </motion.div>
                    <div className="flex w-full grow shrink-0 basis-0 items-start gap-4">
                      {/* Paystack Card */}
                      <motion.div
                        initial={{ opacity: 0, y: 15 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ duration: 1.4, delay: 0.4, ease: "easeOut" }}
                        viewport={{ once: true, margin: "-100px" }}
                        whileHover={{
                          y: -2,
                          scale: 1.01,
                          transition: { duration: 0.3, ease: "easeOut" }
                        }}
                        className="group relative flex grow shrink-0 basis-0 items-center justify-center gap-2 self-stretch rounded-lg bg-white dark:bg-neutral-950 px-2 py-2 shadow-sm dark:shadow-[0_4px_16px_rgba(0,0,0,0.4)] cursor-pointer transition-all duration-300 hover:shadow-md dark:hover:shadow-[0_6px_20px_rgba(0,0,0,0.6)] hover:bg-neutral-50 dark:hover:bg-black overflow-hidden"
                      >
                        {/* Animated accent line */}
                        <div className="absolute top-0 left-0 right-0 h-[2px] bg-brand-primary transform scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left" />
                        <div className="flex grow shrink-0 basis-0 flex-col items-start justify-between self-stretch pl-4 pr-2 pt-3.5 pb-6">
                          <span className="text-monospace-body font-monospace-body text-neutral-500 transition-colors duration-300 dark:group-hover:text-neutral-400">
                            Paystack
                          </span>
                          <div className="flex w-full items-end justify-between">
                            <div className="flex flex-col items-start gap-6">
                              <AnimatedMetric
                                value="140+"
                                className="whitespace-pre-wrap text-metric font-metric text-neutral-950 dark:text-neutral-200 transition-all duration-500 dark:group-hover:text-transparent dark:group-hover:bg-clip-text dark:group-hover:bg-gradient-to-r dark:group-hover:from-brand-primary dark:group-hover:to-red-400"
                              />
                              <span className="whitespace-pre-wrap text-body font-body text-neutral-700 dark:text-neutral-400 transition-colors duration-300 dark:group-hover:text-neutral-300 duration-300 dark:group-hover:text-neutral-300">
                                {"Internal \nStakeholder Updates"}
                              </span>
                            </div>
                          </div>
                        </div>
                      </motion.div>

                      {/* Globacom Card */}
                      <motion.div
                        initial={{ opacity: 0, y: 15 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ duration: 1.4, delay: 0.5, ease: "easeOut" }}
                        viewport={{ once: true, margin: "-100px" }}
                        whileHover={{
                          y: -2,
                          scale: 1.01,
                          transition: { duration: 0.3, ease: "easeOut" }
                        }}
                        className="group relative flex grow shrink-0 basis-0 items-center justify-center gap-2 self-stretch rounded-lg bg-white dark:bg-neutral-950 px-2 py-2 shadow-sm dark:shadow-[0_4px_16px_rgba(0,0,0,0.4)] cursor-pointer transition-all duration-300 hover:shadow-md dark:hover:shadow-[0_6px_20px_rgba(0,0,0,0.6)] hover:bg-neutral-50 dark:hover:bg-black overflow-hidden"
                      >
                        {/* Animated accent line */}
                        <div className="absolute top-0 left-0 right-0 h-[2px] bg-brand-primary transform scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left" />
                        <div className="flex grow shrink-0 basis-0 flex-col items-start justify-between self-stretch pl-4 pr-2 pt-3.5 pb-6">
                          <span className="text-monospace-body font-monospace-body text-neutral-500 transition-colors duration-300 dark:group-hover:text-neutral-400">
                            Globacom
                          </span>
                          <div className="flex w-full items-end justify-between">
                            <div className="flex flex-col items-start gap-6">
                              <AnimatedMetric
                                value="$5M+"
                                className="whitespace-pre-wrap text-metric font-metric text-neutral-950 dark:text-neutral-200 transition-all duration-500 dark:group-hover:text-transparent dark:group-hover:bg-clip-text dark:group-hover:bg-gradient-to-r dark:group-hover:from-brand-primary dark:group-hover:to-red-400"
                              />
                              <span className="whitespace-pre-wrap text-body font-body text-neutral-700 dark:text-neutral-400 transition-colors duration-300 dark:group-hover:text-neutral-300 duration-300 dark:group-hover:text-neutral-300">
                                {"Change Management \nCommunications Strategies"}
                              </span>
                            </div>
                          </div>
                        </div>
                      </motion.div>
                    </div>
                  </div>
                </div>
                {/* Heritage Foundation Card - Full Width */}
                <motion.div
                  initial={{ opacity: 0, y: 15 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 1.4, delay: 0.6, ease: "easeOut" }}
                  viewport={{ once: true, margin: "-100px" }}
                  whileHover={{
                    y: -3,
                    scale: 1.02,
                    transition: { duration: 0.4, ease: "easeOut" }
                  }}
                  className="group relative flex w-full min-h-[200px] items-center justify-center gap-2 rounded-lg bg-white dark:bg-neutral-950 px-6 py-6 shadow-sm dark:shadow-[0_4px_16px_rgba(0,0,0,0.4)] cursor-pointer transition-all duration-500 hover:shadow-md dark:hover:shadow-[0_6px_20px_rgba(0,0,0,0.6)] hover:bg-neutral-50 dark:hover:bg-black overflow-hidden"
                >
                  {/* Background image with scale effect */}
                  <div
                    className="absolute inset-0 transition-all duration-500 ease-out opacity-20 dark:opacity-30 dark:invert dark:brightness-75 group-hover:scale-105 group-hover:opacity-100 group-hover:dark:brightness-100 group-hover:dark:invert"
                    style={{
                      backgroundImage: "url('https://res.cloudinary.com/subframe/image/upload/v1759169292/uploads/13740/jynn7nrfaduuni308bpo.png')",
                      backgroundPosition: "right -18rem",
                      backgroundSize: "500px",
                      backgroundRepeat: "no-repeat"
                    }}
                  />
                  <div className="relative z-10 flex w-full flex-col items-start gap-6 px-2 py-2">
                    <span className="text-monospace-body font-monospace-body text-neutral-500 transition-colors duration-300 dark:group-hover:text-neutral-400">
                      Heritage Foundation
                    </span>
                    <div className="flex w-full items-end justify-between gap-8">
                      <div className="flex flex-col items-start justify-end">
                        <AnimatedMetric
                          value="$21M"
                          className="whitespace-pre-wrap text-metric font-metric text-neutral-950 dark:text-neutral-200 transition-all duration-500 dark:group-hover:text-transparent dark:group-hover:bg-clip-text dark:group-hover:bg-gradient-to-r dark:group-hover:from-brand-primary dark:group-hover:to-red-400"
                        />
                        <span className="whitespace-pre-wrap text-body font-body text-neutral-700 dark:text-neutral-400 transition-colors duration-300 dark:group-hover:text-neutral-300 duration-300 dark:group-hover:text-neutral-300">
                          {"Communication strategy "}
                        </span>
                      </div>
                      <span className="max-w-md whitespace-pre-wrap text-body font-body text-neutral-600 dark:text-neutral-400 transition-colors duration-300 dark:group-hover:text-neutral-300">
                        {
                          "Cohesive Crisis Management Communication strategy \nsuccessfully implemented during the Covid-19 pandemic"
                        }
                      </span>
                    </div>
                  </div>
                </motion.div>
              </div>
            </div>

            {/* Work Experience Timeline - Autoplay with Hover */}
            {sectionVisibility.experience && (
              <div className="rounded-xl mt-8 py-4 w-full h-auto">
                <TimelineAutoplay data={workExperienceData} />
              </div>
            )}

          </div>
        </motion.div>
        )}

        {/* Career Achievements Section */}
        {sectionVisibility.achievements && (
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 1.5, ease: "easeOut" }}
          viewport={{ once: true, margin: "-150px" }}
          className="achievements-section flex w-full flex-col items-center pb-16 mobile:h-auto mobile:w-full mobile:flex-none bg-white/40 dark:bg-white/[0.02]"
        >
          <div className="flex w-full flex-col items-center gap-4 px-4 pt-4 pb-2.5 z-10">
            <div className="flex w-full max-w-[1024px] grow shrink-0 basis-0 flex-col items-start justify-center gap-4">
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 1.2, ease: "easeOut" }}
                viewport={{ once: true, margin: "-50px" }}
                className="flex flex-col items-start justify-center gap-4 pr-4"
              >
                <span className="text-caption font-caption text-subtext-color dark:text-neutral-500 tracking-[0.2em] transition-colors">
                  CAREER ACHIEVEMENTS
                </span>
              </motion.div>

              {/* Responsive Grid Container */}
              <div className="flex w-full flex-col gap-4">
                {/* Black Featured Card - Full Width on Top */}
                <motion.div
                  initial={{ opacity: 0, y: 15 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 1.4, delay: 0.2, ease: "easeOut" }}
                  viewport={{ once: true, margin: "-100px" }}
                  whileHover={{
                    y: -4,
                    scale: 1.02,
                    transition: { duration: 0.4, ease: "easeOut" }
                  }}
                  className="group relative flex w-full min-h-[200px] items-center justify-center rounded-lg bg-black px-6 py-6 shadow-lg dark:shadow-[0_8px_32px_rgba(0,0,0,0.6)] cursor-pointer transition-all duration-500 hover:shadow-[0_20px_40px_rgba(252,54,55,0.15)] dark:hover:shadow-[0_20px_50px_rgba(252,54,55,0.2)] overflow-hidden border border-transparent hover:border-brand-primary/20"
                >
                  {/* Background Image */}
                  <div
                    className="absolute inset-0 opacity-[0.86] dark:opacity-[0.5] transition-all duration-500 ease-out group-hover:scale-110"
                    style={{
                      backgroundImage: "url('https://res.cloudinary.com/subframe/image/upload/v1759317254/uploads/13740/a6uwjiszy3a9whqmaabp.png')",
                      backgroundPosition: "center bottom -200px",
                      backgroundSize: "460px",
                      backgroundRepeat: "no-repeat"
                    }}
                  />
                  <div className="relative z-10 flex w-full flex-col items-start gap-4">
                    <span className="text-monospace-body font-monospace-body text-neutral-500 transition-colors duration-300 dark:group-hover:text-neutral-400">
                      Galaxosmithkline
                    </span>
                    <div className="flex w-full items-end justify-between">
                      <div className="flex flex-col items-start gap-1">
                        <AnimatedMetric
                          value="$21M"
                          className="whitespace-pre-wrap text-metric font-metric text-white"
                        />
                        <span className="whitespace-pre-wrap text-body font-body text-neutral-300 transition-colors duration-300 group-hover:text-neutral-200">
                          {"Communication strategy"}
                        </span>
                      </div>
                      <span className="max-w-md text-right whitespace-pre-wrap text-body font-body text-neutral-400 transition-colors duration-300 group-hover:text-neutral-300">
                        {"Impact Reports to International\nDevelopment Organizations"}
                      </span>
                    </div>
                  </div>
                </motion.div>

                {/* Other Cards Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-4 w-full">

                  {/* Paystack Card */}
                  <motion.div
                    initial={{ opacity: 0, y: 15 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 1.4, delay: 0.3, ease: "easeOut" }}
                    viewport={{ once: true, margin: "-100px" }}
                    whileHover={{
                      y: -2,
                      scale: 1.01,
                      transition: { duration: 0.3, ease: "easeOut" }
                    }}
                    className="group relative flex min-h-[200px] flex-col items-start justify-between rounded-lg bg-white dark:bg-neutral-950 px-6 py-6 shadow-sm dark:shadow-[0_4px_16px_rgba(0,0,0,0.4)] cursor-pointer transition-all duration-300 hover:shadow-md dark:hover:shadow-[0_6px_20px_rgba(0,0,0,0.6)] hover:bg-neutral-50 dark:hover:bg-black overflow-hidden"
                  >
                    {/* Animated accent line */}
                    <div className="absolute top-0 left-0 right-0 h-[2px] bg-brand-primary transform scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left" />
                    <span className="text-monospace-body font-monospace-body text-neutral-500 transition-colors duration-300 dark:group-hover:text-neutral-400">
                      Paystack
                    </span>
                    <div className="flex flex-col items-start gap-2 pt-4">
                      <AnimatedMetric
                        value="140+"
                        className="whitespace-pre-wrap text-metric font-metric text-neutral-950 dark:text-neutral-200 transition-all duration-500 dark:group-hover:text-transparent dark:group-hover:bg-clip-text dark:group-hover:bg-gradient-to-r dark:group-hover:from-brand-primary dark:group-hover:to-red-400"
                      />
                      <span className="whitespace-pre-wrap text-body font-body text-neutral-700 dark:text-neutral-400 transition-colors duration-300 dark:group-hover:text-neutral-300">
                        {"Internal Stakeholder\nUpdates"}
                      </span>
                    </div>
                  </motion.div>

                  {/* Globacom Card */}
                  <motion.div
                    initial={{ opacity: 0, y: 15 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 1.4, delay: 0.4, ease: "easeOut" }}
                    viewport={{ once: true, margin: "-100px" }}
                    whileHover={{
                      y: -2,
                      scale: 1.01,
                      transition: { duration: 0.3, ease: "easeOut" }
                    }}
                    className="group relative flex min-h-[200px] flex-col items-start justify-between rounded-lg bg-white dark:bg-neutral-950 px-6 py-6 shadow-sm dark:shadow-[0_4px_16px_rgba(0,0,0,0.4)] cursor-pointer transition-all duration-300 hover:shadow-md dark:hover:shadow-[0_6px_20px_rgba(0,0,0,0.6)] hover:bg-neutral-50 dark:hover:bg-black overflow-hidden"
                  >
                    {/* Animated accent line */}
                    <div className="absolute top-0 left-0 right-0 h-[2px] bg-brand-primary transform scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left" />
                    <span className="text-monospace-body font-monospace-body text-neutral-500 transition-colors duration-300 dark:group-hover:text-neutral-400">
                      Globacom
                    </span>
                    <div className="flex flex-col items-start gap-2 pt-4">
                      <AnimatedMetric
                        value="$5M+"
                        className="whitespace-pre-wrap text-metric font-metric text-neutral-950 dark:text-neutral-200 transition-all duration-500 dark:group-hover:text-transparent dark:group-hover:bg-clip-text dark:group-hover:bg-gradient-to-r dark:group-hover:from-brand-primary dark:group-hover:to-red-400"
                      />
                      <span className="whitespace-pre-wrap text-body font-body text-neutral-700 dark:text-neutral-400 transition-colors duration-300 dark:group-hover:text-neutral-300">
                        {"Change Management\nCommunications"}
                      </span>
                    </div>
                  </motion.div>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
        )}

        {/* Skillsets Section */}
        {sectionVisibility.skills && (
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 1.5, ease: "easeOut" }}
          viewport={{ once: true, margin: "-150px" }}
          className="flex w-full flex-col items-center mobile:h-auto mobile:w-full"
        >
          <div className="relative flex w-full flex-col items-center pb-12 pt-16 mobile:h-auto mobile:w-full mobile:flex-none">
            <div className="flex w-full flex-col items-center justify-center gap-4 px-4 pb-2.5 relative z-10">
              <div className="flex w-full max-w-[1024px] flex-col items-start justify-center gap-4">
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 1.2, ease: "easeOut" }}
                  viewport={{ once: true, margin: "-50px" }}
                  className="flex flex-col items-start justify-center gap-4 pr-4"
                >
                  <span className="text-caption font-caption text-subtext-color dark:text-neutral-500 tracking-[0.2em] transition-colors">
                    SKILLSETS
                  </span>
                </motion.div>

                <SkillsetsInteractive />
              </div>
            </div>

            {/* Background decoration */}
            <div
              className="absolute -right-64 -top-32 w-[750px] h-[750px] opacity-25 dark:opacity-10 dark:invert dark:brightness-200 transform -rotate-[45deg] transition-all duration-500"
              style={{
                backgroundImage: "url('https://res.cloudinary.com/subframe/image/upload/v1759355467/uploads/13740/jnyjx78menn5b6gre29e.svg')",
                backgroundPosition: "center",
                backgroundSize: "contain",
                backgroundRepeat: "no-repeat"
              }}
            />
          </div>
        </motion.div>
        )}

        {/* Testimonials Section */}
        {showTestimonials && <TestimonialsHorizontal />}

        {/* Education Section */}
        {showEducation && <Education />}

        {/* Certifications Section */}
        {showCertifications && <Certifications />}

        {/* Contact Section */}
        {sectionVisibility.contact && <Contact />}
      </div>

      {/* Footer */}
      <Footer />
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

export default App;
