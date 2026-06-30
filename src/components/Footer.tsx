/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Instagram, Facebook } from 'lucide-react';
import { ModalType } from '../types';

interface FooterProps {
  onOpenModal: (type: ModalType) => void;
}

export default function Footer({ onOpenModal }: FooterProps) {
  return (
    <footer className="bg-brand-deep-crimson relative overflow-hidden select-none">
      {/* Wave Pattern Overlay */}
      <div className="absolute inset-0 seigaiha-overlay opacity-30 pointer-events-none" />

      <div className="relative z-10 max-w-[1200px] mx-auto px-5 md:px-6 py-16 md:py-24 flex flex-col items-center">
        
        {/* Core Info Grid */}
        <div className="w-full grid grid-cols-1 md:grid-cols-3 gap-12 text-center items-start">
          
          {/* Column 1: Location */}
          <div className="flex flex-col items-center gap-4">
            <h3 className="font-serif text-lg md:text-xl text-brand-secondary tracking-wide">Restaurant Location</h3>
            <div className="text-brand-secondary/80 font-sans text-xs md:text-sm space-y-1.5 leading-relaxed">
              <p>179 Queen St,</p>
              <p>Melbourne</p>
              <p>VIC 3000</p>
            </div>
          </div>

          {/* Column 2: Hours & Socials */}
          <div className="flex flex-col items-center gap-4">
            <h3 className="font-serif text-lg md:text-xl text-brand-secondary tracking-wide">Hours</h3>
            <div className="text-brand-secondary/80 font-sans text-xs md:text-sm space-y-2 leading-relaxed">
              <p>
                <span className="font-bold text-brand-secondary">Monday - Saturday</span>:
                <span className="block sm:inline ml-1">11:30am—2:30pm, 5:30pm-9:30pm</span>
              </p>
              <p>
                <span className="font-bold text-brand-primary">Sunday</span>: <span className="text-brand-primary">Closed</span>
              </p>
              <p className="text-[10px] text-brand-secondary/60 italic mt-3">
                (Last orders 45 mins before close)
              </p>
            </div>

            {/* Social media connections */}
            <div className="flex gap-4 mt-6">
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full bg-white flex items-center justify-center text-brand-deep-crimson hover:scale-110 transition-transform shadow-md"
              >
                <Instagram size={18} />
              </a>
              <a
                href="https://facebook.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full bg-white flex items-center justify-center text-brand-deep-crimson hover:scale-110 transition-transform shadow-md"
              >
                <Facebook size={18} />
              </a>
            </div>
          </div>

          {/* Column 3: Contact */}
          <div className="flex flex-col items-center gap-4">
            <h3 className="font-serif text-lg md:text-xl text-brand-secondary tracking-wide">Contact</h3>
            <button
              onClick={() => onOpenModal('contact')}
              className="text-brand-secondary/80 font-sans text-xs md:text-sm hover:text-white transition-colors underline underline-offset-4 decoration-brand-primary/40 cursor-pointer"
            >
              kaiya@sachidon.com
            </button>
          </div>

        </div>

        {/* Divider and Copyright */}
        <div className="w-full mt-16 pt-8 border-t border-white/10 text-center">
          <p className="text-[10px] uppercase tracking-widest text-brand-secondary/40 font-medium">
            © 2026 Sachi Japanese Restaurant. All Rights Reserved.
          </p>
        </div>

      </div>
    </footer>
  );
}
