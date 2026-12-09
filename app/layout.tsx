import type { Metadata, Viewport } from 'next';
import type { ReactNode } from 'react';
import { siteUrl } from '../lib/seo';
import './globals.css';

export const metadata: Metadata = {
  ...(siteUrl ? { metadataBase: new URL(siteUrl) } : {}),
  applicationName: 'Bowman Construction',
  manifest: '/site.webmanifest?v=bowman-silver',
  icons: {
    icon: [
      { url: '/assets/favicon.svg?v=bowman-silver', type: 'image/svg+xml' },
      { url: '/assets/favicon-48.png?v=bowman-silver', type: 'image/png', sizes: '48x48' },
    ],
    apple: '/assets/apple-touch-icon.png?v=bowman-silver',
  },
};

export const viewport: Viewport = { themeColor: '#326D90' };

export default function RootLayout({ children }: { children: ReactNode }) {
  return <html lang="en"><body>{children}</body></html>;
}
