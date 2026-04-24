import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

const navLinks = [
  { name: 'Legacy', href: '#legacy' },
  { name: 'Archive', href: '#vault' },
  { name: 'About', href: '#about' },
  { name: 'How to Buy', href: '#how-to-buy' },
  { name: 'Community', href: '#community' },
]

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50)
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? 'hidden' : ''
    return () => { document.body.style.overflow = '' }
  }, [mobileOpen])

  return (
    <motion.nav
      initial={{ y: -100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.8, delay: 0.2, ease: [0.25, 0.46, 0.45, 0.94] }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled
          ? 'bg-cr7-black/90 backdrop-blur-xl border-b border-cr7-gold/[0.08]'
          : 'bg-transparent'
      }`}
    >
      <div className="max-w-6xl mx-auto px-6 sm:px-10 lg:px-8">
        <div className="flex items-center justify-between h-16 md:h-20">
          <motion.a
            href="#"
            className="flex items-baseline gap-1.5 group"
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
          >
            <span className="text-xl md:text-2xl font-black text-cr7-gold tracking-tight">
              CR7
            </span>
            <span className="text-[10px] md:text-xs font-medium text-cr7-text-secondary/60 uppercase tracking-[0.15em]">
              Coin
            </span>
          </motion.a>

          <div className="hidden md:flex items-center gap-1">
            {navLinks.map((link) => (
              <motion.a
                key={link.name}
                href={link.href}
                className="text-[13px] font-medium text-cr7-text-secondary/70 hover:text-cr7-text px-3.5 py-2 rounded-lg hover:bg-cr7-gold/[0.05] transition-all duration-200"
                whileHover={{ y: -1 }}
              >
                {link.name}
              </motion.a>
            ))}
            <motion.a
              href="#how-to-buy"
              className="ml-3 bg-cr7-gold/90 hover:bg-cr7-gold text-cr7-black font-bold text-[13px] px-5 py-2 rounded-lg transition-all duration-200"
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
            >
              Buy CR7
            </motion.a>
          </div>

          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            className="md:hidden text-cr7-text p-2 -mr-2"
            aria-label="Toggle menu"
          >
            <div className="w-5 h-4 relative flex flex-col justify-between">
              <span className={`block h-px w-5 bg-cr7-text-secondary transition-all duration-300 origin-center ${mobileOpen ? 'rotate-45 translate-y-[7.5px]' : ''}`} />
              <span className={`block h-px w-5 bg-cr7-text-secondary transition-all duration-300 ${mobileOpen ? 'opacity-0 scale-x-0' : ''}`} />
              <span className={`block h-px w-5 bg-cr7-text-secondary transition-all duration-300 origin-center ${mobileOpen ? '-rotate-45 -translate-y-[7.5px]' : ''}`} />
            </div>
          </button>
        </div>
      </div>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="md:hidden fixed inset-0 top-16 bg-cr7-black/[0.98] backdrop-blur-2xl z-40"
          >
            <div className="flex flex-col items-center justify-center h-full pb-20 gap-2">
              {navLinks.map((link, i) => (
                <motion.a
                  key={link.name}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 10 }}
                  transition={{ delay: i * 0.06, duration: 0.4 }}
                  className="text-xl font-medium text-cr7-text-secondary hover:text-cr7-text py-3 px-8 rounded-xl hover:bg-cr7-gold/[0.05] transition-all"
                >
                  {link.name}
                </motion.a>
              ))}
              <motion.a
                href="#how-to-buy"
                onClick={() => setMobileOpen(false)}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: navLinks.length * 0.06, duration: 0.4 }}
                className="bg-cr7-gold text-cr7-black font-bold text-base px-10 py-3 rounded-xl mt-4"
              >
                Buy CR7
              </motion.a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  )
}
