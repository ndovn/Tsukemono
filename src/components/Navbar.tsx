/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from 'react';
import { Menu, X, Calendar } from 'lucide-react';
import { ModalType } from '../types';

interface NavbarProps {
  onOpenModal: (type: ModalType) => void;
}

export default function Navbar({ onOpenModal }: NavbarProps) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleLinkClick = (type: ModalType) => {
    onOpenModal(type);
    setIsMobileMenuOpen(false);
  };

  return (
    <>
      <header
        className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 h-20 ${
          isScrolled ? 'bg-brand-background border-b border-white/5 shadow-lg' : 'bg-brand-background/80 backdrop-blur-md'
        }`}
      >
        <nav className="flex justify-between items-center w-full px-5 md:px-6 max-w-[1200px] mx-auto h-full">
          {/* Logo */}
          <div className="flex items-center">
            <img
              alt="Sachi Logo"
              referrerPolicy="no-referrer"
              className="h-9 w-auto cursor-pointer"
              src="https://lh3.googleusercontent.com/aida/AP1WRLsew_j6o4HQi9CBI4KpAB15cwqUFsx32fqnSxCLJCVKHlAf8cBKOXVALUaE_e0TdYu34wiTC_Yu5YW2uEHs7qy3mkn4Yyg6urpUVwDyRBVH_Bbmo8Pao-eCHLOIY8QlIrjg_nv3K-2GoC7DJ7be65Cu_FmLdTZxCYDdnvcn2RGBRvBHZRYodgB6SoSl1shiB6qMloPbOQuUiLoCb9M_sRqO4pX31dyGpLsrGsvXDCs5eNGPdnwZg3vkQRI"
              onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            />
          </div>

          {/* Desktop Nav Links */}
          <div className="hidden md:flex space-x-8 items-center">
            <button
              onClick={() => handleLinkClick('menu')}
              className="font-sans text-xs uppercase tracking-wider text-brand-secondary/80 hover:text-brand-primary transition-colors cursor-pointer"
            >
              Menu
            </button>
            <button
              onClick={() => handleLinkClick('about')}
              className="font-sans text-xs uppercase tracking-wider text-brand-secondary/80 hover:text-brand-primary transition-colors cursor-pointer"
            >
              About Us
            </button>
            <button
              onClick={() => handleLinkClick('contact')}
              className="font-sans text-xs uppercase tracking-wider text-brand-secondary/80 hover:text-brand-primary transition-colors cursor-pointer"
            >
              Contact
            </button>
            <button
              onClick={() => handleLinkClick('process')}
              className="font-sans text-xs uppercase tracking-wider text-brand-secondary/80 hover:text-brand-primary transition-colors cursor-pointer"
            >
              The Process
            </button>
            <button
              onClick={() => handleLinkClick('reservations')}
              className="px-6 py-2 border border-brand-primary text-brand-primary rounded-full font-sans text-xs uppercase tracking-wider hover:bg-brand-primary hover:text-brand-on-primary transition-all duration-300 cursor-pointer"
            >
              Reservations
            </button>
          </div>

          {/* Mobile Menu Icon */}
          <div className="md:hidden flex items-center">
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="text-brand-primary hover:text-brand-secondary transition-colors"
            >
              {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </nav>
      </header>

      {/* Mobile Drawer */}
      {isMobileMenuOpen && (
        <div className="fixed inset-0 z-40 bg-brand-background/95 backdrop-blur-lg flex flex-col justify-center items-center space-y-8 font-sans">
          <button
            onClick={() => handleLinkClick('menu')}
            className="text-xl uppercase tracking-widest text-brand-secondary hover:text-brand-primary transition-colors"
          >
            Menu
          </button>
          <button
            onClick={() => handleLinkClick('about')}
            className="text-xl uppercase tracking-widest text-brand-secondary hover:text-brand-primary transition-colors"
          >
            About Us
          </button>
          <button
            onClick={() => handleLinkClick('contact')}
            className="text-xl uppercase tracking-widest text-brand-secondary hover:text-brand-primary transition-colors"
          >
            Contact
          </button>
          <button
            onClick={() => handleLinkClick('process')}
            className="text-xl uppercase tracking-widest text-brand-secondary hover:text-brand-primary transition-colors"
          >
            The Process
          </button>
          <button
            onClick={() => handleLinkClick('reservations')}
            className="px-8 py-3 bg-brand-primary text-brand-on-primary rounded-full text-sm uppercase tracking-widest font-bold shadow-lg flex items-center gap-2"
          >
            <Calendar size={16} />
            Reservations
          </button>

          {/* Close Area */}
          <button
            onClick={() => setIsMobileMenuOpen(false)}
            className="absolute top-6 right-6 text-brand-secondary hover:text-white"
          >
            <X size={28} />
          </button>
        </div>
      )}
    </>
  );
}
