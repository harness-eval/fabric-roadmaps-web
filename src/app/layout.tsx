import type { Metadata } from 'next';
import { Poppins, Roboto } from 'next/font/google';
import { assertWebStandInAllowed, loadWebConfig } from '@/lib/config';
import './globals.css';

assertWebStandInAllowed(loadWebConfig());

const poppins = Poppins({
  subsets: ['latin'],
  weight: ['600'],
  variable: '--font-poppins',
  display: 'swap',
});

const roboto = Roboto({
  subsets: ['latin'],
  weight: ['400', '600', '700'],
  variable: '--font-roboto',
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'Fabric Roadmaps',
  description: 'Sign in and browse Fabric learning roadmaps',
};

export default function RootLayout({ children }: LayoutProps<'/'>) {
  return (
    <html lang="en" className={`${poppins.variable} ${roboto.variable}`}>
      <body>{children}</body>
    </html>
  );
}
