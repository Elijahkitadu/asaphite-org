import type { Metadata } from 'next'
import Link from 'next/link'
import { Heart, Church, Camera, Share2, Handshake, ArrowRight } from 'lucide-react'

export const metadata: Metadata = {
  title: 'Get Involved | The Asaphites Foundation',
  description: 'Ways to support our documentary storytelling work across Tanzania.',
}

const WAYS = [
  { icon: Heart, title: 'Give', text: 'Support our films and field visits with a bank transfer in TZS or USD.', href: '/donate', cta: 'See bank details' },
  { icon: Church, title: 'Partner as a Church', text: 'Host a screening, share our stories with your congregation and pray with us.', href: '/church', cta: 'Church partners' },
  { icon: Camera, title: 'Equipment & Skills', text: 'We need cameras, audio gear, editing help and transport to reach remote communities. If you can give gear or time, talk to us.', href: '/contact', cta: 'Offer help' },
  { icon: Share2, title: 'Share the Stories', text: 'Watch our films, share them with friends and tell others about the communities we visit.', href: '/stories', cta: 'Watch films' },
  { icon: Handshake, title: 'Support an Activity', text: 'Want to back a specific community need or project anywhere in Tanzania? Get in touch and we will plan it with you.', href: '/contact', cta: 'Contact the team' },
]

export default function GetInvolvedPage() {
  return (
    <main>
      <section className="bg-navy-800 pt-36 pb-20 text-center">
        <div className="container-narrow">
          <p className="section-eyebrow justify-center">Get Involved</p>
          <h1 className="font-heading font-bold text-white text-4xl sm:text-5xl mt-3">Help us tell stories that move people to act</h1>
          <p className="text-white/70 mt-5 max-w-2xl mx-auto">
            We are a young foundation with big hope. Every gift, share and conversation helps us reach one more community.
          </p>
        </div>
      </section>
      <section className="section-py bg-background">
        <div className="container-site grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {WAYS.map(({ icon: Icon, title, text, href, cta }) => (
            <Link key={title} href={href} className="group flex flex-col gap-4 p-7 rounded-2xl bg-white border border-gray-100 shadow-card hover:shadow-card-hover hover:-translate-y-1 hover:border-gold-400/50 transition-all duration-300">
              <span className="flex items-center justify-center w-12 h-12 rounded-xl bg-gold-400/15 text-gold-500"><Icon size={22} /></span>
              <h2 className="font-heading font-semibold text-navy-800 text-xl">{title}</h2>
              <p className="text-gray-500 text-sm leading-relaxed flex-1">{text}</p>
              <span className="inline-flex items-center gap-2 text-sm font-semibold font-heading text-gold-500 group-hover:gap-3 transition-all">
                {cta} <ArrowRight size={14} />
              </span>
            </Link>
          ))}
        </div>
      </section>
    </main>
  )
}
