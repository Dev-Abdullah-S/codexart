// import type { Metadata } from 'next';
// import { Plus_Jakarta_Sans, Inter } from 'next/font/google';
// import './globals.css';
// import ThemeRegistry from '@/theme/ThemeRegistry';
// import { ToastProvider } from '@/context/ToastContext';
// import Navbar from '@/components/layout/Navbar';
// import Footer from '@/components/layout/Footer';
// import ScrollToTop from '@/components/shared/ScrollToTop';

// const plusJakartaSans = Plus_Jakarta_Sans({
//   subsets: ['latin'],
//   weight: ['400', '500', '600', '700', '800'],
//   variable: '--font-heading',
//   display: 'swap',
//   preload: true,
// });

// const inter = Inter({
//   subsets: ['latin'],
//   weight: ['300', '400', '500', '600', '700'],
//   variable: '--font-body',
//   display: 'swap',
//   preload: true,
// });

// const siteUrl = 'https://codexart.studio';

// export const metadata: Metadata = {
//   metadataBase: new URL(siteUrl),
//   title: {
//     default: 'CodexArt — Bespoke Software & Autonomous AI Studio',
//     template: '%s | CodexArt Studio',
//   },
//   description:
//     'CodexArt is a boutique digital studio crafting high-converting web applications, bespoke design systems, and autonomous AI automation engines for visionary enterprises.',
//   keywords: [
//     'Digital Studio',
//     'Next.js Web Applications',
//     'AI Automation Agency',
//     'Design Systems',
//     'UI/UX Design Agency',
//     'Full Stack Engineering',
//     'Multi-Agent AI',
//     'LangChain LangGraph',
//     'React Development',
//     'SaaS Development',
//     'Growth Engineering',
//     'CodexArt',
//   ],
//   authors: [{ name: 'CodexArt Studio', url: siteUrl }],
//   creator: 'CodexArt Studio',
//   publisher: 'CodexArt Studio',
//   robots: {
//     index: true,
//     follow: true,
//     googleBot: {
//       index: true,
//       follow: true,
//       'max-video-preview': -1,
//       'max-image-preview': 'large',
//       'max-snippet': -1,
//     },
//   },
//   openGraph: {
//     title: 'CodexArt — Bespoke Software & Autonomous AI Studio',
//     description:
//       'We Bridge Code & Design to Scale Your Business. Crafting high-converting web apps, design systems, and autonomous AI engines.',
//     type: 'website',
//     url: siteUrl,
//     siteName: 'CodexArt Studio',
//     locale: 'en_US',
//     images: [
//       {
//         url: '/og-image.png',
//         width: 1200,
//         height: 630,
//         alt: 'CodexArt — Bespoke Software & Autonomous AI Studio',
//       },
//     ],
//   },
//   twitter: {
//     card: 'summary_large_image',
//     title: 'CodexArt — Bespoke Software & Autonomous AI Studio',
//     description: 'We Bridge Code & Design to Scale Your Business.',
//     images: ['/og-image.png'],
//     creator: '@codexartstudio',
//     site: '@codexartstudio',
//   },
//   alternates: {
//     canonical: siteUrl,
//   },
//   verification: {
//     google: 'your-google-site-verification',
//   },
//   category: 'technology',
// };

// const jsonLd = {
//   '@context': 'https://schema.org',
//   '@type': 'Organization',
//   name: 'CodexArt Studio',
//   url: siteUrl,
//   logo: `${siteUrl}/assets/images/logo.png`,
//   description:
//     'A boutique digital studio crafting high-converting web applications, bespoke design systems, and autonomous AI automation engines for visionary enterprises.',
//   foundingDate: '2022',
//   sameAs: [
//     'https://github.com/codexart',
//     'https://linkedin.com/company/codexart',
//     'https://twitter.com/codexartstudio',
//   ],
//   contactPoint: {
//     '@type': 'ContactPoint',
//     contactType: 'customer service',
//     email: 'hello@codexart.studio',
//     availableLanguage: 'English',
//   },
//   offers: {
//     '@type': 'Offer',
//     description: 'Custom software development, AI automation, and design systems',
//   },
//   areaServed: 'Worldwide',
//   knowsAbout: [
//     'Web Application Development',
//     'AI Automation',
//     'Design Systems',
//     'UI/UX Design',
//     'Full Stack Engineering',
//   ],
// };

// export default function RootLayout({
//   children,
// }: {
//   children: React.ReactNode;
// }) {
//   return (
//     <html lang="en" className={`${plusJakartaSans.variable} ${inter.variable}`} suppressHydrationWarning>
//       <head>
//         <link rel="icon" href="/favicon.ico" sizes="any" />
//         <link rel="icon" type="image/svg+xml" href="/favicon.svg" />
//         <link rel="apple-touch-icon" href="/apple-touch-icon.png" />
//         <link rel="manifest" href="/site.webmanifest" />
//         <meta name="theme-color" content="#4f46e5" />
//         <meta name="color-scheme" content="light" />
//         <link rel="preconnect" href="https://fonts.googleapis.com" />
//         <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
//         <script
//           type="application/ld+json"
//           dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
//         />
//       </head>
//       <body className="antialiased min-h-screen flex flex-col bg-[#fafbff] text-[#0f172a]">
//         <ThemeRegistry>
//           <ToastProvider>
//             <Navbar />
//             <main id="main-content" className="flex-grow pt-[64px]" role="main">
//               {children}
//             </main>
//             <Footer />
//             <ScrollToTop />
//           </ToastProvider>
//         </ThemeRegistry>
//       </body>
//     </html>
//   );
// }
import type { Metadata } from 'next';
import { Plus_Jakarta_Sans, Inter } from 'next/font/google';
import './globals.css';
import ThemeRegistry from '@/theme/ThemeRegistry';
import { ToastProvider } from '@/context/ToastContext';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import ScrollToTop from '@/components/shared/ScrollToTop';

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700', '800'],
  variable: '--font-heading',
  display: 'swap',
  preload: true,
});

const inter = Inter({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600', '700'],
  variable: '--font-body',
  display: 'swap',
  preload: true,
});

const siteUrl = 'https://codexart-five.vercel.app';

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: 'CodexArt — Bespoke Software & Autonomous AI Studio',
    template: '%s | CodexArt Studio',
  },
  description:
    'CodexArt is a boutique digital studio crafting high-converting web applications, bespoke design systems, and autonomous AI automation engines for visionary enterprises.',
  keywords: [
    'Digital Studio',
    'Next.js Web Applications',
    'AI Automation Agency',
    'Design Systems',
    'UI/UX Design Agency',
    'Full Stack Engineering',
    'Multi-Agent AI',
    'LangChain LangGraph',
    'React Development',
    'SaaS Development',
    'Growth Engineering',
    'CodexArt',
  ],
  authors: [{ name: 'CodexArt Studio', url: siteUrl }],
  creator: 'CodexArt Studio',
  publisher: 'CodexArt Studio',
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  openGraph: {
    title: 'CodexArt — Bespoke Software & Autonomous AI Studio',
    description:
      'We Bridge Code & Design to Scale Your Business. Crafting high-converting web apps, design systems, and autonomous AI engines.',
    type: 'website',
    url: siteUrl,
    siteName: 'CodexArt Studio',
    locale: 'en_US',
    images: [
      {
        url: '/og-image.png',
        width: 1200,
        height: 630,
        alt: 'CodexArt — Bespoke Software & Autonomous AI Studio',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'CodexArt — Bespoke Software & Autonomous AI Studio',
    description: 'We Bridge Code & Design to Scale Your Business.',
    images: ['/og-image.png'],
    creator: '@codexartstudio',
    site: '@codexartstudio',
  },
  alternates: {
    canonical: siteUrl,
  },
  verification: {
    google: '1Ji3Z9_tP8M6QQKJufFz9XZt0XnWzKjMQfbzeRe8ocg',
  },
  category: 'technology',
};

const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'Organization',
  name: 'CodexArt Studio',
  url: siteUrl,
  logo: `${siteUrl}/assets/images/logo.png`,
  description:
    'A boutique digital studio crafting high-converting web applications, bespoke design systems, and autonomous AI automation engines for visionary enterprises.',
  foundingDate: '2022',
  sameAs: [
    'https://github.com/codexart',
    'https://linkedin.com/company/codexart',
    'https://twitter.com/codexartstudio',
  ],
  contactPoint: {
    '@type': 'ContactPoint',
    contactType: 'customer service',
    email: 'hello@codexart.studio',
    availableLanguage: 'English',
  },
  offers: {
    '@type': 'Offer',
    description: 'Custom software development, AI automation, and design systems',
  },
  areaServed: 'Worldwide',
  knowsAbout: [
    'Web Application Development',
    'AI Automation',
    'Design Systems',
    'UI/UX Design',
    'Full Stack Engineering',
  ],
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${plusJakartaSans.variable} ${inter.variable}`} suppressHydrationWarning>
      <head>
        <link rel="icon" href="/favicon.ico" sizes="any" />
        <link rel="icon" type="image/svg+xml" href="/favicon.svg" />
        <link rel="apple-touch-icon" href="/apple-touch-icon.png" />
        <link rel="manifest" href="/site.webmanifest" />
        <meta name="theme-color" content="#4f46e5" />
        <meta name="color-scheme" content="light" />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="antialiased min-h-screen flex flex-col bg-[#fafbff] text-[#0f172a]">
        <ThemeRegistry>
          <ToastProvider>
            <Navbar />
            <main id="main-content" className="flex-grow pt-[64px]" role="main">
              {children}
            </main>
            <Footer />
            <ScrollToTop />
          </ToastProvider>
        </ThemeRegistry>
      </body>
    </html>
  );
}
