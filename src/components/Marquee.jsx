export default function Marquee({ reverse = false }) {
  const items = [
    'CR7',
    '\u2022',
    'SIUUU',
    '\u2022',
    'THE GOAT',
    '\u2022',
    'WORLD CUP 2026',
    '\u2022',
    '777,777,777',
    '\u2022',
    'CR7 COIN',
    '\u2022',
    'THE LAST DANCE',
    '\u2022',
    '900+ GOALS',
    '\u2022',
    'UNSTOPPABLE',
    '\u2022',
  ]

  const content = items.join('\u2003\u2003')

  return (
    <div className="relative py-5 md:py-6 overflow-hidden border-y border-cr7-gold/[0.06] bg-cr7-dark/30">
      {/* Edge fades */}
      <div className="absolute left-0 top-0 bottom-0 w-24 md:w-40 bg-gradient-to-r from-cr7-black to-transparent z-10" />
      <div className="absolute right-0 top-0 bottom-0 w-24 md:w-40 bg-gradient-to-l from-cr7-black to-transparent z-10" />

      <div
        className={`flex whitespace-nowrap ${
          reverse ? 'animate-marquee-reverse' : 'animate-marquee'
        }`}
      >
        <span className="text-[11px] md:text-xs font-semibold uppercase tracking-[0.35em] text-cr7-gold/[0.18] shrink-0">
          {content}
        </span>
        <span className="text-[11px] md:text-xs font-semibold uppercase tracking-[0.35em] text-cr7-gold/[0.18] shrink-0 ml-[2em]">
          {content}
        </span>
      </div>
    </div>
  )
}
