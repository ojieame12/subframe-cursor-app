"use client";

import React from "react";
import { motion } from "framer-motion";
import {
  FeatherArrowUpRight
} from "@subframe/core";

export function Footer() {
  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  const currentYear = new Date().getFullYear();

  return (
    <footer className="w-full bg-black dark:bg-neutral-950 border-t border-neutral-800 dark:border-neutral-900 mt-20">
      <div className="max-w-[1280px] mx-auto px-8 mobile:px-4 py-16 mobile:py-12">
        <div className="flex mobile:flex-col gap-12 mobile:gap-8">

          {/* Logo and Description */}
          <div className="flex-1 mobile:w-full">
            <div className="flex items-center gap-3 mb-6">
              <span className="text-[24px] font-logo-blesson text-white">
                Favour
              </span>
            </div>
            <p className="text-body font-body text-neutral-400 mb-6 max-w-[280px]">
              Strategic communications professional transforming organizational narratives through data-driven insights and creative excellence.
            </p>

            {/* Social Links */}
            <div className="flex gap-4">
              <a
                href="https://linkedin.com"
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center gap-2 text-caption font-caption text-neutral-400 hover:text-white transition-colors"
              >
                LinkedIn
                <FeatherArrowUpRight className="w-4 h-4 opacity-0 group-hover:opacity-100 transition-all duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center gap-2 text-caption font-caption text-neutral-400 hover:text-white transition-colors"
              >
                Instagram
                <FeatherArrowUpRight className="w-4 h-4 opacity-0 group-hover:opacity-100 transition-all duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>
            </div>
          </div>

          {/* Right side - Navigation and Contact */}
          <div className="flex gap-12 mobile:gap-8 mobile:flex-col mobile:w-full">
            {/* Navigation */}
            <div>
              <h3 className="text-caption font-caption text-neutral-500 uppercase tracking-wider mb-4">
                Navigation
              </h3>
              <ul className="space-y-3">
                <li>
                  <button
                    onClick={() => {
                      window.scrollTo({ top: 0, behavior: 'smooth' });
                    }}
                    className="text-body font-body text-neutral-400 hover:text-white transition-colors"
                  >
                    Home
                  </button>
                </li>
                <li>
                  <button
                    onClick={() => {
                      const element = document.querySelector('.work-experience-section');
                      if (element) element.scrollIntoView({ behavior: 'smooth' });
                    }}
                    className="text-body font-body text-neutral-400 hover:text-white transition-colors"
                  >
                    Experience
                  </button>
                </li>
                <li>
                  <button
                    onClick={() => {
                      const element = document.querySelector('.skillsets-section');
                      if (element) element.scrollIntoView({ behavior: 'smooth' });
                    }}
                    className="text-body font-body text-neutral-400 hover:text-white transition-colors"
                  >
                    Skillsets
                  </button>
                </li>
                <li>
                  <button
                    onClick={() => {
                      const element = document.querySelector('.achievements-section');
                      if (element) element.scrollIntoView({ behavior: 'smooth' });
                    }}
                    className="text-body font-body text-neutral-400 hover:text-white transition-colors"
                  >
                    Achievements
                  </button>
                </li>
                <li>
                  <button
                    onClick={() => {
                      const element = document.querySelector('.testimonials-section');
                      if (element) element.scrollIntoView({ behavior: 'smooth' });
                    }}
                    className="text-body font-body text-neutral-400 hover:text-white transition-colors"
                  >
                    Testimonials
                  </button>
                </li>
              </ul>
            </div>

            {/* Contact */}
            <div>
              <h3 className="text-caption font-caption text-neutral-500 uppercase tracking-wider mb-4">
                Contact
              </h3>
              <ul className="space-y-3">
                <li>
                  <span className="text-body font-body text-neutral-400">
                    contact@example.com
                  </span>
                </li>
                <li>
                  <span className="text-body font-body text-neutral-400">
                    San Francisco, CA
                  </span>
                </li>
                <li>
                  <button
                    onClick={() => {
                      const element = document.querySelector('.contact-section');
                      if (element) element.scrollIntoView({ behavior: 'smooth' });
                    }}
                    className="text-body font-body text-brand-primary hover:text-white transition-all"
                  >
                    Get in Touch
                  </button>
                </li>
              </ul>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-12 pt-8 border-t border-neutral-200 dark:border-neutral-800">
          <div className="flex justify-between items-center mobile:flex-col mobile:gap-4">
            <span className="text-caption font-caption text-neutral-500 dark:text-neutral-400">
              © {currentYear} Ojieame. All rights reserved.
            </span>
            <div className="flex gap-6">
              <button className="text-caption font-caption text-neutral-500 dark:text-neutral-400 hover:text-brand-primary transition-colors">
                Privacy Policy
              </button>
              <button className="text-caption font-caption text-neutral-500 dark:text-neutral-400 hover:text-brand-primary transition-colors">
                Terms of Service
              </button>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}