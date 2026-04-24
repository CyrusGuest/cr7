import { motion, useScroll, useTransform } from 'framer-motion'
import { useEffect, useState, useRef } from 'react'
import { CONTRACT_ADDRESS } from '../constants'

function ContractPill() {
  const [copied, setCopied] = useState(false)
  const handleCopy = () => {
    navigator.clipboard.writeText(CONTRACT_ADDRESS)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }
  return (
    <button
      onClick={handleCopy}
      className="group inline-flex items-center gap-2.5 max-w-full gradient-border bg-cr7-dark/40 hover:bg-cr7-dark/70 rounded-lg px-3.5 py-2 transition-colors duration-300"
    >
      <span className="text-[9px] sm:text-[10px] text-cr7-text-secondary/40 uppercase tracking-[0.3em] font-medium shrink-0">
        CA
      </span>
      <span className="w-px h-3 bg-cr7-gold/20 shrink-0" />
      <code className="text-cr7-gold/70 text-[11px] sm:text-xs font-mono truncate">
        {CONTRACT_ADDRESS}
      </code>
      <span className="text-cr7-text-secondary/30 group-hover:text-cr7-gold/60 transition-colors shrink-0">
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
  )
}

function CountdownUnit({ value, label }) {
  return (
    <div className="flex flex-col items-center">
      <div className="relative overflow-hidden">
        <div className="gradient-border bg-cr7-dark/60 backdrop-blur-md rounded-xl w-[3.2rem] h-[3.8rem] sm:w-[4.5rem] sm:h-[5.2rem] md:w-[5.5rem] md:h-[6.2rem] flex items-center justify-center">
          <motion.span
            key={value}
            initial={{ y: 20, opacity: 0, filter: 'blur(4px)' }}
            animate={{ y: 0, opacity: 1, filter: 'blur(0px)' }}
            transition={{ duration: 0.4, ease: [0.25, 0.46, 0.45, 0.94] }}
            className="text-xl sm:text-3xl md:text-4xl font-black text-cr7-gold tabular-nums"
          >
            {String(value).padStart(2, '0')}
          </motion.span>
        </div>
        {/* Reflection */}
        <div className="absolute inset-x-0 top-0 h-1/2 bg-gradient-to-b from-white/[0.03] to-transparent rounded-t-xl pointer-events-none" />
      </div>
      <span className="text-[8px] sm:text-[10px] text-cr7-text-secondary/40 uppercase tracking-[0.3em] mt-2.5 font-medium">
        {label}
      </span>
    </div>
  )
}

function useCountdown(targetDate) {
  const [timeLeft, setTimeLeft] = useState({ days: 0, hours: 0, minutes: 0, seconds: 0 })

  useEffect(() => {
    const tick = () => {
      const now = new Date().getTime()
      const distance = new Date(targetDate).getTime() - now
      if (distance <= 0) return
      setTimeLeft({
        days: Math.floor(distance / (1000 * 60 * 60 * 24)),
        hours: Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)),
        minutes: Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60)),
        seconds: Math.floor((distance % (1000 * 60)) / 1000),
      })
    }
    tick()
    const interval = setInterval(tick, 1000)
    return () => clearInterval(interval)
  }, [targetDate])

  return timeLeft
}

function AnimatedText({ text, delay = 0, className = '' }) {
  return (
    <span className={`inline-flex overflow-hidden ${className}`}>
      {text.split('').map((char, i) => (
        <motion.span
          key={i}
          initial={{ y: '120%', opacity: 0 }}
          animate={{ y: '0%', opacity: 1 }}
          transition={{
            duration: 0.8,
            delay: delay + i * 0.035,
            ease: [0.25, 0.46, 0.45, 0.94],
          }}
          className="inline-block"
        >
          {char === ' ' ? '\u00A0' : char}
        </motion.span>
      ))}
    </span>
  )
}

function GlowOrb({ className, delay = 0 }) {
  return (
    <motion.div
      className={`absolute rounded-full blur-3xl pointer-events-none ${className}`}
      initial={{ opacity: 0, scale: 0.5 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 2, delay, ease: 'easeOut' }}
    />
  )
}

export default function Hero() {
  const containerRef = useRef(null)
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end start'],
  })

  const contentY = useTransform(scrollYProgress, [0, 1], [0, 200])
  const contentOpacity = useTransform(scrollYProgress, [0, 0.4], [1, 0])
  const bgScale = useTransform(scrollYProgress, [0, 1], [1, 1.15])
  const watermarkX = useTransform(scrollYProgress, [0, 1], [0, -80])

  const countdown = useCountdown('2026-06-11T00:00:00')

  return (
    <section
      ref={containerRef}
      className="relative min-h-[100dvh] flex items-center justify-center overflow-hidden"
    >
      {/* Background layer with scale */}
      <motion.div className="absolute inset-0" style={{ scale: bgScale }}>
        {/* Base gradient */}
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_60%_at_50%_40%,_rgba(240,185,11,0.07)_0%,_transparent_70%)]" />

        {/* Ambient orbs */}
        <GlowOrb
          className="w-[500px] h-[500px] md:w-[700px] md:h-[700px] bg-cr7-gold/[0.04] top-[10%] left-[15%]"
          delay={0.5}
        />
        <GlowOrb
          className="w-[400px] h-[400px] md:w-[500px] md:h-[500px] bg-cr7-gold/[0.03] bottom-[10%] right-[10%]"
          delay={0.8}
        />
        <GlowOrb
          className="w-[300px] h-[300px] bg-cr7-gold/[0.02] top-[60%] left-[50%]"
          delay={1.2}
        />

        {/* Diagonal light streaks */}
        <motion.div
          className="absolute -top-[20%] left-[20%] w-[1px] h-[140%] bg-gradient-to-b from-transparent via-cr7-gold/[0.06] to-transparent rotate-[15deg]"
          animate={{ opacity: [0.3, 0.8, 0.3] }}
          transition={{ duration: 7, repeat: Infinity, ease: 'easeInOut' }}
        />
        <motion.div
          className="absolute -top-[20%] right-[30%] w-[1px] h-[140%] bg-gradient-to-b from-transparent via-cr7-gold/[0.04] to-transparent rotate-[-10deg]"
          animate={{ opacity: [0.6, 0.2, 0.6] }}
          transition={{ duration: 9, repeat: Infinity, ease: 'easeInOut' }}
        />
        <motion.div
          className="absolute -top-[20%] left-[60%] w-[1px] h-[140%] bg-gradient-to-b from-transparent via-cr7-gold/[0.03] to-transparent rotate-[8deg]"
          animate={{ opacity: [0.2, 0.5, 0.2] }}
          transition={{ duration: 11, repeat: Infinity, ease: 'easeInOut' }}
        />
      </motion.div>

      {/* CR7 portrait background */}
      <motion.div
        className="absolute inset-0 pointer-events-none select-none"
        style={{ x: watermarkX }}
      >
        <div
          className="absolute inset-0 bg-cover bg-center md:bg-right opacity-[0.22] md:opacity-[0.35]"
          style={{
            backgroundImage: 'url(/cr7/hero-cr7-binance-portrait.png)',
            maskImage:
              'radial-gradient(ellipse 90% 70% at 60% 50%, black 10%, transparent 75%)',
            WebkitMaskImage:
              'radial-gradient(ellipse 90% 70% at 60% 50%, black 10%, transparent 75%)',
          }}
        />
        {/* Color + darken overlay to keep gold tones dominant */}
        <div className="absolute inset-0 bg-gradient-to-b from-cr7-black/60 via-cr7-black/40 to-cr7-black" />
        <div className="absolute inset-0 bg-gradient-to-r from-cr7-black via-cr7-black/40 to-transparent md:via-cr7-black/20" />
      </motion.div>

      {/* Content */}
      <motion.div
        className="relative z-10 max-w-5xl mx-auto px-6 sm:px-10 lg:px-8 text-center"
        style={{ y: contentY, opacity: contentOpacity }}
      >
        {/* Overline badge */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9, filter: 'blur(10px)' }}
          animate={{ opacity: 1, scale: 1, filter: 'blur(0px)' }}
          transition={{ duration: 1, delay: 0.3, ease: [0.25, 0.46, 0.45, 0.94] }}
          className="mb-8 md:mb-10"
        >
          <span className="inline-flex items-center gap-3 text-cr7-gold/60 text-[10px] sm:text-[11px] font-semibold uppercase tracking-[0.35em]">
            <motion.span
              className="w-8 h-px bg-gradient-to-r from-transparent to-cr7-gold/40"
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ duration: 1, delay: 0.8 }}
              style={{ transformOrigin: 'left' }}
            />
            World Cup 2026 &middot; The Last Dance
            <motion.span
              className="w-8 h-px bg-gradient-to-l from-transparent to-cr7-gold/40"
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ duration: 1, delay: 0.8 }}
              style={{ transformOrigin: 'right' }}
            />
          </span>
        </motion.div>

        {/* Main headline — character animation */}
        <div className="mb-2 md:mb-3">
          <h1 className="text-6xl sm:text-8xl md:text-9xl lg:text-[10rem] font-black tracking-[-0.05em] leading-[0.82]">
            <AnimatedText text="CR7" delay={0.5} className="text-cr7-text" />
          </h1>
        </div>
        <div className="mb-8 md:mb-10">
          <h1 className="text-6xl sm:text-8xl md:text-9xl lg:text-[10rem] font-black tracking-[-0.05em] leading-[0.82]">
            <span className="bg-gradient-to-r from-cr7-gold-dark via-cr7-gold to-cr7-gold-light bg-clip-text text-transparent">
              <AnimatedText text="COIN" delay={0.7} />
            </span>
          </h1>
        </div>

        {/* Subheading */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 1.2, ease: [0.25, 0.46, 0.45, 0.94] }}
          className="mb-10 md:mb-14"
        >
          <p className="text-cr7-text-secondary/60 text-sm sm:text-base md:text-lg max-w-lg mx-auto leading-relaxed font-light">
            One last World Cup. One legendary token.
          </p>
          <p className="text-cr7-text/70 text-sm sm:text-base md:text-lg max-w-lg mx-auto leading-relaxed font-light mt-1">
            Celebrate CR7's final chapter on the world stage.
          </p>
        </motion.div>

        {/* Countdown */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 1.4, ease: [0.25, 0.46, 0.45, 0.94] }}
          className="mb-12 md:mb-16"
        >
          <p className="text-[9px] sm:text-[10px] text-cr7-text-secondary/30 uppercase tracking-[0.4em] mb-5 font-medium">
            Until Kickoff
          </p>
          <div className="flex items-center justify-center gap-2.5 sm:gap-4 md:gap-5">
            <CountdownUnit value={countdown.days} label="Days" />
            <span className="text-cr7-gold/15 text-lg md:text-2xl font-extralight self-center mb-4">:</span>
            <CountdownUnit value={countdown.hours} label="Hours" />
            <span className="text-cr7-gold/15 text-lg md:text-2xl font-extralight self-center mb-4">:</span>
            <CountdownUnit value={countdown.minutes} label="Min" />
            <span className="text-cr7-gold/15 text-lg md:text-2xl font-extralight self-center mb-4">:</span>
            <CountdownUnit value={countdown.seconds} label="Sec" />
          </div>
        </motion.div>

        {/* CTAs */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 1.6, ease: [0.25, 0.46, 0.45, 0.94] }}
          className="flex flex-col sm:flex-row gap-3 justify-center items-center"
        >
          <motion.a
            href="#how-to-buy"
            className="group relative w-full sm:w-auto overflow-hidden rounded-xl transition-all duration-300"
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.97 }}
          >
            {/* Animated shimmer on button */}
            <div className="absolute inset-0 bg-cr7-gold" />
            <motion.div
              className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent skew-x-12"
              initial={{ x: '-200%' }}
              whileHover={{ x: '200%' }}
              transition={{ duration: 0.6 }}
            />
            <span className="relative z-10 block text-cr7-black font-bold text-sm px-10 py-3.5 md:py-4">
              Buy CR7
            </span>
          </motion.a>
          <motion.a
            href="#legacy"
            className="w-full sm:w-auto border border-cr7-text-secondary/15 hover:border-cr7-gold/30 text-cr7-text-secondary/70 hover:text-cr7-text font-medium text-sm px-10 py-3.5 md:py-4 rounded-xl transition-all duration-400"
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.97 }}
          >
            The Legacy
          </motion.a>
        </motion.div>

        {/* Contract address pill */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 1.8, ease: [0.25, 0.46, 0.45, 0.94] }}
          className="mt-8 md:mt-10 flex justify-center px-4"
        >
          <ContractPill />
        </motion.div>
      </motion.div>

      {/* Bottom gradient fade */}
      <div className="absolute bottom-0 left-0 right-0 h-40 bg-gradient-to-t from-cr7-black via-cr7-black/80 to-transparent pointer-events-none" />

      {/* Scroll indicator */}
      <motion.div
        className="absolute bottom-8 left-1/2 -translate-x-1/2 z-20"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2.5 }}
      >
        <motion.div
          animate={{ y: [0, 6, 0] }}
          transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
        >
          <svg className="w-5 h-8 text-cr7-text-secondary/20" fill="none" stroke="currentColor" viewBox="0 0 20 32">
            <rect x="1" y="1" width="18" height="30" rx="9" strokeWidth="1" />
            <motion.circle
              cx="10"
              cy="10"
              r="2"
              fill="currentColor"
              className="text-cr7-gold/40"
              animate={{ cy: [8, 18, 8] }}
              transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
            />
          </svg>
        </motion.div>
      </motion.div>
    </section>
  )
}
