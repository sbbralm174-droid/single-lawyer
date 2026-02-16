// app/layout.js
import { Inter, Playfair_Display } from 'next/font/google'
import './globals.css'
import Header from '@/components/sections/Header'
import Footer from '@/components/sections/Footer'
import { ThemeProvider } from '@/components/ui/ThemeProvider'
import QuickActions from '@/components/ui/QuickActions'

const inter = Inter({ 
  subsets: ['latin'],
  variable: '--font-inter'
})

const playfair = Playfair_Display({
  subsets: ['latin'],
  variable: '--font-playfair'
})

export const metadata = {
  title: 'Law Office | Trusted Legal Advocacy',
  description: 'Experienced legal counsel specializing in corporate law, litigation, and intellectual property. Professional legal services with a track record of success.',
}

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${inter.variable} ${playfair.variable}`}>
      <body className="font-sans antialiased">
        <ThemeProvider>
          <div className="min-h-screen bg-white dark:bg-gray-900 transition-colors duration-300">
            <Header />
            <main className="pt-16">{children}</main>
            <Footer />
            <QuickActions />
          </div>
        </ThemeProvider>
      </body>
    </html>
  )
}