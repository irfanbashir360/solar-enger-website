import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Solar Enger - Premium Solar Equipment in Saudi Arabia',
  description: 'Professional solar panels, equipment, and installation services in Saudi Arabia',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return children;
}