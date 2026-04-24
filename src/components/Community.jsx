import { motion, useInView } from 'framer-motion'
import { useRef } from 'react'
import { TWITTER_HANDLE, TWITTER_URL } from '../constants'

const socials = [
  {
    name: 'Twitter / X',
    handle: TWITTER_HANDLE,
    href: TWITTER_URL,
    icon: (
      <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
        <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
      </svg>
    ),
  },
]

export default function Community() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-100px' })
  const ctaRef = useRef(null)
  const ctaInView = useInView(ctaRef, { once: true, margin: '-60px' })

  return (
    <section id="community" className="relative py-20 sm:py-28 md:py-44">
      <div className="absolute inset-0 bg-gradient-to-b from-cr7-black to-cr7-dark/20" />

      {/* Background glow */}
      <div className="absolute bottom-[20%] left-1/2 -translate-x-1/2 w-[600px] h-[400px] bg-cr7-gold/[0.02] rounded-full blur-3xl pointer-events-none" />

      <div className="relative z-10 max-w-6xl mx-auto px-6 sm:px-10 lg:px-8">
        {/* Header */}
        <div ref={ref} className="text-center mb-16 md:mb-20">
          <motion.span
            initial={{ opacity: 0 }}
            animate={isInView ? { opacity: 1 } : {}}
            transition={{ duration: 0.8 }}
            className="inline-flex items-center gap-3 text-cr7-gold/50 text-[10px] font-semibold uppercase tracking-[0.35em] mb-6"
          >
            <span className="w-8 h-px bg-cr7-gold/30" />
            Join the Movement
            <span className="w-8 h-px bg-cr7-gold/30" />
          </motion.span>

          <div className="overflow-hidden mb-2">
            <motion.h2
              initial={{ y: '100%' }}
              animate={isInView ? { y: '0%' } : {}}
              transition={{ duration: 0.9, delay: 0.1, ease: [0.25, 0.46, 0.45, 0.94] }}
              className="text-3xl sm:text-5xl md:text-6xl font-black text-cr7-text tracking-tight leading-[0.95]"
            >
              The <span className="text-cr7-gold">CR7</span> Squad
            </motion.h2>
          </div>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="text-cr7-text-secondary/45 text-sm md:text-[15px] max-w-md mx-auto mt-5 leading-relaxed"
          >
            Every champion needs a team. Find us everywhere.
          </motion.p>
        </div>

        {/* Social cards — horizontal on desktop */}
        <div className="max-w-md mx-auto mb-20 md:mb-28">
          {socials.map((social, i) => (
            <motion.a
              key={social.name}
              href={social.href}
              target="_blank"
              rel="noopener noreferrer"
              initial={{ opacity: 0, y: 40 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{
                duration: 0.7,
                delay: 0.4 + i * 0.1,
                ease: [0.25, 0.46, 0.45, 0.94],
              }}
              className="group relative overflow-hidden"
            >
              {/* Animated border */}
              <div className="absolute -inset-px rounded-2xl overflow-hidden opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                <motion.div
                  className="absolute inset-0"
                  style={{
                    background: 'conic-gradient(from 180deg, transparent, rgba(240,185,11,0.2), transparent)',
                  }}
                  animate={{ rotate: 360 }}
                  transition={{ duration: 6, repeat: Infinity, ease: 'linear' }}
                />
              </div>

              <div className="relative bg-cr7-dark/60 backdrop-blur-sm rounded-2xl p-6 md:p-8 flex items-center gap-5 transition-all duration-500 hover:bg-cr7-dark/90">
                <div className="w-10 h-10 rounded-xl bg-cr7-gold/[0.05] border border-cr7-gold/[0.08] flex items-center justify-center text-cr7-text-secondary/30 group-hover:text-cr7-gold/60 group-hover:border-cr7-gold/20 transition-all duration-500">
                  {social.icon}
                </div>
                <div>
                  <div className="text-sm font-semibold text-cr7-text/80 group-hover:text-cr7-text transition-colors duration-300">
                    {social.name}
                  </div>
                  <div className="text-[11px] text-cr7-text-secondary/30 font-mono">
                    {social.handle}
                  </div>
                </div>
                <svg className="w-4 h-4 ml-auto text-cr7-text-secondary/15 group-hover:text-cr7-gold/40 transition-all duration-300 group-hover:translate-x-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4.5 12h15m0 0l-6.75-6.75M19.5 12l-6.75 6.75" />
                </svg>
              </div>
            </motion.a>
          ))}
        </div>

        {/* Final CTA — the big moment */}
        <motion.div
          ref={ctaRef}
          initial={{ opacity: 0, y: 50 }}
          animate={ctaInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 1, ease: [0.25, 0.46, 0.45, 0.94] }}
          className="relative text-center"
        >
          {/* Outer gradient border */}
          <div className="absolute -inset-px rounded-3xl bg-gradient-to-br from-cr7-gold/20 via-transparent to-cr7-gold/10" />

          <div className="relative bg-cr7-black/90 rounded-3xl py-14 md:py-24 px-8 sm:px-12">
            {/* Subtle radial glow inside */}
            <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_rgba(240,185,11,0.04)_0%,_transparent_60%)] rounded-3xl" />

            <div className="relative">
              <motion.div
                initial={{ scale: 0.8, opacity: 0 }}
                animate={ctaInView ? { scale: 1, opacity: 1 } : {}}
                transition={{ duration: 0.8, delay: 0.2 }}
                className="text-6xl md:text-8xl font-black text-cr7-gold/[0.06] leading-none mb-6 select-none"
              >
                7
              </motion.div>

              <h3 className="text-2xl sm:text-3xl md:text-4xl font-black text-cr7-text tracking-tight mb-4">
                Ready for the
                <br />
                <span className="bg-gradient-to-r from-cr7-gold to-cr7-gold-light bg-clip-text text-transparent">
                  Last Dance
                </span>
                ?
              </h3>
              <p className="text-cr7-text-secondary/35 text-sm mb-10 max-w-sm mx-auto leading-relaxed">
                World Cup 2026. CR7's final chapter. Be part of the story before
                kickoff.
              </p>

              <motion.a
                href="#how-to-buy"
                className="group relative inline-block overflow-hidden rounded-xl"
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
              >
                <div className="absolute inset-0 bg-cr7-gold" />
                <motion.div
                  className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent skew-x-12"
                  initial={{ x: '-200%' }}
                  whileHover={{ x: '200%' }}
                  transition={{ duration: 0.6 }}
                />
                <span className="relative z-10 block text-cr7-black font-bold text-sm px-12 py-4">
                  Buy CR7 Now
                </span>
              </motion.a>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
