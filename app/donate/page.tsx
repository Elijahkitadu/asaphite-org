import type { Metadata } from 'next'
import DonateDetails from '@/components/sections/donate/DonateDetails'

export const metadata: Metadata = {
  title: 'Donate | The Asaphites Foundation',
  description: 'Support The Asaphites Foundation by bank transfer (TZS or USD).',
}

export default function DonatePage() {
  return (
    <main className="pt-24">
      <DonateDetails />
    </main>
  )
}
