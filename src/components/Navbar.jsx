import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Link } from 'react-router-dom'
import { RxHamburgerMenu } from 'react-icons/rx'
import { IoCloseOutline } from 'react-icons/io5'

const navLinks = [
  { label: 'About', href: '#about' },
  { label: 'Work', href: '#portfolio' },
  { label: 'Brands', href: '#brands' },
  { label: 'Reel', href: '#reel' },
  { label: 'Contact', href: '#contact' },
]

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const handleNavClick = (href) => {
    setMenuOpen(false)
    const el = document.querySelector(href)
    if (el) el.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <>
      <motion.header
        initial={{ y: -80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.7, ease: 'easeOut' }}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          scrolled ? 'bg-dark/90 backdrop-blur-md border-b border-white/5' : 'bg-transparent'
        }`}
      >
        <nav className="max-w-7xl mx-auto px-6 md:px-10 h-16 flex items-center justify-between">
          {/* Logo */}
          <button
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            className="font-serif text-xl tracking-widest text-gold hover:text-gold-light transition-colors"
          >
            NHN
          </button>

          {/* Desktop links */}
          <ul className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <li key={link.label}>
                <button
                  onClick={() => handleNavClick(link.href)}
                  className="text-xs font-sans font-medium tracking-[0.2em] uppercase text-cream/70 hover:text-gold transition-colors duration-300"
                >
                  {link.label}
                </button>
              </li>
            ))}
            <li>
              <Link
                to="/admin"
                className="text-xs font-sans font-medium tracking-[0.2em] uppercase text-cream/30 hover:text-gold/60 transition-colors duration-300"
              >
                Admin
              </Link>
            </li>
          </ul>

          {/* Mobile hamburger */}
          <button
            className="md:hidden text-cream/80 hover:text-gold transition-colors"
            onClick={() => setMenuOpen(true)}
          >
            <RxHamburgerMenu size={22} />
          </button>
        </nav>
      </motion.header>

      {/* Mobile menu overlay */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-[60] bg-dark/95 backdrop-blur-lg flex flex-col"
          >
            <div className="flex justify-between items-center px-6 h-16">
              <span className="font-serif text-xl tracking-widest text-gold">NHN</span>
              <button onClick={() => setMenuOpen(false)} className="text-cream/80 hover:text-gold">
                <IoCloseOutline size={28} />
              </button>
            </div>
            <ul className="flex flex-col items-center justify-center flex-1 gap-8">
              {navLinks.map((link, i) => (
                <motion.li
                  key={link.label}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.07 + 0.1 }}
                >
                  <button
                    onClick={() => handleNavClick(link.href)}
                    className="font-serif text-3xl text-cream hover:text-gold transition-colors"
                  >
                    {link.label}
                  </button>
                </motion.li>
              ))}
              <motion.li
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: navLinks.length * 0.07 + 0.1 }}
              >
                <Link
                  to="/admin"
                  onClick={() => setMenuOpen(false)}
                  className="text-sm text-cream/30 hover:text-gold/60 tracking-widest uppercase"
                >
                  Admin
                </Link>
              </motion.li>
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
