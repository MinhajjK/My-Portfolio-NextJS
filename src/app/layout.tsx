import { seo } from '@/lib/content';

import '../styles/globals.css';
import type { Metadata } from 'next';
import { Archivo, Mrs_Saint_Delafield } from 'next/font/google';

// One variable grotesque for everything, from the giant name down to the body text; self-hosted by next/font.
const archivo = Archivo({
  subsets: ['latin'],
  axes: ['wdth'],
  variable: '--font-sans',
  display: 'swap',
});

// A handwritten script for the signature in the top-left corner.
const signature = Mrs_Saint_Delafield({
  subsets: ['latin'],
  weight: '400',
  variable: '--font-signature',
  display: 'swap',
});

export const metadata: Metadata = {
  title: seo.title,
  description: seo.description,
  authors: [{ name: 'Minhaj Khalil' }],
  themeColor: '#12060e',
  colorScheme: 'dark',
  metadataBase: new URL(seo.url),
  alternates: { canonical: seo.url },
  openGraph: {
    type: 'website',
    url: seo.url,
    title: seo.title,
    description: seo.description,
    images: seo.image,
    siteName: 'Minhaj Khalil',
  },
  twitter: {
    card: 'summary_large_image',
    title: seo.title,
    description: seo.description,
    images: seo.image,
  },
  icons: [
    {
      rel: 'apple-touch-icon',
      sizes: '120x120',
      url: '/favicons/apple-touch-icon.png',
    },
    {
      rel: 'icon',
      type: 'image/png',
      sizes: '192x192',
      url: '/favicons/android-chrome-192x192.png',
    },
    {
      rel: 'icon',
      type: 'image/png',
      sizes: '32x32',
      url: '/favicons/favicon-32x32.png',
    },
    { rel: 'icon', url: '/favicons/favicon.ico' },
  ],
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`${archivo.variable} ${signature.variable}`}
      suppressHydrationWarning
    >
      <head>
        {/* Marks that scripts run, so reveal styles never hide content when they don't. */}
        <script
          dangerouslySetInnerHTML={{
            __html: "document.documentElement.classList.add('js')",
          }}
        />
      </head>
      <body>{children}</body>
    </html>
  );
}
