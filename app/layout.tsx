import type { ReactNode } from 'react';
import { Providers } from './providers';
import { VlibeOverridesScript } from '@/components/VlibeOverridesScript';
import { initializeDatabase } from '@/lib/db-setup';
// Import Vlibe Edit Mode script for Builder integration (REQUIRED)
import '@/lib/vlibe-edit-mode';
import './globals.css';

// Initialize database on server start (runs once)
if (typeof window === 'undefined') {
  initializeDatabase().catch(console.error);
}

export const metadata = {
  title: 'Duma Manzi - Luxury Safari Lodge & Wilderness Retreat',
  description: 'Experience the ultimate South African wilderness escape at Duma Manzi. Luxury safari lodges, pristine nature, and unforgettable wildlife encounters.',
  keywords: 'safari lodge, South Africa, wilderness retreat, luxury accommodation, wedding venue',
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <head>
        <VlibeOverridesScript />
      </head>
      <body>
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
