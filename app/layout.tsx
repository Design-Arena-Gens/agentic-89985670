import './globals.css'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Análisis Financiero - Cooperativa Hermes Gaibor',
  description: 'Indicadores financieros de la Cooperativa de Ahorro y Crédito Hermes Gaibor',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="es">
      <body>{children}</body>
    </html>
  )
}
