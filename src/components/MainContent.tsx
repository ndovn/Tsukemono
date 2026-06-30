/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from 'motion/react';
import { Calendar, BookOpen } from 'lucide-react';
import { ModalType } from '../types';

interface MainContentProps {
  onOpenModal: (type: ModalType) => void;
}

export default function MainContent({ onOpenModal }: MainContentProps) {
  return (
    <section id="main-content" className="seigaiha-overlay py-20 md:py-36 select-none relative">
      <div className="max-w-[1200px] mx-auto px-5 md:px-6 grid grid-cols-1 md:grid-cols-12 gap-y-12 md:gap-6 items-start">
        
        {/* Welcome Section (Bento Large) */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.8 }}
          className="md:col-span-6 bg-brand-deep-crimson rounded-[2rem] p-8 md:p-12 relative overflow-hidden flex flex-col justify-between min-h-[500px] border border-white/5 shadow-2xl"
        >
          {/* Internal Low-Opacity Seigaiha wave overlay */}
          <div className="absolute inset-0 opacity-10 seigaiha-overlay pointer-events-none" />

          <div className="relative z-10">
            <h2 className="font-serif text-3xl md:text-4xl text-brand-secondary mb-6">Welcome</h2>
            <div className="space-y-4 text-brand-secondary/90 max-w-md font-sans text-sm md:text-base leading-relaxed">
              <p className="font-bold italic text-brand-primary">Umi no sachi translates to Treasures of The Sea.</p>
              <p>At Sachi, we celebrate seafood through chirashi, sushi, and a refined omakase experience shaped by Japanese technique.</p>
              <p>Dine at the counter or settle in at a table for the feeling of Tokyo after sunset, right in the heart of Melbourne.</p>
            </div>
          </div>

          <div className="relative z-10 mt-8 flex flex-col sm:flex-row items-center gap-6">
            <img
              alt="Koinobori Graphic"
              referrerPolicy="no-referrer"
              className="w-28 md:w-32 h-auto filter drop-shadow-md select-none"
              src="https://lh3.googleusercontent.com/aida/AP1WRLuUyTcvJHRCvr1HjKAZBdcQRAVZ8LecMBpzY6as6IdWcGUYhuIH6bD7JnHDc5iexp6qNOu1Y93KSZUoEEf4XQM-XIqTMRkEXa6FR60Vwt2r84Ro32Y_mGkV11avuk0K4PAbDBDt5W7tX531lekscu8K4wc4FIyUtzz_5zIcqKSErPQfH84Kjhl3_NR3nt4Gy9sKx614jdJ4D7dgalUUay5dyfSHrGFOsWahwpyFDW9GStJx7BOXfKwodw"
            />
            <button
              onClick={() => onOpenModal('reservations')}
              className="bg-brand-secondary text-brand-deep-crimson px-10 py-4 rounded-full font-sans text-xs uppercase tracking-widest font-bold hover:scale-105 transition-transform duration-300 shadow-lg cursor-pointer flex items-center gap-2"
            >
              <Calendar size={13} />
              Reservations
            </button>
          </div>
        </motion.div>

        {/* Visual Grid Item 1 (Vertical - Sushi holding) */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="md:col-span-6 h-[500px] rounded-[2rem] overflow-hidden group border border-white/5 shadow-2xl relative"
        >
          <img
            alt="Hand holding nigiri sushi with chopsticks"
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 select-none"
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuAJjGerGJb7Q3Axrxahh_6IUBXttPMlV_ySybrJhV7yFFBtHrZw--ivO39asVuR_m3egV47FXLdayNWvOPadklulBvjdR5ECs95stUJZddOE1V8bmOcj9OJNj9kdyrCqpse7FXaqPLtu5auiA8Ey-tuZaU8bBjgNvUFK5xQvAaM14ixRepgqj_BlrjNYLP98n00He4W1ZpQi11gVokm9IUy0L4rymmT5NgUa3FW4TepaGx-SV4VoQkVXIOhlKhOcthL3cZYidJIOKM"
          />
        </motion.div>

        {/* Sub-grid left side (taking md:col-span-8 in total for Process banner and Chirashi photo) */}
        <div className="md:col-span-8 flex flex-col gap-6">
          
          {/* Process Section (Horizontal Bento) */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.8 }}
            className="bg-brand-deep-crimson/90 backdrop-blur-sm rounded-[2rem] p-8 flex flex-col md:flex-row items-center justify-between border border-white/5 relative overflow-hidden shadow-2xl"
          >
            <div className="absolute inset-0 opacity-5 seigaiha-overlay pointer-events-none" />
            <div className="relative z-10 md:max-w-xl">
              <p className="text-brand-secondary font-serif text-base md:text-lg italic leading-relaxed">
                Seafood is at the centre of what we do. Each cut of fish is carefully dry aged in our kitchen to enhance texture, depth, and flavour.
              </p>
            </div>
            <button
              onClick={() => onOpenModal('menu')}
              className="relative z-10 mt-6 md:mt-0 bg-brand-secondary hover:bg-white text-brand-deep-crimson px-8 py-3.5 rounded-full font-sans text-xs uppercase tracking-widest font-bold transition-all hover:scale-105 shadow-md cursor-pointer flex items-center gap-2"
            >
              <BookOpen size={13} />
              Menu
            </button>
          </motion.div>

          {/* Food Image (Chirashi bowl) */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="h-[400px] rounded-[2rem] overflow-hidden border border-white/5 shadow-2xl group"
          >
            <img
              alt="Premium chirashi bowl top view"
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 select-none"
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuBvKmcR-O4fJvDqbBYoJwDU1s5h0WIuvpovCsUGTS2DIeOP31Fp_-uk3K1duN8J6gQx00C351ottrjyb1w5B2VqSJnqRY5eAue9yHt1l2XfTjvdYa3rkDje_6wV-TVrt8mn2ROC9HssE8x9D7MZ7D8ygUp72-lflahhuX6PPzoaNwkq45Hw3VT67HQcF2J4jqMeoPZxv0-xtlA-OY22qBtnLaUK3A6xfrKxjLNo6_nqOs9BAKQTAafxHchP-8pFLp9XA33vS18uGHU"
            />
          </motion.div>

        </div>

        {/* Visual Grid Item 3 (Small Square/Vertical - Chef Portrait) */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="md:col-span-4 h-full min-h-[500px] rounded-[2rem] overflow-hidden border border-white/5 shadow-2xl group relative"
        >
          <img
            alt="Japanese chef preparation cinematic portrait"
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 select-none"
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuDS0sZJpiBxL3exAzDDKAAGG_IsV8mwlrP-azQbt2_ZP2JKEusLEPMr6pv_2iQAj9xxSrppW6X-Vgd-vJ4YGaSzWrl-l5x1y9Wb0R05zqsxMtiUbPqVYZK2G2t9etGZUz4nq2XkRDisNT20Ky1Jhes5hBd_XWzhknSqU7PkCQwIIxMJGoB9XA8lbTqtTkHIbwVrLpxgdZ6WZZbg55d35FBUMQUqt1JMeeNJ2K0VHATMEtqs_4Y6W_Wu1by6hIsTAPXj61BkWHqUpJw"
          />
        </motion.div>

      </div>
    </section>
  );
}
