import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'

// Replace with client's about photo: public/images/about.jpg
const ABOUT_IMAGE = '/images/about.jpg'

const stats = [
  { label: 'Height', value: "5'9\" (180cm)" },
  { label: 'Chest', value: '38"' },
  { label: 'Waist', value: '30"' },
  { label: 'Shoe', value: '11 US / 43 BD' },
  { label: 'Hair', value: 'Dark Brown' },
  { label: 'Eyes', value: 'Brown' },
  { label: 'Location', value: 'Dhaka, BD' },
  { label: 'Agencies', value: 'Elite, IMG (Mock)' },
]

const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0 },
}

export default function About() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-100px' })

  return (
    <section id="about" ref={ref} className="bg-cream py-24 md:py-36 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 md:px-10">

        {/* Section label */}
        <motion.p
          variants={fadeUp}
          initial="hidden"
          animate={inView ? 'visible' : 'hidden'}
          transition={{ duration: 0.6 }}
          className="text-xs tracking-[0.35em] uppercase text-gold font-sans mb-4"
        >
          About Me
        </motion.p>

        <div className="grid md:grid-cols-2 gap-16 lg:gap-24 items-start">
          {/* Left — text */}
          <div>
            <motion.h2
              variants={fadeUp}
              initial="hidden"
              animate={inView ? 'visible' : 'hidden'}
              transition={{ duration: 0.7, delay: 0.1 }}
              className="font-serif text-4xl md:text-5xl lg:text-6xl font-bold text-charcoal leading-tight mb-8"
            >
              Crafting stories
              <br />
              <span className="italic text-gold">through fashion</span>
            </motion.h2>

            <motion.p
              variants={fadeUp}
              initial="hidden"
              animate={inView ? 'visible' : 'hidden'}
              transition={{ duration: 0.7, delay: 0.2 }}
              className="text-charcoal/70 font-sans font-light text-base leading-relaxed mb-6"
            >
              Naimul Hassan Nabil is a professional fashion and commercial model based in Dhaka, Bangladesh. With experience spanning editorial campaigns, runway shows, and brand collaborations, Nabil brings a unique blend of raw energy and refined elegance to every shoot.
            </motion.p>

            <motion.p
              variants={fadeUp}
              initial="hidden"
              animate={inView ? 'visible' : 'hidden'}
              transition={{ duration: 0.7, delay: 0.3 }}
              className="text-charcoal/70 font-sans font-light text-base leading-relaxed mb-10"
            >
              His versatility across styles — from high fashion to streetwear, traditional to contemporary — has made him a sought-after presence in the Bangladeshi fashion industry, with growing recognition on the international stage.
            </motion.p>

            {/* Stats / Comp card */}
            <motion.div
              variants={fadeUp}
              initial="hidden"
              animate={inView ? 'visible' : 'hidden'}
              transition={{ duration: 0.7, delay: 0.4 }}
            >
              <p className="text-[10px] tracking-[0.3em] uppercase text-charcoal/40 font-sans mb-4">
                Model Stats
              </p>
              <div className="grid grid-cols-2 gap-x-8 gap-y-4 border-t border-charcoal/10 pt-4">
                {stats.map((s) => (
                  <div key={s.label} className="flex justify-between items-baseline border-b border-charcoal/10 pb-3">
                    <span className="text-[11px] uppercase tracking-widest text-charcoal/40 font-sans">
                      {s.label}
                    </span>
                    <span className="text-sm font-sans font-medium text-charcoal">
                      {s.value}
                    </span>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>

          {/* Right — photo */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={inView ? { opacity: 1, scale: 1 } : {}}
            transition={{ duration: 0.9, delay: 0.2, ease: 'easeOut' }}
            className="relative"
          >
            <div className="relative aspect-[3/4] overflow-hidden">
              <img
                src={ABOUT_IMAGE}
                alt="Naimul Hassan Nabil"
                className="w-full h-full object-cover"
                onError={(e) => {
                  e.target.style.display = 'none'
                  e.target.nextSibling.style.display = 'flex'
                }}
              />
              {/* Placeholder shown when about.jpg is missing */}
              <div
                className="absolute inset-0 bg-charcoal/10 hidden items-center justify-center"
                style={{ display: 'none' }}
              >
                <div className="text-center">
                  <p className="font-serif text-5xl text-charcoal/20">NHN</p>
                  <p className="text-xs text-charcoal/30 mt-2 tracking-widest uppercase">Add photo here</p>
                  <p className="text-xs text-charcoal/20 mt-1">public/images/about.jpg</p>
                </div>
              </div>
            </div>
            {/* Gold accent border */}
            <div className="absolute -bottom-4 -right-4 w-24 h-24 border-r-2 border-b-2 border-gold" />
            <div className="absolute -top-4 -left-4 w-16 h-16 border-l-2 border-t-2 border-gold/40" />
          </motion.div>
        </div>
      </div>
    </section>
  )
}
