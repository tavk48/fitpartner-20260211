import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'FitPartner - Find Your Fitness Accountability Partner',
  description: 'Connect with motivated individuals who share your fitness goals. Track progress together and achieve more.',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  )
}
