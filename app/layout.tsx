import type { Metadata, Viewport } from "next";
import { Manrope, JetBrains_Mono } from "next/font/google"
import './globals.css'
import React from "react";

const manrope = Manrope({
  subsets: ['latin'],
  variable: '--font-sans',
  display: 'swap'
})

const jetbrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  variable: '--font-mono',
  display: 'swap'
})

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? 'https://hexagono8.cl'

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: 'HEXAGONO 8 — Estudio de software para pymes',
  description:
    'Estudio independiente de software para pymes. Construimos sistemas, integraciones y plataformas a medida. Código propio y propiedad del cliente al completar el pago.',
}


export const viewport: Viewport = {
  themeColor: '#0A0A0A',
  width: 'device-width',
  initialScale: 1,
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="es" className={`${manrope.variable} ${jetbrainsMono.variable}`}>
      <body className="font-sans antialiased bg-card">
        {children}
      </body>
    </html>
  )
}

