import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'TAYYAB MERN developer',
  description: 'Personal portfolio of Tayyab. im a MERN developer',
  generator: 'v0.dev',
  keywords: ['Tayyab', 'MERN', 'developer', 'portfolio'],
  openGraph: {
    title: 'TAYYAB MERN developer',
    description: 'Personal portfolio of Tayyab. im a MERN developer',
    type: 'website',
    url: 'https://portfolio-v0.vercel.app',
    siteName: 'TAYYAB MERN developer',
  },
  twitter: {
    title: 'TAYYAB MERN developer',
    description: 'Personal portfolio of Tayyab. im a MERN developer',
    card: 'summary_large_image',
    site: 'TAYYAB MERN developer',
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
