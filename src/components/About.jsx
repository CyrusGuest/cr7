import { motion, useInView, useScroll, useTransform } from 'framer-motion'
import { useRef } from 'react'

const pillars = [
  {
    number: '01',
    title: 'The Final Whistle',
    description:
      'World Cup 2026 will be CR7\'s last dance on the biggest stage in football. This token marks the moment — a digital artifact of an era that will never come again.',
  },
  {
    number: '02',
    title: 'Fan-First Culture',
    description:
      'No VCs. No insiders. CR7 Coin belongs to the community — the same fans who filled stadiums from Lisbon to Riyadh. Built by believers, for believers.',
  },
  {
    number: '03',
    title: '900+ Goals. One Token.',
    description:
      'CR7 broke every record the sport had to offer. This coin carries that same energy — relentless, unstoppable, and designed to stand the test of time.',
  },
]

function PillarCard({ pillar, index }) {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-60px' })

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 60 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{
        duration: 0.8,
        delay: index * 0.15,
        ease: [0.25, 0.46, 0.45, 0.94],
      }}
      className="group relative"
    >
      {/* Top border that fills on hover */}
      <div className="relative overflow-hidden h-px mb-6 md:mb-8">
        <div className="absolute inset-0 bg-cr7-gray-light/15" />
        <motion.div
          className="absolute inset-y-0 left-0 bg-cr7-gold/40 w-0 group-hover:w-full transition-all duration-700 ease-out"
        />
      </div>

      {/* Big number */}
      <motion.span
        className="block text-5xl md:text-7xl font-black leading-none mb-4 md:mb-6 transition-colors duration-500"
        style={{
          WebkitTextStroke: '1px rgba(43, 49, 57, 0.3)',
          WebkitTextFillColor: 'transparent',
        }}
      >
        {pillar.number}
      </motion.span>

      <h3 className="text-lg md:text-xl font-bold text-cr7-text/90 mb-4 leading-tight tracking-tight">
        {pillar.title}
      </h3>
      <p className="text-cr7-text-secondary/50 text-[13px] leading-[1.8]">
        {pillar.description}
      </p>
    </motion.div>
  )
}

export default function About() {
  const sectionRef = useRef(null)
  const headingRef = useRef(null)
  const isInView = useInView(headingRef, { once: true, margin: '-100px' })
  const quoteRef = useRef(null)
  const quoteInView = useInView(quoteRef, { once: true, margin: '-60px' })

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  })
  const orbY = useTransform(scrollYProgress, [0, 1], [80, -80])

  return (
    <section id="about" ref={sectionRef} className="relative py-20 sm:py-28 md:py-44 overflow-hidden">
      <div className="absolute inset-0 bg-cr7-black" />

      {/* Floating orb */}
      <motion.div
        className="absolute w-[400px] h-[400px] bg-cr7-gold/[0.02] rounded-full blur-3xl left-[-8%] top-[30%] pointer-events-none"
        style={{ y: orbY }}
      />

      <div className="relative z-10 max-w-6xl mx-auto px-6 sm:px-10 lg:px-8">
        {/* Header */}
        <div ref={headingRef} className="max-w-2xl mb-12 sm:mb-20 md:mb-28">
          <motion.span
            initial={{ opacity: 0, x: -30 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8 }}
            className="inline-flex items-center gap-3 text-cr7-gold/50 text-[10px] font-semibold uppercase tracking-[0.35em] mb-6"
          >
            <span className="w-8 h-px bg-cr7-gold/30" />
            About CR7 Coin
          </motion.span>

          <div className="overflow-hidden mb-2">
            <motion.h2
              initial={{ y: '100%' }}
              animate={isInView ? { y: '0%' } : {}}
              transition={{ duration: 0.9, delay: 0.1, ease: [0.25, 0.46, 0.45, 0.94] }}
              className="text-3xl sm:text-5xl md:text-6xl font-black text-cr7-text tracking-tight leading-[0.95]"
            >
              More Than
            </motion.h2>
          </div>
          <div className="overflow-hidden mb-7">
            <motion.h2
              initial={{ y: '100%' }}
              animate={isInView ? { y: '0%' } : {}}
              transition={{ duration: 0.9, delay: 0.2, ease: [0.25, 0.46, 0.45, 0.94] }}
              className="text-3xl sm:text-5xl md:text-6xl font-black text-cr7-gold tracking-tight leading-[0.95]"
            >
              a Memecoin
            </motion.h2>
          </div>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="text-cr7-text-secondary/50 text-sm md:text-[15px] leading-[1.8] max-w-lg"
          >
            A tribute to the greatest footballer the world has ever seen —
            timed to his final World Cup. This isn't hype. It's history.
          </motion.p>
        </div>

        {/* Pillar cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-12 mb-16 sm:mb-28 md:mb-36">
          {pillars.map((pillar, i) => (
            <PillarCard key={pillar.number} pillar={pillar} index={i} />
          ))}
        </div>

        {/* Quote — more cinematic */}
        <motion.div ref={quoteRef} className="relative max-w-2xl mx-auto text-center">
          {/* Large decorative quote mark */}
          <motion.div
            initial={{ opacity: 0, scale: 0.5 }}
            animate={quoteInView ? { opacity: 1, scale: 1 } : {}}
            transition={{ duration: 0.8 }}
            className="text-[120px] md:text-[160px] leading-none font-serif text-cr7-gold/[0.06] absolute top-[-60px] md:top-[-80px] left-1/2 -translate-x-1/2 select-none pointer-events-none"
          >
            &ldquo;
          </motion.div>

          <motion.blockquote
            initial={{ opacity: 0, y: 30 }}
            animate={quoteInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 1, delay: 0.2 }}
            className="relative"
          >
            <p className="text-xl sm:text-2xl md:text-3xl text-cr7-text/70 font-extralight italic leading-[1.5] tracking-tight">
              Your love makes me strong,
              <br />
              your hate makes me{' '}
              <span className="text-cr7-gold/80 font-light not-italic">unstoppable</span>.
            </p>
            <footer className="mt-8">
              <div className="w-6 h-px bg-cr7-gold/30 mx-auto mb-4" />
              <span className="text-[10px] font-semibold uppercase tracking-[0.3em] text-cr7-text-secondary/30">
                Cristiano Ronaldo
              </span>
            </footer>
          </motion.blockquote>
        </motion.div>
      </div>
    </section>
  )
}
