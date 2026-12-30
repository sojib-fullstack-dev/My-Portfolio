import type { Metadata } from 'next';
import { Archivo, Bricolage_Grotesque, JetBrains_Mono, Newsreader } from 'next/font/google';

const bricolage = Bricolage_Grotesque({ variable: '--font-bricolage', subsets: ['latin'], weight: ['500', '700', '800'] });
const archivo = Archivo({ variable: '--font-archivo', subsets: ['latin'], weight: ['400', '500', '600', '700'] });
const newsreader = Newsreader({ variable: '--font-newsreader', subsets: ['latin'], style: ['italic'], weight: ['500', '600'] });
const jetbrainsMono = JetBrains_Mono({ variable: '--font-jetbrains-mono', subsets: ['latin'], weight: ['500', '700'] });
import './globals.css';
import { Footer } from '@/components/Footer';
import { Navbar } from '@/components/Navbar';
import { CursorChip } from '@/components/CursorChip';
import { Preloader } from '@/components/Preloader';

const SITE_URL = 'https://sojib-fullstack-dev.vercel.app';

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: 'Samiul Hasan Sojib | Full Stack Developer',
  description:
    'Portfolio of Samiul Hasan Sojib, a Full Stack Developer building responsive, user-friendly web applications with the MERN stack and Next.js.',
  applicationName: 'Samiul Hasan Sojib Portfolio',
  keywords: [
    'Samiul Hasan Sojib',
    'Full Stack Developer',
    'MERN Stack',
    'Next.js',
    'React',
    'TypeScript',
    'Node.js',
    'MongoDB',
  ],
  authors: [{ name: 'Samiul Hasan Sojib', url: SITE_URL }],
  creator: 'Samiul Hasan Sojib',
  alternates: {
    canonical: '/',
  },
  icons: {
    icon: [
      { url: '/icon.png', type: 'image/png', sizes: '256x256' },
      { url: '/favicon.ico', sizes: 'any' },
    ],
    apple: [{ url: '/apple-icon.png', type: 'image/png', sizes: '180x180' }],
  },
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: SITE_URL,
    siteName: 'Samiul Hasan Sojib Portfolio',
    title: 'Samiul Hasan Sojib | Full Stack Developer',
    description:
      'Portfolio of Samiul Hasan Sojib, a Full Stack Developer building responsive, user-friendly web applications with the MERN stack and Next.js.',
    images: [
      {
        url: '/assets/og-image.png',
        width: 1200,
        height: 630,
        alt: 'Samiul Hasan Sojib — Full Stack Developer',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Samiul Hasan Sojib | Full Stack Developer',
    description:
      'Portfolio of Samiul Hasan Sojib, a Full Stack Developer building responsive, user-friendly web applications with the MERN stack and Next.js.',
    images: ['/assets/og-image.png'],
    creator: '@sojib_fullstack',
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
};

const personJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'Person',
  name: 'Samiul Hasan Sojib',
  url: SITE_URL,
  jobTitle: 'Full Stack Developer',
  description:
    'Full Stack Developer specializing in the MERN stack and Next.js, building responsive web applications from frontend to backend.',
  sameAs: [
    'https://github.com/sojib-fullstack-dev',
    'https://www.linkedin.com/in/samiul-hasan-sojib/',
    'https://www.facebook.com/sojib.fullstack.dev',
    'https://x.com/sojib_fullstack',
    'https://www.youtube.com/@Coding_With_Sojib',
    'https://www.instagram.com/sojib.fullstack.dev',
  ],
};

export default function RootLayout({ children }: LayoutProps<'/'>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${bricolage.variable} ${archivo.variable} ${newsreader.variable} ${jetbrainsMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <script
          dangerouslySetInnerHTML={{
            __html:
              "try{var t=localStorage.getItem('theme');if(t==='dark'||(!t&&window.matchMedia('(prefers-color-scheme: dark)').matches)){document.documentElement.classList.add('dark')}}catch(e){}",
          }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }}
        />
        <script
          dangerouslySetInnerHTML={{
            __html:
              "try{if(sessionStorage.getItem('shs-intro-seen')||window.matchMedia('(prefers-reduced-motion: reduce)').matches){document.documentElement.classList.add('preloader-skip')}else{sessionStorage.setItem('shs-intro-seen','1')}}catch(e){document.documentElement.classList.add('preloader-skip')}",
          }}
        />
        <Preloader />
        <CursorChip />
        <a
          href="#main-content"
          className="fixed left-4 top-3 z-[100] -translate-y-20 border-2 border-black bg-[#3b82f6] px-4 py-2 text-sm font-bold text-white transition-transform focus:translate-y-0"
        >
          Skip to content
        </a>
        <Navbar />
        <main id="main-content" className="flex-1">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}
