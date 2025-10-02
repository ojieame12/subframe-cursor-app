"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { Button } from "@/ui/components/Button";
import { TextArea } from "@/ui/components/TextArea";
import { TextField } from "@/ui/components/TextField";
import { FeatherArrowUpRight } from "@subframe/core";
import { FeatherCalendar } from "@subframe/core";

export function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: ""
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Handle form submission logic here
    console.log("Form submitted:", formData);
  };

  return (
    <div className="flex w-full flex-col items-center pb-16 mobile:pb-12 relative overflow-visible">
      {/* Background Pattern - subtle on bottom left */}
      <div
        className="absolute -inset-40 opacity-[0.08] dark:opacity-[0.04] dark:invert pointer-events-none"
        style={{
          backgroundImage: `url('https://res.cloudinary.com/subframe/image/upload/v1759405937/uploads/13740/gh2qcohkcgmnqupjcwei.svg')`,
          backgroundPosition: 'left -50px bottom -100px',
          backgroundSize: '700px',
          backgroundRepeat: 'no-repeat',
          transform: 'rotate(25deg)'
        }}
      />

      <div className="flex w-full flex-col items-center gap-4 px-4 mobile:px-3 pt-4 pb-2.5 relative z-10">
        <div className="flex w-full max-w-[1024px] flex-col items-start justify-center gap-8">

          {/* Header Section */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: "easeOut" }}
            viewport={{ once: true, margin: "-100px" }}
            className="flex flex-col items-start gap-4 w-full mb-8"
          >
            <span className="whitespace-pre-wrap text-metric font-metric text-neutral-950 dark:text-white">
              Contact Me
            </span>
          </motion.div>

          {/* Contact Form Section */}
          <div className="flex w-full items-start gap-16 mobile:flex-col mobile:gap-8">
            {/* Left side - description and info */}
            <div className="flex flex-col items-start gap-8 w-[400px] mobile:w-full">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.2, ease: "easeOut" }}
                viewport={{ once: true, margin: "-50px" }}
                className="flex flex-col items-start gap-4"
              >
                <p className="whitespace-pre-wrap text-body font-body text-neutral-600 dark:text-neutral-400">
                  {"Let's discuss how strategic communications can transform your organization. Schedule a consultation to explore tailored solutions for your unique challenges."}
                </p>
              </motion.div>

              {/* Contact Info */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.3, ease: "easeOut" }}
                viewport={{ once: true, margin: "-50px" }}
                className="flex flex-col gap-3 w-full"
              >
                <div className="flex flex-col gap-1">
                  <span className="text-caption font-caption text-neutral-500 dark:text-neutral-400 uppercase tracking-wider">Email</span>
                  <span className="text-body font-body text-neutral-700 dark:text-neutral-300">contact@example.com</span>
                </div>
                <div className="flex flex-col gap-1">
                  <span className="text-caption font-caption text-neutral-500 dark:text-neutral-400 uppercase tracking-wider">Location</span>
                  <span className="text-body font-body text-neutral-700 dark:text-neutral-300">San Francisco, CA</span>
                </div>
              </motion.div>
            </div>

            {/* Right side - Form */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4, ease: "easeOut" }}
              viewport={{ once: true, margin: "-50px" }}
              className="flex grow flex-col items-start gap-6"
            >
              <form onSubmit={handleSubmit} className="w-full flex flex-col gap-6">
                <TextField
                  className="h-auto w-full flex-none"
                  label=""
                  helpText=""
                >
                  <TextField.Input
                    placeholder="Your Name"
                    value={formData.name}
                    onChange={(event: React.ChangeEvent<HTMLInputElement>) => {
                      setFormData({ ...formData, name: event.target.value });
                    }}
                    className="bg-transparent border-neutral-200 dark:border-neutral-800 focus:border-brand-primary focus:bg-neutral-50 dark:focus:bg-neutral-900/50 text-sm text-neutral-700 dark:text-neutral-300 placeholder:font-['Geist'] placeholder:text-sm placeholder:text-neutral-400 dark:placeholder:text-neutral-600 transition-colors"
                  />
                </TextField>

                <TextField
                  className="h-auto w-full flex-none"
                  label=""
                  helpText=""
                >
                  <TextField.Input
                    placeholder="Email Address"
                    type="email"
                    value={formData.email}
                    onChange={(event: React.ChangeEvent<HTMLInputElement>) => {
                      setFormData({ ...formData, email: event.target.value });
                    }}
                    className="bg-transparent border-neutral-200 dark:border-neutral-800 focus:border-brand-primary focus:bg-neutral-50 dark:focus:bg-neutral-900/50 text-sm text-neutral-700 dark:text-neutral-300 placeholder:font-['Geist'] placeholder:text-sm placeholder:text-neutral-400 dark:placeholder:text-neutral-600 transition-colors"
                  />
                </TextField>

                <TextArea
                  className="h-auto w-full flex-none"
                  label=""
                  helpText=""
                >
                  <TextArea.Input
                    className="h-auto min-h-[160px] w-full flex-none bg-transparent border-neutral-200 dark:border-neutral-800 focus:border-brand-primary focus:bg-neutral-50 dark:focus:bg-neutral-900/50 text-sm text-neutral-700 dark:text-neutral-300 placeholder:font-['Geist'] placeholder:text-sm placeholder:text-neutral-400 dark:placeholder:text-neutral-600 transition-colors"
                    placeholder="Tell me about your project or inquiry..."
                    value={formData.message}
                    onChange={(event: React.ChangeEvent<HTMLTextAreaElement>) => {
                      setFormData({ ...formData, message: event.target.value });
                    }}
                  />
                </TextArea>

                <button
                  className="relative flex items-center justify-center gap-4 px-10 py-3 w-full bg-neutral-900 dark:bg-black text-white transition-all duration-300 shadow-lg dark:shadow-[0_8px_24px_rgba(0,0,0,0.8)] text-sm font-caption overflow-hidden group"
                  onClick={(event: React.MouseEvent<HTMLButtonElement>) => {}}
                  type="submit"
                >
                  <div className="absolute bottom-0 left-0 right-0 h-1 dark:h-0.5 bg-brand-primary transition-all duration-300 ease-out group-hover:h-full" />
                  <span className="relative z-10 transition-all duration-300 group-hover:text-white">Send Message</span>
                  <FeatherArrowUpRight className="relative z-10 w-5 h-5 stroke-[1] text-white transition-all duration-300 group-hover:translate-x-1 group-hover:-translate-y-1" />
                </button>
              </form>
            </motion.div>
          </div>
        </div>
      </div>
    </div>
  );
}