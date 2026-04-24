import { motion, useInView, useScroll, useTransform } from 'framer-motion'
import { useRef } from 'react'

const nftCollections = [
  {
    name: 'The CR7 NFT Collection',
    year: '2022',
    description:
      'CR7 partnered with Binance to launch his debut NFT collection — seven tiers of digital art celebrating iconic career moments. Over 400,000 fans joined the waitlist.',
    detail: 'Sold out in minutes',
    tier: 'Genesis',
    number: '01',
    image: '/cr7/cr7-nft-suit-portrait.png',
  },
  {
    name: 'CR7 ForeverZone',
    year: '2023',
    description:
      'An exclusive digital universe of animated collectibles tied to legendary match moments. Token-gated experiences gave holders access to signed memorabilia and meet-and-greets.',
    detail: 'Exclusive holder rewards',
    tier: 'Legendary',
    number: '02',
    image: '/cr7/foreverzone-token-gated-phone.png',
  },
  {
    name: '4EVER Worldwide',
    year: '2024',
    description:
      'The road to Saudi Arabia — a global NFT collection spanning Madeira, Lisbon, and Manchester. A tribute to the journey that made a legend.',
    detail: '4EVER Worldwide',
    tier: 'Diamond',
    number: '03',
    image: '/cr7/hero-4ever-worldwide-road-to-saudi-arabia.png',
  },
]

function CollectionCard({ collection, index }) {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-60px' })

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 80 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{
        duration: 0.9,
        delay: index * 0.2,
        ease: [0.25, 0.46, 0.45, 0.94],
      }}
      className="group relative"
    >
      {/* Animated gradient border */}
      <div className="absolute -inset-px rounded-2xl overflow-hidden opacity-0 group-hover:opacity-100 transition-opacity duration-700">
        <motion.div
          className="absolute inset-0"
          style={{
            background: 'conic-gradient(from 0deg, transparent, rgba(240,185,11,0.3), transparent, rgba(240,185,11,0.1), transparent)',
          }}
          animate={{ rotate: 360 }}
          transition={{ duration: 8, repeat: Infinity, ease: 'linear' }}
        />
      </div>

      <div className="relative bg-cr7-dark rounded-2xl overflow-hidden h-full">
        {/* Top shimmer line */}
        <div className="h-px bg-gradient-to-r from-transparent via-cr7-gold/20 to-transparent" />

        {/* Featured image */}
        <div className="relative aspect-[16/10] overflow-hidden bg-cr7-darker">
          <motion.img
            src={collection.image}
            alt={collection.name}
            loading="lazy"
            className="absolute inset-0 w-full h-full object-cover transition-transform duration-[1.2s] ease-out group-hover:scale-105"
          />
          {/* Top fade + bottom fade into card */}
          <div className="absolute inset-0 bg-gradient-to-t from-cr7-dark via-transparent to-cr7-black/30" />
          <div className="absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-cr7-dark to-transparent" />
          {/* Year chip overlay */}
          <div className="absolute top-4 right-4 flex items-center gap-2">
            <span className="text-[9px] font-bold uppercase tracking-[0.25em] text-cr7-gold/80 bg-cr7-black/70 backdrop-blur-sm border border-cr7-gold/20 px-2.5 py-1 rounded-md">
              {collection.tier}
            </span>
          </div>
        </div>

        {/* Hover glow */}
        <div className="absolute inset-0 bg-gradient-to-br from-cr7-gold/[0.04] to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />

        <div className="relative p-6 sm:p-7 md:p-9">
          {/* Number + Year */}
          <div className="flex items-baseline justify-between mb-6">
            <span className="text-4xl md:text-5xl font-black text-cr7-gray-light/[0.15] group-hover:text-cr7-gold/[0.12] transition-colors duration-500 leading-none font-mono">
              {collection.number}
            </span>
            <span className="text-xs text-cr7-text-secondary/30 font-mono tabular-nums">
              {collection.year}
            </span>
          </div>

          {/* Title */}
          <h3 className="text-lg md:text-xl font-bold text-cr7-text/90 leading-tight mb-4">
            {collection.name}
          </h3>

          {/* Description */}
          <p className="text-cr7-text-secondary/55 text-[13px] leading-[1.7] mb-6">
            {collection.description}
          </p>

          {/* Footer */}
          <div className="flex items-center gap-2.5">
            <div className="w-1 h-1 rounded-full bg-cr7-gold/50 glow-dot" />
            <span className="text-[11px] font-medium text-cr7-gold/50 uppercase tracking-[0.15em]">
              {collection.detail}
            </span>
          </div>
        </div>
      </div>
    </motion.div>
  )
}

export default function Legacy() {
  const sectionRef = useRef(null)
  const headingRef = useRef(null)
  const isInView = useInView(headingRef, { once: true, margin: '-100px' })
  const transitionRef = useRef(null)
  const transitionInView = useInView(transitionRef, { once: true, margin: '-60px' })

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  })
  const bgY = useTransform(scrollYProgress, [0, 1], ['0%', '8%'])
  const floatY = useTransform(scrollYProgress, [0, 1], [60, -60])

  return (
    <section
      id="legacy"
      ref={sectionRef}
      className="relative py-20 sm:py-28 md:py-44 overflow-hidden"
    >
      {/* Background */}
      <motion.div
        className="absolute inset-0 bg-gradient-to-b from-cr7-black via-cr7-dark/20 to-cr7-black"
        style={{ y: bgY }}
      />

      {/* Floating decorative orb */}
      <motion.div
        className="absolute w-[300px] h-[300px] md:w-[500px] md:h-[500px] bg-cr7-gold/[0.02] rounded-full blur-3xl right-[-10%] top-[20%] pointer-events-none"
        style={{ y: floatY }}
      />

      {/* Vertical accent lines */}
      <div className="absolute left-[8%] top-0 bottom-0 w-px bg-gradient-to-b from-transparent via-cr7-gold/[0.04] to-transparent hidden lg:block" />
      <div className="absolute right-[12%] top-0 bottom-0 w-px bg-gradient-to-b from-transparent via-cr7-gold/[0.02] to-transparent hidden lg:block" />

      <div className="relative z-10 max-w-6xl mx-auto px-6 sm:px-10 lg:px-8">
        {/* Section header — left-aligned, dramatic */}
        <div ref={headingRef} className="max-w-2xl mb-12 sm:mb-20 md:mb-28">
          <motion.span
            initial={{ opacity: 0, x: -30 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, ease: [0.25, 0.46, 0.45, 0.94] }}
            className="inline-flex items-center gap-3 text-cr7-gold/50 text-[10px] font-semibold uppercase tracking-[0.35em] mb-6"
          >
            <span className="w-8 h-px bg-cr7-gold/30" />
            Proven in Web3
          </motion.span>

          <div className="overflow-hidden mb-2">
            <motion.h2
              initial={{ y: '100%' }}
              animate={isInView ? { y: '0%' } : {}}
              transition={{ duration: 0.9, delay: 0.1, ease: [0.25, 0.46, 0.45, 0.94] }}
              className="text-3xl sm:text-5xl md:text-6xl font-black text-cr7-text tracking-tight leading-[0.95]"
            >
              A Legacy
            </motion.h2>
          </div>
          <div className="overflow-hidden mb-7">
            <motion.h2
              initial={{ y: '100%' }}
              animate={isInView ? { y: '0%' } : {}}
              transition={{ duration: 0.9, delay: 0.2, ease: [0.25, 0.46, 0.45, 0.94] }}
              className="text-3xl sm:text-5xl md:text-6xl font-black text-cr7-gold tracking-tight leading-[0.95]"
            >
              Already Built
            </motion.h2>
          </div>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="text-cr7-text-secondary/55 text-sm md:text-[15px] leading-[1.8] max-w-lg"
          >
            CR7 isn't new to blockchain. Through a landmark partnership with
            Binance, he became one of the first global athletes to bring millions
            of fans into Web3 — with collections that sold out instantly and
            rewarded holders with real-world experiences.
          </motion.p>
        </div>

        {/* Collection cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-5 mb-16 sm:mb-28 md:mb-36">
          {nftCollections.map((collection, i) => (
            <CollectionCard key={collection.name} collection={collection} index={i} />
          ))}
        </div>

        {/* Transition statement — cinematic full-width */}
        <motion.div
          ref={transitionRef}
          className="relative"
        >
          {/* Horizontal rules */}
          <motion.div
            initial={{ scaleX: 0 }}
            animate={transitionInView ? { scaleX: 1 } : {}}
            transition={{ duration: 1.2, ease: [0.25, 0.46, 0.45, 0.94] }}
            className="h-px bg-gradient-to-r from-transparent via-cr7-gold/20 to-transparent mb-16 md:mb-20"
          />

          <div className="max-w-3xl mx-auto text-center">
            <motion.p
              initial={{ opacity: 0, y: 30 }}
              animate={transitionInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 1, delay: 0.3 }}
              className="text-lg sm:text-xl md:text-3xl lg:text-4xl text-cr7-text/80 font-light leading-[1.5] tracking-tight"
            >
              From exclusive NFTs
              <br />
              to a token for{' '}
              <span className="font-semibold bg-gradient-to-r from-cr7-gold to-cr7-gold-light bg-clip-text text-transparent">
                everyone
              </span>
              .
            </motion.p>

            <motion.p
              initial={{ opacity: 0 }}
              animate={transitionInView ? { opacity: 1 } : {}}
              transition={{ duration: 1, delay: 0.6 }}
              className="text-cr7-text-secondary/35 text-sm md:text-base mt-5 font-light"
            >
              CR7 Coin is the next chapter — launched for the last World Cup.
            </motion.p>
          </div>

          <motion.div
            initial={{ scaleX: 0 }}
            animate={transitionInView ? { scaleX: 1 } : {}}
            transition={{ duration: 1.2, delay: 0.4 }}
            className="h-px bg-gradient-to-r from-transparent via-cr7-gold/20 to-transparent mt-16 md:mt-20"
          />
        </motion.div>
      </div>
    </section>
  )
}
