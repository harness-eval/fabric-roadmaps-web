import type { Metadata } from 'next';
import { assertWebStandInAllowed, loadWebConfig } from '@/lib/config';
import './globals.css';

assertWebStandInAllowed(loadWebConfig());

export const metadata: Metadata = {
  title: 'Fabric Roadmaps',
  description: 'Sign in and browse Fabric learning roadmaps',
};

export default function RootLayout({ children }: LayoutProps<'/'>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
