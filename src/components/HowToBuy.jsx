import { motion, useInView } from 'framer-motion'
import { useRef, useState } from 'react'

const steps = [
  {
    number: '01',
    title: 'Create a Wallet',
    description:
      'Download Phantom or Solflare. Set up your Solana wallet and store your recovery phrase safely.',
  },
  {
    number: '02',
    title: 'Get SOL',
    description:
      'Buy SOL on any major exchange — Coinbase, Binance, Kraken — and send it to your wallet.',
  },
  {
    number: '03',
    title: 'Swap for CR7',
    description:
      'Connect your wallet to Jupiter or Raydium. Paste the CR7 contract address and swap.',
  },
  {
    number: '04',
    title: 'SIUUU!',
    description:
      'Welcome to the squad. Hold, share, celebrate. Every milestone is a goal worth celebrating.',
  },
]

function StepItem({ step, index }) {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-40px' })

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, x: -40 }}
      animate={isInView ? { opacity: 1, x: 0 } : {}}
      transition={{
        duration: 0.7,
        delay: index * 0.12,
        ease: [0.25, 0.46, 0.45, 0.94],
      }}
      className="group relative flex gap-6 md:gap-8"
    >
      {/* Vertical timeline */}
      <div className="flex flex-col items-center shrink-0">
        <motion.div
          className="w-10 h-10 md:w-12 md:h-12 rounded-full border border-cr7-gray-light/20 group-hover:border-cr7-gold/40 flex items-center justify-center transition-colors duration-500 relative"
          whileHover={{ scale: 1.1 }}
        >
          <span className="text-[11px] md:text-xs font-bold text-cr7-text-secondary/40 group-hover:text-cr7-gold/70 font-mono transition-colors duration-500">
            {step.number}
          </span>
          {/* Active dot */}
          <div className="absolute -right-0.5 -top-0.5 w-2 h-2 rounded-full bg-cr7-gold/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 glow-dot" />
        </motion.div>
        {index < steps.length - 1 && (
          <motion.div
            className="w-px flex-1 min-h-[40px] bg-gradient-to-b from-cr7-gray-light/15 to-transparent mt-3"
            initial={{ scaleY: 0 }}
            animate={isInView ? { scaleY: 1 } : {}}
            transition={{ duration: 0.6, delay: 0.3 + index * 0.12 }}
            style={{ transformOrigin: 'top' }}
          />
        )}
      </div>

      {/* Content */}
      <div className="pb-10 md:pb-14 pt-1">
        <h3 className="text-base md:text-lg font-bold text-cr7-text/90 mb-2 tracking-tight leading-tight">
          {step.title}
        </h3>
        <p className="text-cr7-text-secondary/45 text-[13px] leading-[1.7] max-w-sm">
          {step.description}
        </p>
      </div>
    </motion.div>
  )
}

const CONTRACT_ADDRESS = 'XGbMLzy8r7iJN96huatiyv3VtJ3o1VYjpVzSz7Zpump'

export default function HowToBuy() {
  const headingRef = useRef(null)
  const isInView = useInView(headingRef, { once: true, margin: '-100px' })
  const [copied, setCopied] = useState(false)

  const handleCopy = () => {
    navigator.clipboard.writeText(CONTRACT_ADDRESS)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  return (
    <section id="how-to-buy" className="relative py-20 sm:py-28 md:py-44">
      <div className="absolute inset-0 bg-cr7-black" />

      <div className="relative z-10 max-w-6xl mx-auto px-6 sm:px-10 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24">
          {/* Left — header */}
          <div>
            <div ref={headingRef} className="lg:sticky lg:top-32">
              <motion.span
                initial={{ opacity: 0, x: -30 }}
                animate={isInView ? { opacity: 1, x: 0 } : {}}
                transition={{ duration: 0.8 }}
                className="inline-flex items-center gap-3 text-cr7-gold/50 text-[10px] font-semibold uppercase tracking-[0.35em] mb-6"
              >
                <span className="w-8 h-px bg-cr7-gold/30" />
                Get Started
              </motion.span>

              <div className="overflow-hidden mb-2">
                <motion.h2
                  initial={{ y: '100%' }}
                  animate={isInView ? { y: '0%' } : {}}
                  transition={{ duration: 0.9, delay: 0.1, ease: [0.25, 0.46, 0.45, 0.94] }}
                  className="text-3xl sm:text-5xl md:text-6xl font-black text-cr7-text tracking-tight leading-[0.95]"
                >
                  How to
                </motion.h2>
              </div>
              <div className="overflow-hidden mb-7">
                <motion.h2
                  initial={{ y: '100%' }}
                  animate={isInView ? { y: '0%' } : {}}
                  transition={{ duration: 0.9, delay: 0.2, ease: [0.25, 0.46, 0.45, 0.94] }}
                  className="text-3xl sm:text-5xl md:text-6xl font-black text-cr7-gold tracking-tight leading-[0.95]"
                >
                  Buy CR7
                </motion.h2>
              </div>

              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.8, delay: 0.4 }}
                className="text-cr7-text-secondary/50 text-sm md:text-[15px] leading-[1.8] max-w-sm mb-10"
              >
                Four steps. Easier than a CR7 tap-in.
              </motion.p>

              {/* Contract address */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.8, delay: 0.6 }}
              >
                <span className="text-[9px] text-cr7-text-secondary/25 uppercase tracking-[0.4em] font-medium block mb-3">
                  Contract Address
                </span>
                <button
                  onClick={handleCopy}
                  className="group inline-flex items-center gap-3 gradient-border bg-cr7-dark/40 rounded-lg px-4 py-2.5 hover:bg-cr7-dark/70 transition-colors duration-300"
                >
                  <code className="text-cr7-gold/50 text-xs font-mono break-all text-left">
                    {CONTRACT_ADDRESS}
                  </code>
                  <span className="text-cr7-text-secondary/20 group-hover:text-cr7-gold/40 transition-colors">
                    {copied ? (
                      <svg className="w-3.5 h-3.5 text-cr7-gold/60" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                    ) : (
                      <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z" />
                      </svg>
                    )}
                  </span>
                </button>
              </motion.div>
            </div>
          </div>

          {/* Right — steps timeline */}
          <div className="pt-4">
            {steps.map((step, i) => (
              <StepItem key={step.number} step={step} index={i} />
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
