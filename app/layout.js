import './globals.css'
import { Inter } from 'next/font/google'
const inter = Inter({ subsets: ['latin'] })

export const metadata = {
  title: 'F Mastery',
  description: 'Learn French with an online tutor-teacher',
}

export default function RootLayout({ children }) {
  return (
    <html lang="en">     
      <head>
        <link rel='icon' href='favicon2.ico'/>
      </head>
      <body className={inter.className}>{children}</body>
    </html>
  )
}