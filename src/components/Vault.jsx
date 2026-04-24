import { motion, useInView, useScroll, useTransform } from 'framer-motion'
import { useRef } from 'react'

const drops = [
  {
    image: '/cr7/nft-collection-trio-jersey-cr7-football.png',
    name: 'The Debut Trio',
    label: 'Drop 01',
    span: 'md:col-span-2 md:row-span-1',
    ratio: 'aspect-[16/10]',
  },
  {
    image: '/cr7/nft-forever-to-the-moon-helmet.png',
    name: 'Forever to the Moon',
    label: 'Helmet',
    span: '',
    ratio: 'aspect-[4/5]',
  },
  {
    image: '/cr7/nft-signed-jersey.png',
    name: 'Signed Jersey',
    label: 'Legendary',
    span: '',
    ratio: 'aspect-[4/5]',
  },
  {
    image: '/cr7/nft-signed-football.png',
    name: 'Signed Football',
    label: 'Legendary',
    span: '',
    ratio: 'aspect-[4/5]',
  },
  {
    image: '/cr7/nft-7-mins-with-cr7.png',
    name: '7 Mins with CR7',
    label: 'Experience',
    span: '',
    ratio: 'aspect-[4/5]',
  },
  {
    image: '/cr7/nft-binance-blockchain-week-ticket.png',
    name: 'Blockchain Week Ticket',
    label: 'Rare',
    span: '',
    ratio: 'aspect-[4/5]',
  },
  {
    image: '/cr7/nft-moonboot.png',
    name: 'Moonboot',
    label: 'Collectible',
    span: '',
    ratio: 'aspect-[4/5]',
  },
]

function DropCard({ drop, index }) {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-40px' })

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 50 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{
        duration: 0.8,
        delay: index * 0.08,
        ease: [0.25, 0.46, 0.45, 0.94],
      }}
      className={`group relative ${drop.span}`}
    >
      <div className="relative overflow-hidden rounded-2xl bg-cr7-dark h-full">
        {/* Image */}
        <div className={`relative ${drop.ratio} overflow-hidden h-full`}>
          <motion.img
            src={drop.image}
            alt={drop.name}
            loading="lazy"
            className="absolute inset-0 w-full h-full object-cover transition-transform duration-[1.5s] ease-out group-hover:scale-[1.06]"
          />
          {/* Top vignette */}
          <div className="absolute inset-0 bg-gradient-to-t from-cr7-black/80 via-transparent to-cr7-black/30" />

          {/* Hover gold wash */}
          <div className="absolute inset-0 bg-gradient-to-br from-cr7-gold/[0.08] to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

          {/* Label top-left */}
          <div className="absolute top-4 left-4 z-10">
            <span className="text-[9px] font-bold uppercase tracking-[0.25em] text-cr7-gold/90 bg-cr7-black/70 backdrop-blur-md border border-cr7-gold/20 px-2.5 py-1 rounded-md">
              {drop.label}
            </span>
          </div>

          {/* Name bottom-left */}
          <div className="absolute bottom-0 left-0 right-0 p-5 md:p-6 z-10">
            <div className="flex items-end justify-between gap-3">
              <h3 className="text-sm md:text-base font-bold text-cr7-text leading-tight tracking-tight">
                {drop.name}
              </h3>
              <motion.svg
                className="w-4 h-4 text-cr7-gold/50 group-hover:text-cr7-gold/90 transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 shrink-0"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={1.5}
                  d="M7 17L17 7M17 7H8M17 7V16"
                />
              </motion.svg>
            </div>
          </div>
        </div>

        {/* Top edge shimmer on hover */}
        <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-cr7-gold/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
      </div>
    </motion.div>
  )
}

export default function Vault() {
  const sectionRef = useRef(null)
  const headingRef = useRef(null)
  const isInView = useInView(headingRef, { once: true, margin: '-100px' })

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  })
  const bgY = useTransform(scrollYProgress, [0, 1], ['0%', '10%'])

  return (
    <section
      id="vault"
      ref={sectionRef}
      className="relative py-20 sm:py-28 md:py-44 overflow-hidden"
    >
      <motion.div
        className="absolute inset-0 bg-gradient-to-b from-cr7-black via-cr7-dark/15 to-cr7-black"
        style={{ y: bgY }}
      />
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-cr7-gold/20 to-transparent" />

      {/* Ambient glow */}
      <div className="absolute top-[30%] left-[-10%] w-[400px] h-[400px] bg-cr7-gold/[0.02] rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-[10%] right-[-10%] w-[500px] h-[500px] bg-cr7-gold/[0.02] rounded-full blur-3xl pointer-events-none" />

      <div className="relative z-10 max-w-6xl mx-auto px-6 sm:px-10 lg:px-8">
        {/* Header */}
        <div
          ref={headingRef}
          className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-12 sm:mb-16 md:mb-20"
        >
          <div className="max-w-xl">
            <motion.span
              initial={{ opacity: 0, x: -30 }}
              animate={isInView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.8 }}
              className="inline-flex items-center gap-3 text-cr7-gold/50 text-[10px] font-semibold uppercase tracking-[0.35em] mb-6"
            >
              <span className="w-8 h-px bg-cr7-gold/30" />
              The Archive
            </motion.span>

            <div className="overflow-hidden mb-2">
              <motion.h2
                initial={{ y: '100%' }}
                animate={isInView ? { y: '0%' } : {}}
                transition={{ duration: 0.9, delay: 0.1, ease: [0.25, 0.46, 0.45, 0.94] }}
                className="text-3xl sm:text-5xl md:text-6xl font-black text-cr7-text tracking-tight leading-[0.95]"
              >
                Past Drops
              </motion.h2>
            </div>
            <div className="overflow-hidden">
              <motion.h2
                initial={{ y: '100%' }}
                animate={isInView ? { y: '0%' } : {}}
                transition={{ duration: 0.9, delay: 0.2, ease: [0.25, 0.46, 0.45, 0.94] }}
                className="text-3xl sm:text-5xl md:text-6xl font-black text-cr7-gold tracking-tight leading-[0.95]"
              >
                Proven Drops
              </motion.h2>
            </div>
          </div>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="text-cr7-text-secondary/50 text-sm md:text-[14px] leading-[1.7] max-w-sm"
          >
            A snapshot of CR7's Web3 history — collectibles that shaped the
            most successful athlete-led NFT campaign to date.
          </motion.p>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 md:gap-4 auto-rows-fr">
          {drops.map((drop, i) => (
            <DropCard key={drop.name} drop={drop} index={i} />
          ))}
        </div>
      </div>
    </section>
  )
}
