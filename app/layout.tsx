import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Alexander Zmyewski | React Native Developer',
  description: 'Personal portfolio of Alexander Zmyewski, Senior React Native & Full-Stack Mobile Developer. I build high-performing, cross-platform mobile applications for iOS and Android.',
  generator: 'v0.dev',
  keywords: [
    'Alexander Zmyewski',
    'React Native',
    'Mobile Developer',
    'iOS',
    'Android',
    'Full-Stack',
    'Portfolio'
  ],
  openGraph: {
    title: 'Alexander Zmyewski | React Native Developer',
    description: 'Senior React Native & Full-Stack Developer specializing in cross-platform mobile apps for iOS and Android.',
    type: 'website',
    url: 'https://alexz-portfolio.vercel.app', // replace with your real deployed URL
    siteName: 'Alexander Zmyewski Portfolio',
  },
  twitter: {
    title: 'Alexander Zmyewski | React Native Developer',
    description: 'Portfolio of Alexander Zmyewski, building scalable, high-performance mobile applications.',
    card: 'summary_large_image',
    site: '@alexzmyewski', // replace with your actual Twitter handle if you have one
  },
}


export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  )
}
