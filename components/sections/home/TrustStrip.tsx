import Link from 'next/link'
import { ShieldCheck, MapPin, Landmark, MessageCircle } from 'lucide-react'
import { SITE_WHATSAPP } from '@/lib/constants'

const ITEMS = [
  { icon: ShieldCheck, title: 'Officially Registered', text: 'Reg. No. 00NGO/R/10116, Tanzania' },
  { icon: MapPin, title: 'Based in Arusha', text: 'Mashariki Street, Muriet Ward' },
  { icon: Landmark, title: 'Transparent Giving', text: 'Donate directly to our NBC account', href: '/donate' },
  { icon: MessageCircle, title: 'Talk to Us', text: 'Reply within a day on WhatsApp', href: `https://wa.me/${SITE_WHATSAPP.replace(/\D/g, '')}` },
]

export default function TrustStrip() {
  return (
    <section className="bg-navy-800 border-y border-white/10" aria-label="Why trust us">
      <div className="container-site py-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {ITEMS.map(({ icon: Icon, title, text, href }) => {
          const inner = (
            <div className="flex items-start gap-3">
              <span className="flex items-center justify-center w-10 h-10 rounded-xl bg-gold-400/15 text-gold-400 shrink-0">
                <Icon size={20} />
              </span>
              <div>
                <p className="font-heading font-semibold text-white text-sm">{title}</p>
                <p className="text-white/60 text-xs mt-0.5 leading-relaxed">{text}</p>
              </div>
            </div>
          )
          return href ? (
            <Link key={title} href={href} className="hover:opacity-80 transition-opacity">{inner}</Link>
          ) : (
            <div key={title}>{inner}</div>
          )
        })}
      </div>
    </section>
  )
}
