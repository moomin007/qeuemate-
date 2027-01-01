import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'QueueMate — Smart bookings. Less waiting.',
  description: 'Book appointments and track walk-in queues at local businesses with QueueMate.',
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>;
}
