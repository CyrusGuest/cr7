import { motion, useInView } from 'framer-motion'
import { useRef } from 'react'

const updates = [
  {
    image: '/cr7/blog-7-minutes-with-cristiano.png',
    category: 'Feature',
    title: 'Everything You Need to Know: 7 Minutes with Cristiano',
    readTime: '7 min read',
  },
  {
    image: '/cr7/blog-the-selection-meet-cr7.png',
    category: 'Experience',
    title: '7he Selection — Your Chance to Meet Cristiano Ronaldo',
    readTime: '3 min read',
  },
  {
    image: '/cr7/blog-collectors-guide.png',
    category: 'Guide',
    title: "The Collector's Guide to the CR7 Universe",
    readTime: '5 min read',
  },
  {
    image: '/cr7/blog-how-to-collect-4ever-worldwide.png',
    category: 'How To',
    title: 'How to Collect a 4EVER Worldwide NFT on Binance',
    readTime: '4 min read',
  },
]

function UpdateCard({ update, index }) {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-40px' })

  return (
    <motion.a
      ref={ref}
      href="#"
      initial={{ opacity: 0, y: 60 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{
        duration: 0.8,
        delay: index * 0.12,
        ease: [0.25, 0.46, 0.45, 0.94],
      }}
      className="group block"
    >
      {/* Image */}
      <div className="relative aspect-[16/9] overflow-hidden rounded-2xl bg-cr7-dark mb-5">
        <motion.img
          src={update.image}
          alt={update.title}
          loading="lazy"
          className="absolute inset-0 w-full h-full object-cover transition-transform duration-[1.5s] ease-out group-hover:scale-[1.05]"
        />
        {/* Subtle darken on hover */}
        <div className="absolute inset-0 bg-cr7-black/0 group-hover:bg-cr7-black/10 transition-colors duration-500" />

        {/* Category chip */}
        <div className="absolute top-4 left-4">
          <span className="text-[9px] font-bold uppercase tracking-[0.25em] text-cr7-gold bg-cr7-black/70 backdrop-blur-md border border-cr7-gold/20 px-2.5 py-1 rounded-md">
            {update.category}
          </span>
        </div>

        {/* Arrow that slides in on hover */}
        <div className="absolute top-4 right-4 w-8 h-8 rounded-full bg-cr7-gold/0 group-hover:bg-cr7-gold flex items-center justify-center transition-all duration-400">
          <svg
            className="w-3.5 h-3.5 text-cr7-gold group-hover:text-cr7-black transition-colors duration-300 translate-x-[-4px] translate-y-[4px] group-hover:translate-x-0 group-hover:translate-y-0"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M7 17L17 7M17 7H8M17 7V16"
            />
          </svg>
        </div>
      </div>

      {/* Content */}
      <div className="px-1">
        <h3 className="text-base md:text-lg font-bold text-cr7-text/90 leading-[1.3] mb-3 group-hover:text-cr7-gold transition-colors duration-300">
          {update.title}
        </h3>
        <div className="flex items-center gap-3 text-[11px] text-cr7-text-secondary/40 uppercase tracking-[0.15em] font-medium">
          <span>{update.readTime}</span>
          <span className="w-1 h-1 rounded-full bg-cr7-gold/30" />
          <span>CR7 x Binance</span>
        </div>
      </div>
    </motion.a>
  )
}

export default function Updates() {
  const headingRef = useRef(null)
  const isInView = useInView(headingRef, { once: true, margin: '-100px' })

  return (
    <section className="relative py-20 sm:py-28 md:py-44">
      <div className="absolute inset-0 bg-cr7-black" />
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-cr7-gold/20 to-transparent" />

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
              The Press
            </motion.span>

            <div className="overflow-hidden mb-2">
              <motion.h2
                initial={{ y: '100%' }}
                animate={isInView ? { y: '0%' } : {}}
                transition={{ duration: 0.9, delay: 0.1, ease: [0.25, 0.46, 0.45, 0.94] }}
                className="text-3xl sm:text-5xl md:text-6xl font-black text-cr7-text tracking-tight leading-[0.95]"
              >
                From the
              </motion.h2>
            </div>
            <div className="overflow-hidden">
              <motion.h2
                initial={{ y: '100%' }}
                animate={isInView ? { y: '0%' } : {}}
                transition={{ duration: 0.9, delay: 0.2, ease: [0.25, 0.46, 0.45, 0.94] }}
                className="text-3xl sm:text-5xl md:text-6xl font-black text-cr7-gold tracking-tight leading-[0.95]"
              >
                Archives
              </motion.h2>
            </div>
          </div>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="text-cr7-text-secondary/50 text-sm md:text-[14px] leading-[1.7] max-w-sm"
          >
            Stories from the NFT era that set the stage for CR7's final
            chapter in Web3.
          </motion.p>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-10">
          {updates.map((update, i) => (
            <UpdateCard key={update.title} update={update} index={i} />
          ))}
        </div>
      </div>
    </section>
  )
}
