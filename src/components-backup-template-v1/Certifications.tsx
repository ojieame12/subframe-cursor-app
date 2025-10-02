"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { FeatherChevronLeft, FeatherChevronRight } from "@subframe/core";

interface Certification {
  id: string;
  name: string;
  description: string;
  logo: string;
  additionalInfo?: string;
  assessment?: string;
}

const certifications: Certification[][] = [
  [
    {
      id: "gdpr",
      name: "General Data Protection\nRegulation",
      description: "GDPR",
      logo: "https://res.cloudinary.com/subframe/image/upload/v1759401636/uploads/13740/x07mbrpg6c4lgez9zomy.svg"
    },
    {
      id: "ccpa",
      name: "California Consumer\nPrivacy Act",
      description: "CCPA",
      logo: "https://res.cloudinary.com/subframe/image/upload/v1759401636/uploads/13740/kv5lkxmtfeoaxbsrumdo.svg"
    },
    {
      id: "iso27001",
      name: "Information Security\nManagement System\n(ISMS)",
      description: "ISO 27001",
      logo: "https://res.cloudinary.com/subframe/image/upload/v1759401636/uploads/13740/bed564b4ybf3p07thmbk.svg"
    },
    {
      id: "ky3p",
      name: "This is not a S&P Global KY3P®\nendorsement of the company or its subsidiary services",
      description: "KY3P®",
      logo: "https://res.cloudinary.com/subframe/image/upload/v1759401636/uploads/13740/ummlg5ii3rhccyrffei4.svg",
      assessment: "Assessed by KY3P® 2024"
    }
  ],
  [
    {
      id: "soc2",
      name: "Service Organization\nControl 2 Type II",
      description: "SOC 2",
      logo: "https://res.cloudinary.com/subframe/image/upload/v1759401636/uploads/13740/bed564b4ybf3p07thmbk.svg"
    },
    {
      id: "hipaa",
      name: "Health Insurance Portability\nand Accountability Act",
      description: "HIPAA",
      logo: "https://res.cloudinary.com/subframe/image/upload/v1759401636/uploads/13740/x07mbrpg6c4lgez9zomy.svg"
    },
    {
      id: "pci",
      name: "Payment Card Industry\nData Security Standard",
      description: "PCI DSS",
      logo: "https://res.cloudinary.com/subframe/image/upload/v1759401636/uploads/13740/kv5lkxmtfeoaxbsrumdo.svg"
    },
    {
      id: "ms365",
      name: "Microsoft 365\nCompliance Certified",
      description: "MS 365",
      logo: "https://res.cloudinary.com/subframe/image/upload/v1759401636/uploads/13740/ummlg5ii3rhccyrffei4.svg"
    }
  ]
];

export function Certifications() {
  const [currentPage, setCurrentPage] = useState(0);

  const nextPage = () => {
    setCurrentPage((prev) => (prev + 1) % certifications.length);
  };

  const prevPage = () => {
    setCurrentPage((prev) => (prev - 1 + certifications.length) % certifications.length);
  };

  return (
    <div className="flex w-full flex-col items-center pt-2 pb-8 mobile:pt-1 mobile:pb-6">
      <div className="flex w-[99.5%] max-w-[1600px] flex-col items-center py-16 mobile:py-12 relative overflow-visible bg-black rounded-2xl">
      {/* Background Pattern - Geometric */}
      <div
        className="absolute inset-0 opacity-[0.05] pointer-events-none"
        style={{
          backgroundImage: `url('data:image/svg+xml,%3Csvg width="60" height="60" viewBox="0 0 60 60" xmlns="http://www.w3.org/2000/svg"%3E%3Cg fill="none" fill-rule="evenodd"%3E%3Cg fill="%23FFFFFF" fill-opacity="1"%3E%3Cpath d="M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z"/%3E%3C/g%3E%3C/g%3E%3C/svg%3E')`,
          backgroundSize: '60px 60px',
          backgroundRepeat: 'repeat'
        }}
      />
      {/* Background Professional Woman Image */}
      <div
        className="absolute inset-0 pointer-events-none opacity-[0.5] dark:opacity-[0.35]"
        style={{
          backgroundImage: `url('/professional-woman-black.png')`,
          backgroundPosition: 'right -100px bottom -50px',
          backgroundSize: '600px',
          backgroundRepeat: 'no-repeat'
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
                  <span className="whitespace-pre-wrap text-metric font-metric text-white">
                    {"Certifications & Attestations"}
                  </span>
                </motion.div>
                <motion.div
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.7, delay: 0.15, ease: "easeOut" }}
                  viewport={{ once: true, margin: "-100px" }}
                  className="flex items-end justify-between pb-2.5"
                >
                  <p className="w-full mobile:w-full max-w-sm whitespace-pre-wrap text-body font-body text-neutral-400">
                    {"We maintain active SOC 2 Type 2, ISO 27001, and Microsoft 365 certifications and comply with GDPR and CCPA regulations."}
                  </p>
                </motion.div>
              </div>

              {/* Certifications Grid */}
              <div className="flex w-full flex-col items-start gap-6">
                <motion.div
                  key={currentPage}
                  initial={{ opacity: 0, x: 100 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -100 }}
                  transition={{ duration: 0.5, type: "spring", stiffness: 300, damping: 30 }}
                  className="grid grid-cols-4 mobile:grid-cols-2 gap-4 w-full"
                >
                  {certifications[currentPage].map((cert, index) => (
                    <motion.div
                      key={cert.id}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: index * 0.1 }}
                      whileHover={{
                        y: -4,
                        transition: { duration: 0.3, ease: "easeOut" }
                      }}
                      className="group relative flex h-56 mobile:h-48 items-center justify-center gap-2 rounded-lg bg-neutral-950 border border-neutral-800 px-6 py-6 shadow-[0_10px_40px_-15px_rgba(0,0,0,0.4)] cursor-pointer transition-all duration-500 hover:shadow-[0_20px_60px_-15px_rgba(0,0,0,0.5)] hover:border-neutral-700 overflow-hidden"
                    >
                      {/* Top border line animation */}
                      <div className="absolute top-0 left-0 right-0 h-[2px] bg-brand-primary transform scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left" />

                      <div className="flex flex-col items-start justify-between h-full w-full relative">
                        <img
                          className="h-11 mobile:h-9 flex-none object-contain invert opacity-80 transition-all duration-300 group-hover:opacity-100"
                          src={cert.logo}
                          alt={cert.description}
                        />
                        <div className="flex flex-col items-start gap-2">
                          {cert.assessment && (
                            <span className="whitespace-pre-wrap text-caption-bold font-caption-bold text-neutral-300 transition-colors duration-300 group-hover:text-brand-primary">
                              {cert.assessment}
                            </span>
                          )}
                          <span className="whitespace-pre-wrap text-[13px] mobile:text-[11px] leading-tight text-neutral-400 transition-colors duration-300 group-hover:text-neutral-300">
                            {cert.name}
                          </span>
                        </div>
                      </div>
                    </motion.div>
                  ))}
                </motion.div>

                {/* Navigation */}
                <div className="flex w-full items-center gap-2">
                  <div className="flex h-px grow shrink-0 basis-0 items-center gap-2 bg-neutral-800" />
                  <button
                    onClick={prevPage}
                    className="flex h-12 w-12 flex-none items-center justify-center gap-2 border border-solid transition-all duration-300 border-neutral-700 hover:border-brand-primary hover:bg-neutral-900"
                    aria-label="Previous certifications"
                  >
                    <FeatherChevronLeft className="text-body font-body text-neutral-300" />
                  </button>
                  <button
                    onClick={nextPage}
                    className="flex h-12 w-12 flex-none items-center justify-center gap-2 border border-solid transition-all duration-300 border-neutral-700 hover:border-brand-primary hover:bg-neutral-900"
                    aria-label="Next certifications"
                  >
                    <FeatherChevronRight className="text-body font-body text-neutral-300" />
                  </button>
                </div>
              </div>
            </div>
        </div>
      </div>
      </div>
    </div>
  );
}