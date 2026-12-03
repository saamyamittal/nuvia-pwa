import type { Metadata, Viewport } from 'next';
import './globals.css';
import { ServiceWorkerRegister } from './sw-register';

export const metadata: Metadata = {
  title: 'nuvia — room for every feeling',
  description: 'A playful, private space for emotional wellness and self-reflection.',
  applicationName: 'nuvia',
  manifest: '/manifest.webmanifest',
  icons: { icon: '/icons/icon.svg', apple: '/icons/icon.svg' },
};
export const viewport: Viewport = {
  themeColor: '#f8f6ff',
  width: 'device-width',
  initialScale: 1,
};
export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body><ServiceWorkerRegister />{children}</body></html>;
}
