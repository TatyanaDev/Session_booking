import { Poppins, Kaisei_Tokumin } from 'next/font/google';
import React, { ReactNode } from 'react';
import type { Metadata } from 'next';
import './globals.css';

const poppins = Poppins({
  variable: '--font-poppins',
  weight: ['400', '500', '600'],
  subsets: ['latin'],
  display: 'swap',
});

const kaisei = Kaisei_Tokumin({
  variable: '--font-kaisei',
  weight: ['700'],
  subsets: ['latin'],
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'Session Booking',
  description: 'A responsive session booking app that lets users select a date and time slot, view availability up to 6 weeks ahead, and confirm appointments in just a few clicks.',
};

export default function RootLayout({ children }: Readonly<{ children: ReactNode }>) {
  return (
    <html lang="en">
      <body className={`${poppins.variable} ${kaisei.variable} antialiased`}>{children}</body>
    </html>
  );
}
