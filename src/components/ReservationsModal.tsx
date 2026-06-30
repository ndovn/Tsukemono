/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect, FormEvent } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, Calendar, User, Clock, Check, Trash2, ShieldCheck, Mail, Phone, Users } from 'lucide-react';
import { Reservation } from '../types';

interface ReservationsModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function ReservationsModal({ isOpen, onClose }: ReservationsModalProps) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [date, setDate] = useState('');
  const [time, setTime] = useState('18:00');
  const [guests, setGuests] = useState(2);
  const [seatingPreference, setSeatingPreference] = useState<'counter' | 'table'>('counter');
  const [specialRequests, setSpecialRequests] = useState('');
  const [savedReservations, setSavedReservations] = useState<Reservation[]>([]);
  const [successMessage, setSuccessMessage] = useState<string | null>(null);

  // Load existing bookings from localStorage on mount/open
  useEffect(() => {
    if (isOpen) {
      const data = localStorage.getItem('sachi_reservations');
      if (data) {
        try {
          setSavedReservations(JSON.parse(data));
        } catch (e) {
          console.error('Failed to parse reservations');
        }
      }
    }
  }, [isOpen]);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!name || !email || !phone || !date) {
      alert('Please fill out all required fields.');
      return;
    }

    const newReservation: Reservation = {
      id: Math.random().toString(36).substring(2, 9),
      name,
      email,
      phone,
      date,
      time,
      guests,
      seatingPreference,
      specialRequests,
      createdAt: new Date().toISOString(),
    };

    const updated = [...savedReservations, newReservation];
    setSavedReservations(updated);
    localStorage.setItem('sachi_reservations', JSON.stringify(updated));

    // Clear form
    setName('');
    setEmail('');
    setPhone('');
    setSpecialRequests('');

    setSuccessMessage('Your reservation has been secured. We look forward to hosting you.');
    setTimeout(() => setSuccessMessage(null), 5000);
  };

  const handleDelete = (id: string) => {
    const updated = savedReservations.filter((r) => r.id !== id);
    setSavedReservations(updated);
    localStorage.setItem('sachi_reservations', JSON.stringify(updated));
  };

  if (!isOpen) return null;

  // Available seating hours
  const hours = [
    '11:30', '12:00', '12:30', '13:00', '13:30',
    '17:30', '18:00', '18:30', '19:00', '19:30', '20:00', '20:30'
  ];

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
        {/* Seigaiha wave pattern overlay */}
        <div className="absolute inset-0 seigaiha-overlay opacity-5 pointer-events-none" />

        {/* Header */}
        <div className="flex justify-between items-center px-8 py-6 border-b border-white/10 relative z-10 bg-brand-background">
          <div>
            <span className="text-xs uppercase tracking-widest text-brand-secondary font-medium">Reservations</span>
            <h2 className="font-serif text-3xl text-brand-primary mt-1">Book Your Seating</h2>
          </div>
          <button
            onClick={onClose}
            className="p-2 rounded-full hover:bg-white/5 text-brand-secondary hover:text-white transition-colors"
          >
            <X size={20} />
          </button>
        </div>

        {/* Form and Bookings Split Screen */}
        <div className="flex-1 overflow-y-auto grid grid-cols-1 lg:grid-cols-12 relative z-10">
          
          {/* Booking Form (Left) */}
          <div className="lg:col-span-7 p-8 border-b lg:border-b-0 lg:border-r border-white/10">
            <AnimatePresence mode="wait">
              {successMessage ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  className="bg-brand-deep-crimson/30 border border-brand-primary/20 rounded-[1.5rem] p-8 text-center space-y-4"
                >
                  <div className="w-16 h-16 bg-brand-primary/10 text-brand-primary rounded-full flex items-center justify-center mx-auto">
                    <Check size={36} />
                  </div>
                  <h3 className="font-serif text-2xl text-brand-secondary">Reservation Secured</h3>
                  <p className="text-xs text-brand-on-surface/85 max-w-sm mx-auto leading-relaxed">
                    {successMessage}
                  </p>
                  <p className="text-[11px] text-brand-on-surface-variant italic">
                    A confirmation email has been dispatched to your address. Please arrive 5 minutes before your seating time.
                  </p>
                  <button
                    onClick={() => setSuccessMessage(null)}
                    className="mt-4 px-6 py-2 bg-brand-secondary text-brand-deep-crimson font-bold rounded-full text-xs uppercase tracking-widest hover:scale-105 transition-transform"
                  >
                    Make Another Booking
                  </button>
                </motion.div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-6">
                  
                  {/* Seating Preference Toggle */}
                  <div>
                    <span className="block text-[10px] uppercase tracking-widest text-brand-secondary mb-2">Seating Preference</span>
                    <div className="grid grid-cols-2 gap-4">
                      <button
                        type="button"
                        onClick={() => setSeatingPreference('counter')}
                        className={`p-4 rounded-xl border text-left cursor-pointer transition-all ${
                          seatingPreference === 'counter'
                            ? 'bg-brand-deep-crimson/40 border-brand-primary text-white'
                            : 'border-white/10 bg-brand-ink-black/20 text-brand-secondary hover:border-brand-outline/40'
                        }`}
                      >
                        <span className="block font-serif text-sm">Oshibori Counter</span>
                        <span className="block text-[10px] text-brand-on-surface-variant mt-1">Directly face the chef. Chef-curated progression.</span>
                      </button>

                      <button
                        type="button"
                        onClick={() => setSeatingPreference('table')}
                        className={`p-4 rounded-xl border text-left cursor-pointer transition-all ${
                          seatingPreference === 'table'
                            ? 'bg-brand-deep-crimson/40 border-brand-primary text-white'
                            : 'border-white/10 bg-brand-ink-black/20 text-brand-secondary hover:border-brand-outline/40'
                        }`}
                      >
                        <span className="block font-serif text-sm">Traditional Table</span>
                        <span className="block text-[10px] text-brand-on-surface-variant mt-1">Spacious, intimate dining table for couples or groups.</span>
                      </button>
                    </div>
                  </div>

                  {/* Date, Time and Guests Line */}
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                    <div>
                      <label className="block text-[10px] uppercase tracking-widest text-brand-secondary mb-1">Date</label>
                      <div className="relative">
                        <Calendar size={14} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-brand-secondary/60" />
                        <input
                          type="date"
                          required
                          value={date}
                          onChange={(e) => setDate(e.target.value)}
                          min={new Date().toISOString().split('T')[0]}
                          className="w-full pl-10 pr-4 py-2 bg-brand-ink-black/40 border border-white/10 rounded-xl text-xs text-white focus:outline-none focus:border-brand-primary"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-[10px] uppercase tracking-widest text-brand-secondary mb-1">Time Seating</label>
                      <div className="relative">
                        <Clock size={14} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-brand-secondary/60" />
                        <select
                          value={time}
                          onChange={(e) => setTime(e.target.value)}
                          className="w-full pl-10 pr-4 py-2 bg-brand-ink-black/40 border border-white/10 rounded-xl text-xs text-white focus:outline-none focus:border-brand-primary appearance-none cursor-pointer"
                        >
                          {hours.map((h) => (
                            <option key={h} value={h} className="bg-brand-background text-white">
                              {h}
                            </option>
                          ))}
                        </select>
                      </div>
                    </div>

                    <div>
                      <label className="block text-[10px] uppercase tracking-widest text-brand-secondary mb-1">Guests</label>
                      <div className="relative">
                        <Users size={14} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-brand-secondary/60" />
                        <select
                          value={guests}
                          onChange={(e) => setGuests(parseInt(e.target.value))}
                          className="w-full pl-10 pr-4 py-2 bg-brand-ink-black/40 border border-white/10 rounded-xl text-xs text-white focus:outline-none focus:border-brand-primary appearance-none cursor-pointer"
                        >
                          {[1, 2, 3, 4, 5, 6].map((num) => (
                            <option key={num} value={num} className="bg-brand-background text-white">
                              {num} {num === 1 ? 'Guest' : 'Guests'}
                            </option>
                          ))}
                        </select>
                      </div>
                    </div>
                  </div>

                  <div className="h-[1px] bg-white/5" />

                  {/* Contact Info */}
                  <div className="space-y-4">
                    <div>
                      <label className="block text-[10px] uppercase tracking-widest text-brand-secondary mb-1">Full Name</label>
                      <div className="relative">
                        <User size={14} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-brand-secondary/60" />
                        <input
                          type="text"
                          required
                          placeholder="Lord Sachi"
                          value={name}
                          onChange={(e) => setName(e.target.value)}
                          className="w-full pl-10 pr-4 py-2 bg-brand-ink-black/40 border border-white/10 rounded-xl text-xs text-white placeholder-white/20 focus:outline-none focus:border-brand-primary"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-[10px] uppercase tracking-widest text-brand-secondary mb-1">Email</label>
                        <div className="relative">
                          <Mail size={14} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-brand-secondary/60" />
                          <input
                            type="email"
                            required
                            placeholder="kaiya@sachidon.com"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            className="w-full pl-10 pr-4 py-2 bg-brand-ink-black/40 border border-white/10 rounded-xl text-xs text-white placeholder-white/20 focus:outline-none focus:border-brand-primary"
                          />
                        </div>
                      </div>

                      <div>
                        <label className="block text-[10px] uppercase tracking-widest text-brand-secondary mb-1">Phone Number</label>
                        <div className="relative">
                          <Phone size={14} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-brand-secondary/60" />
                          <input
                            type="tel"
                            required
                            placeholder="+61 400 000 000"
                            value={phone}
                            onChange={(e) => setPhone(e.target.value)}
                            className="w-full pl-10 pr-4 py-2 bg-brand-ink-black/40 border border-white/10 rounded-xl text-xs text-white placeholder-white/20 focus:outline-none focus:border-brand-primary"
                          />
                        </div>
                      </div>
                    </div>

                    <div>
                      <label className="block text-[10px] uppercase tracking-widest text-brand-secondary mb-1">Special Requests (Allergies, Occasions)</label>
                      <textarea
                        rows={2}
                        placeholder="Please advise if you have any raw fish allergies or special diets..."
                        value={specialRequests}
                        onChange={(e) => setSpecialRequests(e.target.value)}
                        className="w-full p-4 bg-brand-ink-black/40 border border-white/10 rounded-xl text-xs text-white placeholder-white/20 focus:outline-none focus:border-brand-primary resize-none"
                      />
                    </div>
                  </div>

                  {/* Submission and Policies */}
                  <div className="space-y-3 pt-2">
                    <button
                      type="submit"
                      className="w-full py-3.5 bg-brand-secondary hover:bg-white text-brand-deep-crimson font-bold rounded-full text-xs uppercase tracking-widest transition-all cursor-pointer shadow-lg hover:scale-[1.01]"
                    >
                      Secure Booking
                    </button>
                    <div className="flex items-start gap-2 text-[10px] text-brand-secondary/50 leading-relaxed">
                      <ShieldCheck size={14} className="text-brand-primary shrink-0 mt-0.5" />
                      <span>
                        Reservations are fully transferrable but non-refundable inside 48 hours of your slot. Last orders are 45 minutes prior to close. Thank you.
                      </span>
                    </div>
                  </div>

                </form>
              )}
            </AnimatePresence>
          </div>

          {/* Saved Bookings / Info Panel (Right) */}
          <div className="lg:col-span-5 p-8 bg-brand-ink-black/30 flex flex-col justify-between">
            <div className="space-y-6">
              <div>
                <span className="text-[10px] uppercase tracking-widest text-brand-primary font-bold block mb-1">My Seating</span>
                <h3 className="font-serif text-xl text-brand-secondary">Active Bookings</h3>
                <p className="text-[11px] text-brand-on-surface-variant leading-relaxed mt-1">
                  View or manage your active reservations at Sachi Japanese Restaurant.
                </p>
              </div>

              {savedReservations.length === 0 ? (
                <div className="p-6 rounded-xl border border-white/5 bg-brand-ink-black/20 text-center py-10">
                  <Calendar className="mx-auto text-brand-secondary/30 mb-3" size={28} />
                  <p className="text-xs text-brand-secondary/80 font-medium">No Active Bookings</p>
                  <p className="text-[10px] text-brand-on-surface-variant mt-1">Your reservation log is empty.</p>
                </div>
              ) : (
                <div className="space-y-4 max-h-[40vh] overflow-y-auto pr-1">
                  {savedReservations.map((res) => (
                    <motion.div
                      layout
                      key={res.id}
                      className="p-4 rounded-xl border border-white/10 bg-brand-deep-crimson/10 flex justify-between items-start gap-3"
                    >
                      <div className="space-y-1.5">
                        <div className="flex items-center gap-1.5">
                          <span className="text-xs font-bold text-white capitalize">{res.name}</span>
                          <span className="text-[9px] px-1.5 py-0.5 bg-brand-primary/10 text-brand-primary uppercase rounded-full tracking-widest">
                            {res.seatingPreference}
                          </span>
                        </div>
                        <div className="text-[11px] text-brand-secondary/90 space-y-0.5">
                          <p className="flex items-center gap-1.5">
                            <Calendar size={11} className="text-brand-primary/80" />
                            {res.date}
                          </p>
                          <p className="flex items-center gap-1.5">
                            <Clock size={11} className="text-brand-primary/80" />
                            {res.time} Seating
                          </p>
                          <p className="flex items-center gap-1.5">
                            <Users size={11} className="text-brand-primary/80" />
                            {res.guests} {res.guests === 1 ? 'Guest' : 'Guests'}
                          </p>
                        </div>
                      </div>
                      <button
                        onClick={() => handleDelete(res.id)}
                        className="p-1.5 hover:bg-white/5 rounded-lg text-brand-on-surface-variant hover:text-red-400 transition-colors"
                        title="Cancel reservation"
                      >
                        <Trash2 size={13} />
                      </button>
                    </motion.div>
                  ))}
                </div>
              )}
            </div>

            {/* Quick Location / Opening hours snippet */}
            <div className="mt-8 pt-6 border-t border-white/5 space-y-2 text-[11px] text-brand-secondary/70">
              <p className="font-bold text-brand-secondary">Need assistance?</p>
              <p>Email: <a href="mailto:kaiya@sachidon.com" className="text-brand-primary hover:underline">kaiya@sachidon.com</a></p>
              <p>Sachi Restaurant is located at 179 Queen St, Melbourne VIC 3000.</p>
            </div>

          </div>

        </div>

      </motion.div>
    </div>
  );
}
