import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  metadataBase: new URL('https://pamstudio.vercel.app'),
  title: {
    default: 'PAMStudio (PAM Studio) — AI Web & Software Portfolio',
    template: '%s | PAMStudio',
  },
  description:
    'PAMStudio (PAM Studio) builds interactive web apps, clean modern interfaces, and AI software with Next.js.',
  applicationName: 'PAMStudio',
  alternates: {
    canonical: '/',
  },
  keywords: [
    'PAMStudio',
    'PAM Studio',
    'PAMStudio Portfolio',
    'AI Web Development',
    'Next.js Developer',
    'Tailwind CSS',
  ],
  icons: {
    icon: '/icon.png',
  },
  openGraph: {
    title: 'PAMStudio (PAM Studio) • AI Web Development & Interactive Software',
    description:
      'PAMStudio (PAM Studio) builds interactive web apps, clean modern interfaces, and AI software with Next.js.',
    url: 'https://pamstudio.vercel.app',
    siteName: 'PAMStudio',
    images: [
      {
        url: '/icon.png',
        width: 1080,
        height: 1080,
        alt: 'PAMStudio Logo',
      },
    ],
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'PAMStudio (PAM Studio) • AI Web Development & Interactive Software',
    description:
      'PAMStudio (PAM Studio) builds interactive web apps, clean modern interfaces, and AI software with Next.js.',
    images: ['/icon.png'],
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  const websiteSchema = {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    name: 'PAMStudio',
    alternateName: ['PAM Studio', 'PAMStudio Developer'],
    url: 'https://pamstudio.vercel.app',
  }

  return (
    <html lang="en">
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteSchema) }}
        />
      </head>
      <body className="bg-[#0C1622] text-white antialiased">
        {children}
      </body>
    </html>
  )
}
