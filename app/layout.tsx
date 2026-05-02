import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Incident Response Checklist Generator',
  description: 'Generate incident response checklists from past outages using AI. Built for DevOps teams, SREs, and startup CTOs.'
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="8feb01ae-cda5-4333-b2a2-4f54bad8c341"></script>
      </head>
      <body>{children}</body>
    </html>
  )
}
