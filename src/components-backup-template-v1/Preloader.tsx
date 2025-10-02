import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

export function Preloader({ onLoadComplete }: { onLoadComplete: () => void }) {
  const [progress, setProgress] = useState(0);
  const [loadingText, setLoadingText] = useState('Loading assets');

  useEffect(() => {
    let loaded = 0;
    const totalAssets = 15; // Approximate number of assets to load

    // Font families to preload
    const fontFamilies = [
      { family: 'Blesson', weight: '400' },
      { family: 'Robertson', weight: '400' },
      { family: 'Jaming', weight: '400' },
      { family: 'Masculin', weight: '400' },
      { family: 'TT Gateral', weight: '100' },
      { family: 'TT Gateral', weight: '300' },
      { family: 'TT Gateral', weight: '400' },
      { family: 'Spec', weight: '200' },
      { family: 'SpectralJF', weight: '200' },
      { family: 'Newsreader', weight: '400' },
      { family: 'Geist', weight: '400' },
      { family: 'Inter', weight: '400' },
    ];

    // Critical images to preload
    const imagesToPreload = [
      '/image-flowera.svg',
      '/professional-woman-black.png',
      'https://res.cloudinary.com/subframe/image/upload/v1759010654/uploads/13740/bc9myidfb7dg59zaqita.svg',
      'https://res.cloudinary.com/subframe/image/upload/v1759047069/uploads/13740/piyoby3fy6dl77cperqk.png',
    ];

    const updateProgress = () => {
      loaded++;
      const newProgress = Math.min((loaded / totalAssets) * 100, 100);
      setProgress(newProgress);

      if (newProgress < 30) {
        setLoadingText('Loading fonts');
      } else if (newProgress < 60) {
        setLoadingText('Loading images');
      } else if (newProgress < 90) {
        setLoadingText('Preparing experience');
      } else {
        setLoadingText('Almost ready');
      }

      if (loaded >= totalAssets) {
        setTimeout(() => {
          onLoadComplete();
        }, 500); // Small delay for smooth transition
      }
    };

    // Preload fonts
    const loadFonts = async () => {
      try {
        await Promise.all(
          fontFamilies.map(async (font) => {
            try {
              await document.fonts.load(`${font.weight} 1em "${font.family}"`);
              updateProgress();
            } catch (err) {
              console.log(`Font ${font.family} might not be loaded yet`);
              updateProgress(); // Count it anyway to avoid getting stuck
            }
          })
        );
      } catch (error) {
        console.error('Error loading fonts:', error);
      }
    };

    // Preload images
    const loadImages = () => {
      imagesToPreload.forEach((src) => {
        const img = new Image();
        img.onload = updateProgress;
        img.onerror = updateProgress; // Count failed loads to avoid getting stuck
        img.src = src;
      });
    };

    // Start loading
    loadFonts();
    loadImages();

    // Fallback timeout to ensure we don't get stuck
    const fallbackTimeout = setTimeout(() => {
      onLoadComplete();
    }, 5000);

    return () => {
      clearTimeout(fallbackTimeout);
    };
  }, [onLoadComplete]);

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.5, ease: "easeInOut" }}
        className="fixed inset-0 z-[100] flex items-center justify-center bg-white dark:bg-black"
      >
        <div className="flex flex-col items-center gap-8">
          {/* Logo animation */}
          <motion.div
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.6, ease: "easeOut" }}
            className="text-[48px] font-logo-blesson text-neutral-900 dark:text-white"
          >
            Favour
          </motion.div>

          {/* Progress bar container */}
          <div className="w-[300px] mobile:w-[250px]">
            <div className="h-[2px] bg-neutral-200 dark:bg-neutral-800 rounded-full overflow-hidden">
              <motion.div
                initial={{ width: "0%" }}
                animate={{ width: `${progress}%` }}
                transition={{ duration: 0.3, ease: "easeOut" }}
                className="h-full bg-neutral-900 dark:bg-white"
              />
            </div>

            {/* Loading text */}
            <motion.p
              key={loadingText}
              initial={{ opacity: 0, y: 5 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -5 }}
              transition={{ duration: 0.3 }}
              className="text-caption font-caption text-neutral-500 dark:text-neutral-400 text-center mt-4"
            >
              {loadingText}
            </motion.p>
          </div>

          {/* Percentage (optional - can be removed for cleaner look) */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.5 }}
            transition={{ delay: 0.5 }}
            className="text-monospace-body font-monospace-body text-neutral-400 dark:text-neutral-500"
          >
            {Math.round(progress)}%
          </motion.div>
        </div>
      </motion.div>
    </AnimatePresence>
  );
}