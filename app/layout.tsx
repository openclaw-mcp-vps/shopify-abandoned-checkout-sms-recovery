import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'SMS Recovery for Abandoned Shopify Checkouts',
  description: 'Automatically recover abandoned Shopify checkouts with personalized SMS messages and discount codes. Boost revenue by up to 15% on autopilot.'
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="eea448ae-d647-4fcf-93ed-9f41e137bcb6"></script>
      </head>
      <body style={{ backgroundColor: '#0d1117', color: '#c9d1d9', fontFamily: 'system-ui, -apple-system, sans-serif' }}>
        {children}
      </body>
    </html>
  )
}
