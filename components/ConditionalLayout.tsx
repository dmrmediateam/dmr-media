'use client'

import { usePathname } from 'next/navigation'
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'
import ApplyModal from '@/components/ApplyModal'

export default function ConditionalLayout({ children }: { children: React.ReactNode }) {
  // Paid landing pages carry no site navigation: every link on them is a conversion.
  const pathname = usePathname()
  const isLanding = pathname?.startsWith('/landing') ?? false
  // /lp pages also drop the navigation, but keep the site footer.
  const isLp = pathname?.startsWith('/lp/') ?? false

  return (
    <>
      {isLanding || isLp ? null : <Navbar />}
      <ApplyModal />
      <div className="min-h-screen">
        {children}
      </div>
      {isLanding ? null : <Footer />}
    </>
  )
}
