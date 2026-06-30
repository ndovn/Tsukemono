/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { motion } from 'motion/react';
import { X, Award, CheckCircle } from 'lucide-react';
import { MENU_DATA } from '../data';

interface MenuModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function MenuModal({ isOpen, onClose }: MenuModalProps) {
  const [activeCategory, setActiveCategory] = useState('omakase');

  if (!isOpen) return null;

  const currentCategory = MENU_DATA.find((c) => c.id === activeCategory) || MENU_DATA[0];

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
      {/* Backdrop */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
        className="absolute inset-0 bg-black/85 backdrop-blur-md"
      />

      {/* Content Container */}
      <motion.div
        initial={{ opacity: 0, scale: 0.95, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.95, y: 20 }}
        transition={{ type: 'spring', duration: 0.5 }}
        className="relative w-full max-w-4xl bg-brand-background border border-brand-outline/20 rounded-[2rem] overflow-hidden shadow-2xl z-10 text-brand-on-surface max-h-[90vh] flex flex-col"
      >
        {/* Seigaiha Pattern overlay */}
        <div className="absolute inset-0 seigaiha-overlay opacity-5 pointer-events-none" />

        {/* Header */}
        <div className="flex justify-between items-center px-8 py-6 border-b border-white/10 relative z-10 bg-brand-background">
          <div>
            <span className="text-xs uppercase tracking-widest text-brand-secondary font-medium">Umi no Sachi</span>
            <h2 className="font-serif text-3xl text-brand-primary mt-1">Our Offerings</h2>
          </div>
          <button
            onClick={onClose}
            className="p-2 rounded-full hover:bg-white/5 text-brand-secondary hover:text-white transition-colors"
          >
            <X size={20} />
          </button>
        </div>

        {/* Tab Navigation */}
        <div className="flex border-b border-white/5 bg-brand-ink-black/40 overflow-x-auto scrollbar-none relative z-10">
          {MENU_DATA.map((category) => (
            <button
              key={category.id}
              onClick={() => setActiveCategory(category.id)}
              className="relative px-8 py-4 font-sans text-xs uppercase tracking-widest text-brand-secondary/80 hover:text-white transition-colors cursor-pointer shrink-0"
            >
              <span className={activeCategory === category.id ? 'text-brand-primary font-bold' : ''}>
                {category.title}
              </span>
              {activeCategory === category.id && (
                <motion.div
                  layoutId="activeTabUnderline"
                  className="absolute bottom-0 left-0 right-0 h-[2px] bg-brand-primary"
                  transition={{ type: 'spring', stiffness: 300, damping: 30 }}
                />
              )}
            </button>
          ))}
        </div>

        {/* Scrollable Menu Items */}
        <div className="p-8 overflow-y-auto space-y-8 flex-1 relative z-10">
          {/* Category Heading & Description */}
          <div className="max-w-2xl">
            <h3 className="font-serif text-2xl text-brand-secondary mb-2">{currentCategory.title}</h3>
            <p className="font-sans text-xs text-brand-on-surface-variant italic leading-relaxed">
              {currentCategory.subtitle}
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* List of items */}
            <div className={`space-y-6 ${currentCategory.id === 'chirashi' ? 'lg:col-span-7' : 'lg:col-span-12'}`}>
              {currentCategory.items.map((item) => (
                <div
                  key={item.id}
                  className="p-6 rounded-[1.5rem] bg-brand-deep-crimson/15 border border-brand-outline/10 hover:border-brand-primary/25 transition-all space-y-3"
                >
                  <div className="flex justify-between items-start gap-4">
                    <div>
                      <div className="flex flex-wrap items-baseline gap-2">
                        <h4 className="font-serif text-lg text-brand-primary">{item.name}</h4>
                        {item.jpName && (
                          <span className="font-serif text-xs text-brand-secondary/60 font-light">
                            {item.jpName}
                          </span>
                        )}
                      </div>
                      <div className="flex flex-wrap gap-1.5 mt-1">
                        {item.tags?.map((tag) => (
                          <span
                            key={tag}
                            className="inline-flex items-center gap-1 text-[9px] uppercase tracking-wider px-2 py-0.5 bg-brand-primary/15 text-brand-primary rounded-full"
                          >
                            <Award size={8} />
                            {tag}
                          </span>
                        ))}
                      </div>
                    </div>
                    <span className="font-serif text-lg text-brand-secondary whitespace-nowrap">
                      {item.price}
                    </span>
                  </div>

                  <p className="font-sans text-xs text-brand-on-surface/85 leading-relaxed">
                    {item.description}
                  </p>
                </div>
              ))}
            </div>

            {/* Special Image Feature for Chirashi Bowl */}
            {currentCategory.id === 'chirashi' && (
              <div className="lg:col-span-5 space-y-4">
                <div className="aspect-[4/3] rounded-[1.5rem] overflow-hidden border border-brand-outline/10 shadow-lg relative group">
                  <img
                    alt="Sachi Chirashi Bowl"
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                    src="https://lh3.googleusercontent.com/aida-public/AB6AXuBvKmcR-O4fJvDqbBYoJwDU1s5h0WIuvpovCsUGTS2DIeOP31Fp_-uk3K1duN8J6gQx00C351ottrjyb1w5B2VqSJnqRY5eAue9yHt1l2XfTjvdYa3rkDje_6wV-TVrt8mn2ROC9HssE8x9D7MZ7D8ygUp72-lflahhuX6PPzoaNwkq45Hw3VT67HQcF2J4jqMeoPZxv0-xtlA-OY22qBtnLaUK3A6xfrKxjLNo6_nqOs9BAKQTAafxHchP-8pFLp9XA33vS18uGHU"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent flex flex-col justify-end p-5">
                    <span className="text-[10px] uppercase tracking-widest text-brand-primary font-bold">Featured Dish</span>
                    <h4 className="font-serif text-base text-white">Tokusen Sachi Chirashi Bowl</h4>
                  </div>
                </div>
                <div className="p-4 bg-brand-ink-black/40 border border-white/5 rounded-xl space-y-2">
                  <div className="flex items-center gap-2 text-xs text-brand-primary font-bold">
                    <CheckCircle size={14} />
                    <span>The Perfect Composition</span>
                  </div>
                  <p className="text-[11px] text-brand-on-surface-variant leading-relaxed">
                    A careful combination of hot Shari rice and cold, perfectly dry aged sashimi. Served with high-quality house Nikiri sweet soy and Shizuoka wasabi.
                  </p>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Footer info banner */}
        <div className="bg-brand-ink-black/80 px-8 py-4 border-t border-white/5 flex flex-col sm:flex-row justify-between items-center text-[11px] text-brand-secondary/60 gap-2 relative z-10">
          <span>* All seafood items are subject to change based on daily market catches.</span>
          <span>Sourced ethically. Sachi, Melbourne.</span>
        </div>
      </motion.div>
    </div>
  );
}
