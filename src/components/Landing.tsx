import React from 'react';
import { motion } from 'framer-motion';
import { Button } from '@/ui/components/Button';
import { useNavigate } from 'react-router-dom';
import { FeatherZap, FeatherClock, FeatherSparkles } from '@subframe/core';

export function Landing() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-gradient-to-b from-neutral-50 to-white overflow-hidden">
      {/* Hero Section */}
      <div className="relative">
        <div className="max-w-7xl mx-auto px-6 py-20 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <h1 className="text-6xl font-bold text-neutral-900 mb-6">
              Your Professional Portfolio
              <br />
              <span className="text-brand-primary">In 5 Minutes</span>
            </h1>
            <p className="text-xl text-neutral-600 max-w-2xl mx-auto mb-8">
              Upload your resume and photo. Our AI creates a stunning, personalized portfolio
              that showcases your achievements and tells your story.
            </p>
            <div className="flex gap-4 justify-center">
              <Button
                onClick={() => navigate('/start')}
                className="px-8 py-3 text-lg"
              >
                Get Started Free
              </Button>
              <Button
                onClick={() => navigate('/preview')}
                className="px-8 py-3 text-lg bg-neutral-200 text-neutral-700 hover:bg-neutral-300"
              >
                View Demo
              </Button>
            </div>
          </motion.div>
        </div>

        {/* Floating elements */}
        <motion.div
          className="absolute top-20 left-10 w-20 h-20 bg-brand-primary/10 rounded-full"
          animate={{
            y: [0, -20, 0],
            x: [0, 10, 0],
          }}
          transition={{
            duration: 8,
            repeat: Infinity,
            ease: "easeInOut"
          }}
        />
        <motion.div
          className="absolute bottom-20 right-10 w-32 h-32 bg-blue-500/10 rounded-full"
          animate={{
            y: [0, 20, 0],
            x: [0, -10, 0],
          }}
          transition={{
            duration: 10,
            repeat: Infinity,
            ease: "easeInOut"
          }}
        />
      </div>

      {/* Features */}
      <div className="max-w-6xl mx-auto px-6 py-16">
        <div className="grid md:grid-cols-3 gap-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="bg-white p-6 rounded-lg shadow-lg border border-neutral-200"
          >
            <FeatherZap className="w-12 h-12 text-brand-primary mb-4" />
            <h3 className="text-xl font-semibold mb-2">AI-Powered</h3>
            <p className="text-neutral-600">
              Advanced AI analyzes your resume and generates compelling content that highlights your achievements.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="bg-white p-6 rounded-lg shadow-lg border border-neutral-200"
          >
            <FeatherClock className="w-12 h-12 text-brand-primary mb-4" />
            <h3 className="text-xl font-semibold mb-2">5 Minutes</h3>
            <p className="text-neutral-600">
              From upload to published portfolio in just 5 minutes. No design skills required.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="bg-white p-6 rounded-lg shadow-lg border border-neutral-200"
          >
            <FeatherSparkles className="w-12 h-12 text-brand-primary mb-4" />
            <h3 className="text-xl font-semibold mb-2">Professional</h3>
            <p className="text-neutral-600">
              Beautiful, responsive designs that adapt to your industry and personal brand.
            </p>
          </motion.div>
        </div>
      </div>

      {/* Process */}
      <div className="bg-neutral-50 py-16">
        <div className="max-w-6xl mx-auto px-6">
          <h2 className="text-3xl font-bold text-center mb-12">How It Works</h2>
          <div className="grid md:grid-cols-4 gap-8">
            {[
              { step: '1', title: 'Upload Photo', desc: 'Professional headshot' },
              { step: '2', title: 'Add Resume', desc: 'PDF or Word doc' },
              { step: '3', title: 'Choose Style', desc: 'Pick your theme' },
              { step: '4', title: 'Publish', desc: 'Go live instantly' },
            ].map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.4, delay: index * 0.1 }}
                className="text-center"
              >
                <div className="w-16 h-16 bg-brand-primary text-white rounded-full flex items-center justify-center text-2xl font-bold mx-auto mb-4">
                  {item.step}
                </div>
                <h3 className="font-semibold mb-2">{item.title}</h3>
                <p className="text-sm text-neutral-600">{item.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>

      {/* CTA */}
      <div className="py-20">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <h2 className="text-4xl font-bold mb-4">Ready to stand out?</h2>
          <p className="text-xl text-neutral-600 mb-8">
            Join thousands of professionals with stunning portfolios
          </p>
          <Button
            onClick={() => navigate('/start')}
            className="px-12 py-4 text-lg"
          >
            Create Your Portfolio Now
          </Button>
        </div>
      </div>
    </div>
  );
}