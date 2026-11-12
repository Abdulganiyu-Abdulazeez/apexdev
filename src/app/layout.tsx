import type { Metadata, Viewport } from 'next';
import { ThemeProvider } from '@/components/theme/ThemeProvider';
import './globals.css';

export const metadata: Metadata = {
  metadataBase: new URL('https://apexdev-nine.vercel.app'),
  title: 'Apexdev // Full-Stack Developer',
  description:
    'Full-Stack Developer. Building fast, responsive web applications, interactive 3D WebGL interfaces with Three.js, and reliable backends.',
  keywords: [
    'Apexdev',
    'Full-Stack Developer',
    'Full Stack Developer',
    'Three.js',
    'Next.js 15',
    'React 19',
    'TypeScript',
    'Tailwind CSS',
    'Node.js',
    'PostgreSQL',
  ],
  authors: [{ name: 'Apexdev' }],
  icons: {
    icon: '/images/apex-dev-chevron.svg',
    shortcut: '/images/apex-dev-chevron.svg',
    apple: '/images/apex-dev-chevron.svg',
  },
  openGraph: {
    title: 'Apexdev // Full-Stack Developer Portfolio',
    description:
      'High-performance web applications, interactive 3D WebGL experiences, and scalable system architectures.',
    type: 'website',
    url: 'https://apexdev-nine.vercel.app',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Apexdev // Full-Stack Developer Portfolio',
    description:
      'High-performance web applications and interactive 3D WebGL interfaces.',
    creator: '@Apexdev20',
  },
};

export const viewport: Viewport = {
  themeColor: [
    { media: '(prefers-color-scheme: dark)', color: '#09090b' },
    { media: '(prefers-color-scheme: light)', color: '#f8fafc' },
  ],
  width: 'device-width',
  initialScale: 1,
  maximumScale: 5,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark" suppressHydrationWarning>
      <body className="bg-slate-50 dark:bg-zinc-950 text-slate-900 dark:text-zinc-100 antialiased min-h-screen selection:bg-indigo-500 selection:text-white transition-colors duration-300">
        <ThemeProvider>{children}</ThemeProvider>
      </body>
    </html>
  );
}
