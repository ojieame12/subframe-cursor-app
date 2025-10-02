"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

interface Persona {
  id: string;
  role: string;
  name: string;
  title: string;
  company: string;
  companyLogo?: string;
  image: string;
  quote: string;
  color: string;
}

const personas: Persona[] = [
  {
    id: "executives",
    role: "Executives",
    name: "Sarah Mitchell",
    title: "CEO",
    company: "TechVentures",
    image: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=400&h=400&fit=crop",
    quote: "The strategic communications framework transformed our investor relations and board presentations. We've seen a 200% increase in stakeholder confidence and engagement metrics across all channels.",
    color: "from-pink-400 to-purple-400"
  },
  {
    id: "hr-leaders",
    role: "HR Leaders",
    name: "Priya Patel",
    title: "Chief People Officer",
    company: "GlobalTech",
    image: "https://images.unsplash.com/photo-1580489944761-15a19d654956?w=400&h=400&fit=crop",
    quote: "This has been central to our performance and career development initiatives — whether for quarterly reviews or growth conversations, the insights help managers support their teams and empower employees to focus on what matters most.",
    color: "from-teal-400 to-green-400"
  },
  {
    id: "managers",
    role: "Managers",
    name: "Emily Chen",
    title: "Engineering Manager",
    company: "InnovateCo",
    image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=400&h=400&fit=crop",
    quote: "The crisis management protocols and communication strategies have been invaluable. During critical moments, having a clear framework helped us maintain team morale and deliver results under pressure.",
    color: "from-blue-400 to-indigo-400"
  },
  {
    id: "employees",
    role: "Team Members",
    name: "David Kim",
    title: "Senior Developer",
    company: "StartupHub",
    image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=400&fit=crop",
    quote: "The clarity in communication and well-structured processes have made my work more meaningful. I can focus on delivering quality results knowing that our leadership has a solid strategic foundation.",
    color: "from-purple-400 to-pink-400"
  }
];

export function TestimonialsPersona() {
  const [activePersona, setActivePersona] = useState<string>("hr-leaders");
  const [hoveredPersona, setHoveredPersona] = useState<string | null>(null);

  const displayedPersona = hoveredPersona || activePersona;
  const currentPersona = personas.find(p => p.id === displayedPersona) || personas[1];

  return (
    <div className="relative w-full py-20 mobile:py-12 overflow-hidden">
      <div className="max-w-[1280px] mx-auto px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-4"
        >
          <h2 className="text-[48px] leading-tight font-heading text-neutral-900 dark:text-white mobile:text-[32px]">
            Built to power your entire workplace
          </h2>
        </motion.div>

        {/* Personas Grid */}
        <div className="grid grid-cols-4 gap-6 mb-12 mobile:grid-cols-2 mobile:gap-4">
          {personas.map((persona, index) => (
            <motion.div
              key={persona.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1, duration: 0.5 }}
              viewport={{ once: true }}
              className="relative cursor-pointer group"
              onClick={() => setActivePersona(persona.id)}
              onMouseEnter={() => setHoveredPersona(persona.id)}
              onMouseLeave={() => setHoveredPersona(null)}
            >
              {/* Profile Card */}
              <div className={`relative overflow-hidden rounded-2xl transition-all duration-300 ${
                displayedPersona === persona.id ? 'scale-105 shadow-xl' : 'hover:scale-102'
              }`}>
                {/* Gradient Background */}
                <div className={`absolute inset-0 bg-gradient-to-br ${persona.color} opacity-80`} />

                {/* Profile Image */}
                <div className="relative p-4">
                  <img
                    src={persona.image}
                    alt={persona.name}
                    className="w-full h-48 object-cover rounded-lg mobile:h-32"
                  />

                  {/* Company Badge */}
                  <div className="absolute bottom-6 left-6 bg-white dark:bg-black rounded-lg p-2 shadow-lg">
                    <span className="text-[20px] font-bold text-neutral-800 dark:text-white">
                      {persona.company.slice(0, 1)}
                    </span>
                  </div>
                </div>
              </div>

              {/* Role Label */}
              <p className="mt-3 text-center text-body font-medium text-neutral-700 dark:text-neutral-300 transition-colors">
                {persona.role}
              </p>
            </motion.div>
          ))}
        </div>

        {/* Featured Quote Section */}
        <AnimatePresence mode="wait">
          <motion.div
            key={currentPersona.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.4 }}
            className="relative"
          >
            <div className="bg-gradient-to-r from-teal-900 to-teal-800 dark:from-teal-950 dark:to-teal-900 rounded-3xl p-12 mobile:p-8">
              <div className="max-w-4xl">
                {/* Quote */}
                <div className="flex items-start gap-4 mb-8">
                  <span className="text-[60px] leading-none text-teal-400 opacity-50 font-serif">"</span>
                  <p className="text-[24px] leading-relaxed text-white font-light mobile:text-[18px]">
                    {currentPersona.quote}
                  </p>
                  <span className="text-[60px] leading-none text-teal-400 opacity-50 font-serif self-end">"</span>
                </div>

                {/* Attribution */}
                <div className="flex items-center gap-4">
                  <img
                    src={currentPersona.image}
                    alt={currentPersona.name}
                    className="w-16 h-16 rounded-full object-cover border-2 border-white/20"
                  />
                  <div>
                    <p className="text-white font-medium text-[18px]">
                      {currentPersona.name}
                    </p>
                    <p className="text-teal-200 text-[14px]">
                      {currentPersona.title}, {currentPersona.company}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </AnimatePresence>

        {/* Bottom Text */}
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ delay: 0.5, duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mt-8 text-body text-neutral-600 dark:text-neutral-400 max-w-2xl mx-auto"
        >
          Empower your team to work faster, exceed expectations, and achieve business results.
        </motion.p>
      </div>
    </div>
  );
}