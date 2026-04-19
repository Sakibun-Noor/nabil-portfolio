import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'

// Replace with real brand names or logo <img> tags as the client provides them
const BRANDS = [
  'Raw Nation', 'PINK', 'Zurhem', 'Azaaraz', 'Bloom Agency',
  'Arka Fashion Week', 'IMG Models', 'Elite Model', 'ECSTASY', 'Sailor',
  'Le Reve', 'Richman', 'Yellow', 'Aarong', 'Infinity',
]

function BrandItem({ name }) {
  return (
    <span className="inline-flex items-center px-8 md:px-12 shrink-0">
      <span className="font-serif text-lg md:text-xl tracking-[0.15em] uppercase text-cream/30 hover:text-gold/70 transition-colors duration-500 whitespace-nowrap">
        {name}
      </span>
      <span className="ml-8 md:ml-12 text-gold/20 select-none">✦</span>
    </span>
  )
}

export default function Brands() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-100px' })

  // Duplicate for seamless loop
  const doubled = [...BRANDS, ...BRANDS]

  return (
    <section id="brands" ref={ref} className="bg-charcoal py-24 md:py-32 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 md:px-10 mb-12 md:mb-16">
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-xs tracking-[0.35em] uppercase text-gold font-sans mb-3"
        >
          Collaborated With
        </motion.p>
        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, delay: 0.1 }}
          className="font-serif text-4xl md:text-5xl font-bold text-cream"
        >
          Brands &amp; Clients
        </motion.h2>
      </div>

      {/* Marquee row 1 — left */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={inView ? { opacity: 1 } : {}}
        transition={{ duration: 0.8, delay: 0.3 }}
        className="relative flex overflow-hidden py-4 border-t border-b border-cream/5"
      >
        <div className="flex animate-marquee">
          {doubled.map((b, i) => (
            <BrandItem key={`a-${i}`} name={b} />
          ))}
        </div>
        {/* Fade edges */}
        <div className="pointer-events-none absolute inset-y-0 left-0 w-24 bg-gradient-to-r from-charcoal to-transparent" />
        <div className="pointer-events-none absolute inset-y-0 right-0 w-24 bg-gradient-to-l from-charcoal to-transparent" />
      </motion.div>

      {/* Marquee row 2 — right */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={inView ? { opacity: 1 } : {}}
        transition={{ duration: 0.8, delay: 0.45 }}
        className="relative flex overflow-hidden py-4 mt-4 border-b border-cream/5"
      >
        <div className="flex animate-marquee-reverse">
          {doubled.map((b, i) => (
            <BrandItem key={`b-${i}`} name={b} />
          ))}
        </div>
        <div className="pointer-events-none absolute inset-y-0 left-0 w-24 bg-gradient-to-r from-charcoal to-transparent" />
        <div className="pointer-events-none absolute inset-y-0 right-0 w-24 bg-gradient-to-l from-charcoal to-transparent" />
      </motion.div>
    </section>
  )
}
