import type { Metadata } from 'next'
import { Geist, Geist_Mono, Inter, Plus_Jakarta_Sans } from 'next/font/google'
import { Analytics } from '@vercel/analytics/next'
import { ThemeProvider } from '@/components/theme-provider'
import { AuthProvider } from '@/lib/auth-context'
import { StructuredData } from '@/components/structured-data'
import './globals.css'

const _inter = Inter({ subsets: ["latin"] });
const _plusJakartaSans = Plus_Jakarta_Sans({ subsets: ["latin"] });
const _geistMono = Geist_Mono({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: 'CampusLink - Your Campus, Connected | Nigerian Students Platform',
  description: 'Join 10,000+ Nigerian students on CampusLink. Share resources, ace exams, find internships, study with peers, buy/sell campus essentials, and unlock scholarship opportunities across 50+ universities.',
  keywords: 'Campus Link, Nigerian students, university community, study resources, past questions, student marketplace, internships, scholarships, exam preparation',
  generator: 'v0.app',
  icons: {
    icon: 'https://ik.imagekit.io/7ycjzz1lf/campusLink%20logoo.jpg',
    apple: 'https://ik.imagekit.io/7ycjzz1lf/campusLink%20logoo.jpg',
  },
  viewport: {
    width: 'device-width',
    initialScale: 1.0,
    maximumScale: 5.0,
  },
  charset: 'utf-8',
  authors: [{ name: 'CampusLink Team' }],
  creator: 'CampusLink',
  publisher: 'CampusLink',
  formatDetection: {
    email: false,
    telephone: false,
    address: false,
  },
  openGraph: {
    type: 'website',
    locale: 'en_NG',
    url: 'https://campuslink.ng',
    siteName: 'CampusLink',
    title: 'CampusLink - Your Campus, Connected',
    description: 'The all-in-one platform for Nigerian campus students. Access past questions, join study groups, find jobs, trade campus essentials, and discover scholarships.',
    images: [{
      url: 'https://ik.imagekit.io/7ycjzz1lf/onboarding-hero.jpg',
      width: 1200,
      height: 630,
      alt: 'CampusLink - Your Campus, Connected',
      type: 'image/jpeg',
    }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'CampusLink - Your Campus, Connected',
    description: 'Join 10,000+ Nigerian students building a connected campus community',
    images: ['https://ik.imagekit.io/7ycjzz1lf/onboarding-hero.jpg'],
    creator: '@campuslink',
  },
  alternates: {
    canonical: 'https://campuslink.ng',
  },
  robots: {
    index: true,
    follow: true,
    nocache: false,
    googleBot: {
      index: true,
      follow: true,
      'max-image-preview': 'large',
      'max-snippet': -1,
      'max-video-preview': -1,
    },
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <StructuredData />
      </head>
      <body className="font-sans antialiased bg-white dark:bg-black transition-colors duration-300">
        <AuthProvider>
          <ThemeProvider attribute="class" defaultTheme="light">
            {children}
          </ThemeProvider>
        </AuthProvider>
        <Analytics />
      </body>
    </html>
  )
}
