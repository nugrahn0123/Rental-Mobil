import { Plus_Jakarta_Sans, Space_Grotesk } from 'next/font/google'
import './globals.css'

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ['latin'],
  variable: '--font-sans'
})

const spaceGrotesk = Space_Grotesk({
  subsets: ['latin'],
  variable: '--font-display'
})

export const metadata = {
  title: 'PrimeDrive Rental Mobil',
  description: 'Company profile dan booking rental mobil PrimeDrive dengan armada premium dan layanan cepat.'
}

export default function RootLayout({ children }) {
  return (
    <html lang="id">
      <body className={`${plusJakartaSans.variable} ${spaceGrotesk.variable}`}>
        <main>{children}</main>
      </body>
    </html>
  )
}