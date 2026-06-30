/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from 'motion/react';
import { X, Award, Flame, Sun, Droplets } from 'lucide-react';
import { PROCESS_STEPS } from '../data';

interface ProcessModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function ProcessModal({ isOpen, onClose }: ProcessModalProps) {
  if (!isOpen) return null;

  const getStepIcon = (step: string) => {
    switch (step) {
      case 'I':
        return <Droplets className="text-brand-primary" size={24} />;
      case 'II':
        return <Award className="text-brand-primary" size={24} />;
      case 'III':
        return <Sun className="text-brand-primary" size={24} />;
      case 'IV':
        return <Flame className="text-brand-primary" size={24} />;
      default:
        return null;
    }
  };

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
        className="relative w-full max-w-3xl bg-brand-background border border-brand-outline/20 rounded-[2rem] overflow-hidden shadow-2xl z-10 text-brand-on-surface max-h-[90vh] flex flex-col"
      >
        {/* Seigaiha wave pattern overlay */}
        <div className="absolute inset-0 seigaiha-overlay opacity-5 pointer-events-none" />

        {/* Header */}
        <div className="flex justify-between items-center px-8 py-6 border-b border-white/10 relative z-10 bg-brand-background">
          <div>
            <span className="text-xs uppercase tracking-widest text-brand-secondary font-medium">Technique</span>
            <h2 className="font-serif text-3xl text-brand-primary mt-1">The Sachi Process</h2>
          </div>
          <button
            onClick={onClose}
            className="p-2 rounded-full hover:bg-white/5 text-brand-secondary hover:text-white transition-colors"
          >
            <X size={20} />
          </button>
        </div>

        {/* Scrollable Body */}
        <div className="p-8 overflow-y-auto space-y-8 font-sans text-brand-on-surface/90 text-sm relative z-10">
          <p className="font-serif text-base italic text-brand-secondary/90 leading-relaxed text-center max-w-2xl mx-auto">
            “Each cut of fish is carefully dry aged in our kitchen to enhance texture, depth, and flavor. There is no compromise.”
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-2">
            {PROCESS_STEPS.map((stepData) => (
              <motion.div
                key={stepData.step}
                whileHover={{ y: -4 }}
                transition={{ duration: 0.2 }}
                className="bg-brand-deep-crimson/25 border border-brand-outline/10 hover:border-brand-primary/20 rounded-[1.5rem] p-6 relative overflow-hidden flex flex-col justify-between"
              >
                {/* Seigaiha inside each card */}
                <div className="absolute inset-0 seigaiha-overlay opacity-[0.03] pointer-events-none" />

                <div className="relative z-10">
                  <div className="flex items-center justify-between mb-4">
                    <span className="font-serif text-xs font-bold px-3 py-1 bg-brand-primary/10 text-brand-primary rounded-full tracking-widest">
                      STAGE {stepData.step}
                    </span>
                    <div className="p-2 bg-white/5 rounded-xl">
                      {getStepIcon(stepData.step)}
                    </div>
                  </div>

                  <h3 className="font-serif text-lg text-brand-secondary mb-2">{stepData.title}</h3>
                  <p className="text-xs text-brand-on-surface/85 leading-relaxed">{stepData.description}</p>
                </div>
              </motion.div>
            ))}
          </div>

          <div className="h-[1px] bg-white/10" />

          {/* Additional details about Dry Ageing */}
          <div className="p-6 bg-brand-ink-black/60 rounded-[1.5rem] border border-white/5 space-y-3">
            <h4 className="font-serif text-base text-brand-primary">The Science Behind Sachi’s Ageing Cabinet</h4>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs text-brand-secondary/80">
              <div className="space-y-1">
                <span className="block text-brand-primary font-bold">1.5°C — 2.0°C</span>
                <p>Exact microclimate cooling prevents bacteriological spoilage while keeping enzyme cellular metabolism active.</p>
              </div>
              <div className="space-y-1">
                <span className="block text-brand-primary font-bold">85% — 90% Humidity</span>
                <p>Precise moisture containment restricts dehydration lines, protecting delicate, rich muscle moisture.</p>
              </div>
              <div className="space-y-1">
                <span className="block text-brand-primary font-bold">Glutamic Multiplication</span>
                <p>Proteins breakdown into free glutamates, creating intense natural sweetness and creamy, melting structures.</p>
              </div>
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
