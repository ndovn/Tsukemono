/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from 'motion/react';
import { ArrowDown } from 'lucide-react';

export default function Hero() {
  const handleScrollDown = () => {
    const nextSection = document.getElementById('main-content');
    if (nextSection) {
      nextSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section className="relative h-screen w-full flex flex-col items-center justify-center bg-brand-ink-black overflow-hidden select-none">
      {/* Subtle Seigaiha Watermark Layer */}
      <div className="absolute inset-0 seigaiha-overlay opacity-[0.03] pointer-events-none" />

      {/* Hero Visual Elements */}
      <div className="relative z-10 text-center px-6 max-w-lg flex flex-col items-center">
        {/* Breathing Logo Icon */}
        <motion.img
          alt="Sachi Central Logo"
          referrerPolicy="no-referrer"
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: [0.8, 1, 0.8], scale: 1 }}
          transition={{
            opacity: { duration: 4, repeat: Infinity, ease: 'easeInOut' },
            scale: { duration: 0.8 },
          }}
          className="w-32 md:w-44 mb-10 pointer-events-none filter drop-shadow-[0_0_20px_rgba(255,180,170,0.1)]"
          src="https://lh3.googleusercontent.com/aida/AP1WRLsew_j6o4HQi9CBI4KpAB15cwqUFsx32fqnSxCLJCVKHlAf8cBKOXVALUaE_e0TdYu34wiTC_Yu5YW2uEHs7qy3mkn4Yyg6urpUVwDyRBVH_Bbmo8Pao-eCHLOIY8QlIrjg_nv3K-2GoC7DJ7be65Cu_FmLdTZxCYDdnvcn2RGBRvBHZRYodgB6SoSl1shiB6qMloPbOQuUiLoCb9M_sRqO4pX31dyGpLsrGsvXDCs5eNGPdnwZg3vkQRI"
        />

        {/* Serif Headings */}
        <motion.h1
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 1 }}
          className="font-serif text-[48px] md:text-[64px] text-brand-primary tracking-tighter leading-none"
        >
          Experience Ma.
        </motion.h1>

        {/* Subtitle */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 0.6 }}
          transition={{ delay: 0.8, duration: 1.2 }}
          className="font-sans text-[11px] md:text-xs uppercase tracking-[0.25em] text-brand-secondary mt-4"
        >
          An Exploration of Empty Space & Umami
        </motion.p>
      </div>

      {/* Subtle Down Indicator */}
      <motion.button
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 0.5, y: 0 }}
        transition={{
          opacity: { delay: 1.2, duration: 1 },
          y: { duration: 1.5, repeat: Infinity, repeatType: 'reverse', ease: 'easeInOut' }
        }}
        onClick={handleScrollDown}
        className="absolute bottom-8 z-10 flex flex-col items-center gap-2 text-brand-secondary/80 hover:text-white transition-colors cursor-pointer"
      >
        <span className="text-[9px] uppercase tracking-widest">Scroll to Begin</span>
        <ArrowDown size={14} />
      </motion.button>
    </section>
  );
}
