'use client'

import { useState } from 'react'
import { Copy, Check, Landmark, Heart } from 'lucide-react'
import { BANK_DETAILS } from '@/lib/foundation'

function CopyRow({ label, value }: { label: string; value: string }) {
  const [copied, setCopied] = useState(false)
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(value)
      setCopied(true)
      setTimeout(() => setCopied(false), 1800)
    } catch {}
  }
  return (
    <div className="flex items-center justify-between gap-4 py-3 border-b border-gray-100 last:border-0">
      <div className="min-w-0">
        <p className="text-xs uppercase tracking-wider text-gray-400 font-heading">{label}</p>
        <p className="font-semibold text-navy-800 break-words">{value}</p>
      </div>
      <button
        onClick={copy}
        className="shrink-0 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full border border-gray-200 text-xs font-semibold text-navy-800 hover:border-navy-800 transition-colors"
        aria-label={`Copy ${label}`}
      >
        {copied ? <Check size={13} className="text-green-600" /> : <Copy size={13} />}
        {copied ? 'Copied' : 'Copy'}
      </button>
    </div>
  )
}

export default function DonateDetails() {
  const b = BANK_DETAILS
  return (
    <section className="section-py bg-background">
      <div className="container-narrow flex flex-col gap-10">
        <div className="text-center flex flex-col items-center gap-4">
          <span className="flex items-center justify-center w-14 h-14 rounded-2xl bg-gold-400/15 text-gold-400">
            <Heart size={26} />
          </span>
          <h1 className="font-heading font-bold text-navy-800 text-3xl sm:text-4xl">Support Our Work</h1>
          <p className="text-gray-500 max-w-xl">
            Your gift helps us film, share and act on the stories of communities across Tanzania.
            You can give by bank transfer using the details below. If you have any question, or want
            to support a specific activity, please get in touch with the team.
          </p>
        </div>


        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          {[
            ['Films', 'Production, editing and equipment for new community stories.'],
            ['Field visits', 'Transport and travel so our team can reach remote villages.'],
            ['Follow-up', 'Connecting communities with partners who can help.'],
          ].map(([t, d]) => (
            <div key={t} className="rounded-2xl bg-white border border-gray-100 p-5 shadow-card">
              <p className="font-heading font-semibold text-navy-800">{t}</p>
              <p className="text-sm text-gray-500 mt-1 leading-relaxed">{d}</p>
            </div>
          ))}
        </div>

        <div className="rounded-2xl bg-white border border-gray-100 shadow-card p-6 sm:p-8">
          <div className="flex items-center gap-3 mb-4">
            <Landmark size={20} className="text-gold-400" />
            <h2 className="font-heading font-semibold text-navy-800 text-lg">Bank Transfer Details</h2>
          </div>
          <CopyRow label="Account Name" value={b.accountName} />
          {b.accounts.map((a) => (
            <CopyRow key={a.currency} label={`Account Number (${a.currency})`} value={a.number} />
          ))}
          <CopyRow label="Bank Name" value={b.bankName} />
          <CopyRow label="Branch Name" value={b.branchName} />
          <CopyRow label="Bank Address" value={b.bankAddress} />
          <CopyRow label="SWIFT Code" value={b.swift} />
        </div>

        <p className="text-center text-sm text-gray-500">
          After sending a donation, please email{' '}
          <a href="mailto:info@theasaphitesfoundation.org" className="font-semibold text-navy-800 underline">
            info@theasaphitesfoundation.org
          </a>{' '}
          so we can thank you and confirm receipt.
        </p>
        <div className="rounded-2xl bg-navy-800 text-center p-8">
          <p className="font-heading font-bold text-white text-xl">Thank you for believing in these stories.</p>
          <p className="text-white/65 text-sm mt-2">We will publish a simple report on how gifts were used.</p>
        </div>
      </div>
    </section>
  )
}
