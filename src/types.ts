/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface MenuItem {
  id: string;
  name: string;
  jpName?: string;
  description: string;
  price: string;
  tags?: string[];
  image?: string;
}

export interface MenuCategory {
  id: string;
  title: string;
  subtitle: string;
  items: MenuItem[];
}

export interface Reservation {
  id: string;
  name: string;
  email: string;
  phone: string;
  date: string;
  time: string;
  guests: number;
  seatingPreference: 'counter' | 'table';
  specialRequests?: string;
  createdAt: string;
}

export type ModalType = 'menu' | 'reservations' | 'process' | 'about' | 'contact' | null;
