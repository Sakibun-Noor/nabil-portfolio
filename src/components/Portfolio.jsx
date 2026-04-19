import { useState, useRef } from 'react'
import { motion, useInView, AnimatePresence } from 'framer-motion'
import { usePhotos } from '../hooks/usePhotos'
import Lightbox from './Lightbox'

const CATEGORIES = ['All', 'Editorial', 'Runway', 'Commercial', 'Campaign']

export default function Portfolio() {
  const { photos, loading } = usePhotos()
  const [activeCategory, setActiveCategory] = useState('All')
  const [lightboxIndex, setLightboxIndex] = useState(null)

  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })

  const filtered =
    activeCategory === 'All'
      ? photos
      : photos.filter((p) => p.category.toLowerCase() === activeCategory.toLowerCase())

  const openLightbox = (photo) => {
    const index = filtered.indexOf(photo)
    setLightboxIndex(index)
  }

  return (
    <section id="portfolio" ref={ref} className="bg-dark py-24 md:py-36">
      <div className="max-w-7xl mx-auto px-6 md:px-10">

        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 mb-12">
          <div>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6 }}
              className="text-xs tracking-[0.35em] uppercase text-gold font-sans mb-3"
            >
              Portfolio
            </motion.p>
            <motion.h2
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.7, delay: 0.1 }}
              className="font-serif text-4xl md:text-5xl font-bold text-cream leading-tight"
            >
              My Work
            </motion.h2>
          </div>

          {/* Category filter */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="flex flex-wrap gap-2"
          >
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`px-4 py-1.5 text-[10px] tracking-[0.2em] uppercase font-sans font-medium transition-all duration-300 border ${
                  activeCategory === cat
                    ? 'bg-gold text-dark border-gold'
                    : 'border-cream/20 text-cream/50 hover:border-gold/60 hover:text-gold/80'
                }`}
              >
                {cat}
              </button>
            ))}
          </motion.div>
        </div>

        {/* Grid */}
        {loading ? (
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 md:gap-4">
            {Array.from({ length: 8 }).map((_, i) => (
              <div key={i} className="aspect-[3/4] bg-charcoal animate-pulse" />
            ))}
          </div>
        ) : (
          <AnimatePresence mode="wait">
            <motion.div
              key={activeCategory}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.35 }}
              className="columns-2 md:columns-3 lg:columns-4 gap-3 md:gap-4 space-y-3 md:space-y-4"
            >
              {filtered.map((photo, i) => (
                <motion.div
                  key={photo.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: i * 0.05 }}
                  className="break-inside-avoid cursor-pointer group relative overflow-hidden"
                  onClick={() => openLightbox(photo)}
                >
                  <img
                    src={photo.url}
                    alt={photo.title}
                    loading="lazy"
                    className="w-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  {/* Hover overlay */}
                  <div className="absolute inset-0 bg-dark/70 opacity-0 group-hover:opacity-100 transition-opacity duration-400 flex flex-col justify-end p-4">
                    <p className="text-cream text-xs font-sans font-medium truncate">
                      {photo.title}
                    </p>
                    <p className="text-gold text-[10px] tracking-widest uppercase mt-0.5">
                      {photo.category}
                    </p>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </AnimatePresence>
        )}

        {filtered.length === 0 && !loading && (
          <div className="text-center py-20 text-cream/30">
            <p className="font-serif text-2xl">No photos yet</p>
            <p className="text-sm mt-2 tracking-widest uppercase">Add photos via the admin dashboard</p>
          </div>
        )}
      </div>

      {/* Lightbox */}
      {lightboxIndex !== null && (
        <Lightbox
          photos={filtered}
          currentIndex={lightboxIndex}
          onClose={() => setLightboxIndex(null)}
          onPrev={() => setLightboxIndex((i) => (i - 1 + filtered.length) % filtered.length)}
          onNext={() => setLightboxIndex((i) => (i + 1) % filtered.length)}
        />
      )}
    </section>
  )
}
