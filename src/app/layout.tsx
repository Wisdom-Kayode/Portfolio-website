import './globals.css'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Wisdom Femi Kayode | Software Engineer & Community Builder',
  description: 'Software projects, student mentorship, and technology communities in Sierra Leone.',
}

const initializeTheme = `try {
  if (localStorage.getItem('portfolio-theme') === 'light') {
    document.documentElement.dataset.theme = 'light'
  }
} catch {}`

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" data-theme="dark" suppressHydrationWarning>
      <head><script dangerouslySetInnerHTML={{ __html: initializeTheme }} /></head>
      <body>{children}</body>
    </html>
  )
}
