/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from 'motion/react';
import { X, Calendar } from 'lucide-react';

interface AboutModalProps {
  isOpen: boolean;
  onClose: () => void;
  onOpenReservations: () => void;
}

export default function AboutModal({ isOpen, onClose, onOpenReservations }: AboutModalProps) {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
      {/* Backdrop */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
        className="absolute inset-0 bg-black/80 backdrop-blur-md"
      />

      {/* Content Container */}
      <motion.div
        initial={{ opacity: 0, scale: 0.95, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.95, y: 20 }}
        transition={{ type: 'spring', duration: 0.5 }}
        className="relative w-full max-w-2xl bg-brand-background border border-brand-outline/20 rounded-[2rem] overflow-hidden shadow-2xl z-10 text-brand-on-surface max-h-[90vh] flex flex-col"
      >
        {/* Seigaiha Pattern Layer */}
        <div className="absolute inset-0 seigaiha-overlay opacity-5 pointer-events-none" />

        {/* Header */}
        <div className="flex justify-between items-center px-8 py-6 border-b border-white/10 relative z-10 bg-brand-background">
          <div>
            <span className="text-xs uppercase tracking-widest text-brand-secondary font-medium">Philosophy</span>
            <h2 className="font-serif text-3xl text-brand-primary mt-1">Our Story & Ma</h2>
          </div>
          <button
            onClick={onClose}
            className="p-2 rounded-full hover:bg-white/5 text-brand-secondary hover:text-white transition-colors"
          >
            <X size={20} />
          </button>
        </div>

        {/* Scrollable Body */}
        <div className="p-8 overflow-y-auto space-y-6 font-sans text-brand-on-surface/90 text-sm leading-relaxed relative z-10">
          <div className="space-y-4">
            <p className="font-serif text-lg italic text-brand-secondary">
              “Ma” (間) is the Japanese concept of negative space. It represents the silence between notes, the pauses in breath, and the emptiness that defines form.
            </p>
            <p>
              At Sachi, we translate this spatial philosophy into our dining room. By hosting only eight guests at our raw timber counter and maintaining generous breathing room between tables, we invite you to pause, disconnect from the bustle of Melbourne, and immerse yourself in the present moment.
            </p>
          </div>

          <div className="h-[1px] bg-white/10" />

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-2">
            <div>
              <h3 className="font-serif text-xl text-brand-primary mb-2">The Culinary Vision</h3>
              <p>
                Founded by Chef Kaiya, Sachi is an exploration of the sea’s hidden potentials. Rather than serving fish immediately after capture, we honor the ancient Edomae technique of ageing. Under exact climate control, we allow pristine local seafood to develop deeper fats, luxurious textures, and complex glutamic umami that standard sashimi can never achieve.
              </p>
            </div>
            <div>
              <h3 className="font-serif text-xl text-brand-primary mb-2">The Counter & Space</h3>
              <p>
                Our materials are organic, raw, and selected to age with grace. The main counter is carved from a single slab of Tasmanian timber, brushed with natural oils. Here, you are placed in direct proximity to the knives, the flames, and the precision of the hands.
              </p>
            </div>
          </div>

          <div className="h-[1px] bg-white/10" />

          <div className="bg-brand-deep-crimson/30 rounded-2xl p-6 border border-brand-primary/10 flex flex-col sm:flex-row items-center justify-between gap-4">
            <div>
              <p className="font-bold text-brand-primary">Begin Your Culinary Journey</p>
              <p className="text-xs text-brand-secondary">Reservations are strictly required to protect our intimate setting.</p>
            </div>
            <button
              onClick={() => {
                onClose();
                onOpenReservations();
              }}
              className="px-6 py-2.5 bg-brand-secondary hover:bg-white text-brand-deep-crimson font-bold rounded-full text-xs uppercase tracking-wider transition-colors inline-flex items-center gap-2 shrink-0 shadow-lg"
            >
              <Calendar size={14} />
              Book Counter
            </button>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
