'use client'

import { usePathname } from 'next/navigation'
import LeadPopup from './LeadPopup'


export default function ConditionalPopup() {
  const pathname = usePathname()

  if (pathname !== '/') return null

  return <LeadPopup />
}
