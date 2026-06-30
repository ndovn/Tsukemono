/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { AnimatePresence } from 'motion/react';
import { ModalType } from './types';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import MainContent from './components/MainContent';
import Footer from './components/Footer';
import MenuModal from './components/MenuModal';
import ReservationsModal from './components/ReservationsModal';
import ProcessModal from './components/ProcessModal';
import AboutModal from './components/AboutModal';
import ContactModal from './components/ContactModal';

export default function App() {
  const [activeModal, setActiveModal] = useState<ModalType>(null);

  const handleOpenModal = (type: ModalType) => {
    setActiveModal(type);
  };

  const handleCloseModal = () => {
    setActiveModal(null);
  };

  return (
    <div className="relative bg-brand-background text-brand-on-surface min-h-screen">
      {/* Fixed Navigation */}
      <Navbar onOpenModal={handleOpenModal} />

      {/* Main Sections */}
      <Hero />
      <MainContent onOpenModal={handleOpenModal} />
      <Footer onOpenModal={handleOpenModal} />

      {/* Modals & Overlay Drawers */}
      <AnimatePresence>
        {activeModal === 'menu' && (
          <MenuModal isOpen={true} onClose={handleCloseModal} />
        )}
        {activeModal === 'reservations' && (
          <ReservationsModal isOpen={true} onClose={handleCloseModal} />
        )}
        {activeModal === 'process' && (
          <ProcessModal isOpen={true} onClose={handleCloseModal} />
        )}
        {activeModal === 'about' && (
          <AboutModal
            isOpen={true}
            onClose={handleCloseModal}
            onOpenReservations={() => handleOpenModal('reservations')}
          />
        )}
        {activeModal === 'contact' && (
          <ContactModal isOpen={true} onClose={handleCloseModal} />
        )}
      </AnimatePresence>
    </div>
  );
}
