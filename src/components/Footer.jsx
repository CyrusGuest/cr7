import { useState } from 'react'
import { CONTRACT_ADDRESS } from '../constants'

export default function Footer() {
  const [copied, setCopied] = useState(false)
  const handleCopy = () => {
    navigator.clipboard.writeText(CONTRACT_ADDRESS)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  const links = [
    { label: 'Legacy', href: '#legacy' },
    { label: 'Archive', href: '#vault' },
    { label: 'About', href: '#about' },
    { label: 'How to Buy', href: '#how-to-buy' },
    { label: 'Community', href: '#community' },
  ]

  return (
    <footer className="relative">
      <div className="h-px bg-gradient-to-r from-transparent via-cr7-gold/10 to-transparent" />

      <div className="bg-cr7-black">
        <div className="max-w-6xl mx-auto px-6 sm:px-10 lg:px-8 py-14 md:py-20">
          {/* Top row */}
          <div className="flex flex-col md:flex-row items-start justify-between gap-10 mb-14">
            {/* Brand */}
            <div className="max-w-xs">
              <div className="flex items-baseline gap-1.5 mb-4">
                <span className="text-xl font-black text-cr7-gold tracking-tight">
                  CR7
                </span>
                <span className="text-[9px] font-medium text-cr7-text-secondary/30 uppercase tracking-[0.2em]">
                  Coin
                </span>
              </div>
              <p className="text-cr7-text-secondary/25 text-[12px] leading-[1.8]">
                A fan-made memecoin celebrating CR7's legacy and his final World
                Cup campaign. Built for the community, by the community.
              </p>
            </div>

            {/* Nav links — horizontal */}
            <nav className="flex flex-wrap gap-x-8 gap-y-3">
              {links.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  className="text-[11px] text-cr7-text-secondary/25 hover:text-cr7-text-secondary/50 transition-colors duration-300 uppercase tracking-[0.15em] font-medium"
                >
                  {link.label}
                </a>
              ))}
            </nav>
          </div>

          {/* Contract address */}
          <div className="mb-10">
            <span className="text-[9px] text-cr7-text-secondary/25 uppercase tracking-[0.4em] font-medium block mb-3">
              Contract Address
            </span>
            <button
              onClick={handleCopy}
              className="group inline-flex items-center gap-3 gradient-border bg-cr7-dark/40 rounded-lg px-4 py-2.5 hover:bg-cr7-dark/70 transition-colors duration-300 max-w-full"
            >
              <code className="text-cr7-gold/60 text-[11px] sm:text-xs font-mono truncate">
                {CONTRACT_ADDRESS}
              </code>
              <span className="text-cr7-text-secondary/30 group-hover:text-cr7-gold/50 transition-colors shrink-0">
                {copied ? (
                  <svg className="w-3.5 h-3.5 text-cr7-gold/70" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                ) : (
                  <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z" />
                  </svg>
                )}
              </span>
            </button>
          </div>

          {/* Divider */}
          <div className="h-px bg-cr7-gray-light/[0.06] mb-8" />

          {/* Bottom */}
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <p className="text-cr7-text-secondary/15 text-[10px] text-center md:text-left tracking-wide">
              &copy; 2025 CR7 Coin &middot; Educational project &middot; Not
              affiliated with Cristiano Ronaldo
            </p>
            <p className="text-cr7-text-secondary/10 text-[9px] text-center md:text-right max-w-sm tracking-wide">
              Meme cryptocurrency for educational &amp; entertainment purposes.
              Not financial advice. DYOR.
            </p>
          </div>
        </div>
      </div>
    </footer>
  )
}
