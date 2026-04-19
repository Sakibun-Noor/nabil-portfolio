import { useRef, useState } from 'react'
import { motion, useInView } from 'framer-motion'
import { HiPlay } from 'react-icons/hi'

// Replace with the client's YouTube showreel embed URL
// Format: https://www.youtube.com/embed/VIDEO_ID
const REEL_EMBED_URL = ''

// Thumbnail shown before play — replace with actual reel thumbnail
const REEL_THUMBNAIL = '/images/reel-thumbnail.jpg'

export default function VideoReel() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-100px' })
  const [playing, setPlaying] = useState(false)

  return (
    <section id="reel" ref={ref} className="bg-dark py-24 md:py-36">
      <div className="max-w-5xl mx-auto px-6 md:px-10">
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-xs tracking-[0.35em] uppercase text-gold font-sans mb-3 text-center"
        >
          Motion
        </motion.p>
        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, delay: 0.1 }}
          className="font-serif text-4xl md:text-5xl font-bold text-cream text-center mb-12"
        >
          Showreel
        </motion.h2>

        <motion.div
          initial={{ opacity: 0, scale: 0.97 }}
          animate={inView ? { opacity: 1, scale: 1 } : {}}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="relative aspect-video bg-charcoal overflow-hidden"
        >
          {REEL_EMBED_URL && playing ? (
            <iframe
              src={`${REEL_EMBED_URL}?autoplay=1&rel=0`}
              title="Naimul Hassan Nabil — Showreel"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
              className="absolute inset-0 w-full h-full"
            />
          ) : (
            /* Thumbnail + play button overlay */
            <div className="absolute inset-0 flex items-center justify-center group cursor-pointer"
              onClick={() => REEL_EMBED_URL ? setPlaying(true) : null}
            >
              <img
                src={REEL_THUMBNAIL}
                alt="Showreel thumbnail"
                className="absolute inset-0 w-full h-full object-cover opacity-50"
                onError={(e) => { e.target.style.display = 'none' }}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-dark/60 to-transparent" />

              {/* Placeholder text when no reel added */}
              {!REEL_EMBED_URL && (
                <div className="absolute inset-0 flex flex-col items-center justify-center gap-2">
                  <span className="font-serif text-4xl text-cream/10">Showreel</span>
                  <span className="text-xs tracking-widest uppercase text-cream/20">
                    Add YouTube URL in VideoReel.jsx
                  </span>
                </div>
              )}

              <motion.button
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.95 }}
                className="relative z-10 w-16 h-16 md:w-20 md:h-20 rounded-full border-2 border-gold/70 flex items-center justify-center text-gold hover:bg-gold hover:text-dark transition-all duration-300 group-hover:border-gold"
              >
                <HiPlay size={28} className="ml-1" />
              </motion.button>
            </div>
          )}
        </motion.div>
      </div>
    </section>
  )
}
