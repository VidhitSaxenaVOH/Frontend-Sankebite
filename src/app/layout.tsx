// app/layout.tsx or pages/_app.tsx
import Navbar from './components/Navbar'
import './globals.css' // Make sure this path is correct
import { ClerkProvider } from '@clerk/nextjs'

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <ClerkProvider>
         <Navbar />
      <html lang="en">
        <body>{children}</body>
      </html>
    </ClerkProvider>
  )
}