import { useRef } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import { HiArrowDown } from 'react-icons/hi'

// Replace with client's hero photo: put image in public/images/hero.jpg
const HERO_IMAGE = '/images/hero.jpg'

export default function Hero() {
  const containerRef = useRef(null)
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end start'],
  })

  const bgY = useTransform(scrollYProgress, [0, 1], ['0%', '30%'])
  const textY = useTransform(scrollYProgress, [0, 1], ['0%', '15%'])
  const opacity = useTransform(scrollYProgress, [0, 0.6], [1, 0])

  const scrollToAbout = () => {
    document.querySelector('#about')?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <section
      ref={containerRef}
      id="hero"
      className="relative h-screen min-h-[700px] overflow-hidden bg-dark flex items-end"
    >
      {/* Parallax background image */}
      <motion.div
        style={{ y: bgY }}
        className="absolute inset-0 will-change-transform"
      >
        <div
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{ backgroundImage: `url(${HERO_IMAGE})` }}
        />
        {/* Gradient overlays */}
        <div className="absolute inset-0 bg-gradient-to-r from-dark/80 via-dark/40 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-t from-dark via-transparent to-dark/30" />

        {/* Fallback placeholder shown when no hero image */}
        <div
          className="absolute inset-0 -z-10 flex items-center justify-center"
          style={{ background: 'linear-gradient(135deg, #1a1a1a 0%, #0d0d0d 50%, #2a1a0a 100%)' }}
        >
          <span className="text-white/5 font-serif text-[12vw] font-black select-none">NHN</span>
        </div>
      </motion.div>

      {/* Editorial header strip */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.3, duration: 0.8 }}
        className="absolute top-20 left-0 right-0 flex justify-between items-center px-6 md:px-10 text-[10px] tracking-[0.3em] uppercase text-cream/30"
      >
        <span>Naimul Hassan Nabil</span>
        <span>Portfolio</span>
        <span>2025</span>
      </motion.div>

      {/* Main hero content */}
      <motion.div
        style={{ y: textY, opacity }}
        className="relative z-10 w-full max-w-7xl mx-auto px-6 md:px-10 pb-24 md:pb-32"
      >
        <motion.p
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.5, duration: 0.7 }}
          className="text-xs tracking-[0.35em] uppercase text-gold mb-4 font-sans"
        >
          I&apos;m
        </motion.p>

        <div className="overflow-hidden">
          <motion.h1
            initial={{ y: 80, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.55, duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
            className="font-serif font-black text-[13vw] md:text-[9vw] lg:text-[8vw] leading-[0.9] text-cream"
          >
            Naimul
          </motion.h1>
        </div>

        <div className="overflow-hidden">
          <motion.h1
            initial={{ y: 80, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.65, duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
            className="font-serif font-black italic text-[13vw] md:text-[9vw] lg:text-[8vw] leading-[0.9] text-gold"
          >
            Hassan Nabil
          </motion.h1>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.9, duration: 0.7 }}
          className="mt-6 flex flex-col sm:flex-row sm:items-center gap-4 sm:gap-8"
        >
          <p className="text-sm text-cream/60 font-sans font-light leading-relaxed max-w-xs">
            Professional Fashion &amp; Commercial Model with runway, editorial,
            and campaign experience. Based in Dhaka, Bangladesh.
          </p>
          <div className="flex gap-4 shrink-0">
            <button
              onClick={() => document.querySelector('#portfolio')?.scrollIntoView({ behavior: 'smooth' })}
              className="px-6 py-3 bg-gold text-dark text-xs font-sans font-semibold tracking-[0.2em] uppercase hover:bg-gold-light transition-colors duration-300"
            >
              View Work
            </button>
            <button
              onClick={() => document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' })}
              className="px-6 py-3 border border-cream/30 text-cream text-xs font-sans font-medium tracking-[0.2em] uppercase hover:border-gold hover:text-gold transition-colors duration-300"
            >
              Contact
            </button>
          </div>
        </motion.div>
      </motion.div>

      {/* Scroll indicator */}
      <motion.button
        onClick={scrollToAbout}
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1.4, duration: 0.6 }}
        style={{ opacity }}
        className="absolute bottom-8 right-8 md:right-10 z-10 flex flex-col items-center gap-2 text-cream/40 hover:text-gold transition-colors group"
      >
        <span className="text-[9px] tracking-[0.3em] uppercase">Scroll</span>
        <motion.div
          animate={{ y: [0, 5, 0] }}
          transition={{ repeat: Infinity, duration: 1.8, ease: 'easeInOut' }}
        >
          <HiArrowDown size={14} />
        </motion.div>
      </motion.button>
    </section>
  )
}
