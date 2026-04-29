import type { Metadata } from 'next'
import './globals.css'
import { ToastProvider } from '@/lib/toast'
import { Sidebar } from '@/components/layout/Sidebar'
import { Topbar } from '@/components/layout/Topbar'

export const metadata: Metadata = {
  title: 'Bloom Admin — AI Timeline Engine',
  description: 'Bloom platform administration panel',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="bg-cream text-ink flex min-h-screen">
        <ToastProvider>
          <Sidebar />
          <main className="ml-[238px] flex-1 flex flex-col min-h-screen">
            <Topbar />
            <div className="p-7 flex-1 animate-fade-up">
              {children}
            </div>
          </main>
        </ToastProvider>
      </body>
    </html>
  )
}
