import type { Metadata, Viewport } from 'next';
import { IBM_Plex_Mono, Inter, Space_Grotesk } from 'next/font/google';
import { SITE_URL, site } from '@/lib/site';
import './styles/styles.css';
import './styles/motion.css';
import './styles/extras.css';

const display = Space_Grotesk({ subsets: ['latin'], weight: ['400', '500', '700'], variable: '--font-display', display: 'swap' });
const text = Inter({ subsets: ['latin'], weight: ['400', '500', '600'], variable: '--font-text', display: 'swap' });
const mono = IBM_Plex_Mono({ subsets: ['latin'], weight: ['400', '500'], variable: '--font-mono', display: 'swap' });

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: { default: site.title, template: `%s | ${site.name}` },
  description: site.description,
  applicationName: site.name,
  keywords: [...site.keywords],
  authors: [{ name: site.name, url: SITE_URL }],
  creator: site.name,
  publisher: site.name,
  category: 'technology',
  alternates: { canonical: '/', languages: { 'pt-BR': '/' } },
  formatDetection: { telephone: false, email: false, address: false },
  openGraph: {
    type: 'website',
    url: '/',
    siteName: site.name,
    locale: site.locale,
    title: site.shortTitle,
    description: site.description,
    images: [{ url: '/img/og-pulso-1200x630.jpg', width: 1200, height: 630, alt: site.ogImage.alt }],
  },
  twitter: {
    card: 'summary_large_image',
    title: site.shortTitle,
    description: site.description,
    images: ['/img/og-pulso-1200x630.jpg'],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, 'max-image-preview': 'large', 'max-snippet': -1, 'max-video-preview': -1 },
  },
};

export const viewport: Viewport = {
  themeColor: '#0B0B0B',
  colorScheme: 'dark',
  width: 'device-width',
  initialScale: 1,
};

// Liga o modo "movimento" antes da hidratação (evita flash) e libera o conteúdo se algo falhar.
const motionBoot = `if(!matchMedia('(prefers-reduced-motion: reduce)').matches){var d=document.documentElement;d.classList.add('motion','is-loading');setTimeout(function(){d.classList.remove('is-loading')},4000)}`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-BR" className={`${display.variable} ${text.variable} ${mono.variable}`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: motionBoot }} />
      </head>
      <body>{children}</body>
    </html>
  );
}
