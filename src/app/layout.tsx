import type { Metadata, Viewport } from 'next';
import localFont from 'next/font/local';
import World from '@/components/site/World';
import Cursor from '@/components/site/Cursor';
import Nav from '@/components/site/Nav';
import Footer from '@/components/site/Footer';
import Magnetism from '@/components/site/Magnetism';
import { MorphListener } from '@/components/site/MorphLink';
import { site } from '@/data/work';
import './globals.css';

const display = Bricolage_Grotesque({
  subsets: ['latin'],
  axes: ['wdth', 'opsz'],
  variable: '--font-display',
  display: 'swap',
});

const text = Newsreader({
  subsets: ['latin'],
  style: ['normal', 'italic'],
  variable: '--font-text',
  display: 'swap',
});

const name = site.fullName.join(' ');
const description =
  'Frontend and full-stack engineer in Lagos. Case studies of Plugr, Recova, PEDA, Trendora and Orbit, each with its own interactive WebGL world.';

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: `${name}, frontend engineer`, template: `%s | ${name}` },
  description,
  authors: [{ name }],
  icons: { icon: '/images/apex-dev-chevron.svg' },
  openGraph: { title: `${name}, frontend engineer`, description, type: 'website', url: site.url },
  twitter: { card: 'summary_large_image', title: `${name}, frontend engineer`, description, creator: '@Apexdev20' },
};

export const viewport: Viewport = {
  themeColor: '#0D1719',
  colorScheme: 'dark',
  width: 'device-width',
  initialScale: 1,
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${display.variable} ${text.variable}`}>
      <body>
        <World />
        <Nav />
        <main id="main">{children}</main>
        <Footer />
        <Cursor />
      </body>
    </html>
  );
}
