import { useEffect, useCallback } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { IoCloseOutline, IoChevronBackOutline, IoChevronForwardOutline } from 'react-icons/io5'

export default function Lightbox({ photos, currentIndex, onClose, onPrev, onNext }) {
  const photo = photos[currentIndex]

  const handleKeyDown = useCallback(
    (e) => {
      if (e.key === 'Escape') onClose()
      if (e.key === 'ArrowLeft') onPrev()
      if (e.key === 'ArrowRight') onNext()
    },
    [onClose, onPrev, onNext]
  )

  useEffect(() => {
    document.addEventListener('keydown', handleKeyDown)
    document.body.style.overflow = 'hidden'
    return () => {
      document.removeEventListener('keydown', handleKeyDown)
      document.body.style.overflow = ''
    }
  }, [handleKeyDown])

  if (!photo) return null

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.25 }}
        className="fixed inset-0 z-[100] bg-dark/95 backdrop-blur-sm flex items-center justify-center"
        onClick={onClose}
      >
        {/* Close */}
        <button
          onClick={onClose}
          className="absolute top-5 right-5 text-cream/60 hover:text-gold transition-colors z-10"
        >
          <IoCloseOutline size={32} />
        </button>

        {/* Caption */}
        <div className="absolute bottom-6 left-0 right-0 text-center z-10">
          <p className="text-xs tracking-[0.2em] uppercase text-cream/50 font-sans">
            {photo.title}
          </p>
          <p className="text-[10px] tracking-widest uppercase text-gold/60 mt-1">
            {photo.category}
          </p>
          <p className="text-[10px] text-cream/30 mt-2">
            {currentIndex + 1} / {photos.length}
          </p>
        </div>

        {/* Prev */}
        {photos.length > 1 && (
          <button
            onClick={(e) => { e.stopPropagation(); onPrev() }}
            className="absolute left-4 top-1/2 -translate-y-1/2 text-cream/40 hover:text-gold transition-colors z-10 p-2"
          >
            <IoChevronBackOutline size={30} />
          </button>
        )}

        {/* Next */}
        {photos.length > 1 && (
          <button
            onClick={(e) => { e.stopPropagation(); onNext() }}
            className="absolute right-4 top-1/2 -translate-y-1/2 text-cream/40 hover:text-gold transition-colors z-10 p-2"
          >
            <IoChevronForwardOutline size={30} />
          </button>
        )}

        {/* Image */}
        <motion.div
          key={currentIndex}
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.96 }}
          transition={{ duration: 0.3 }}
          className="max-w-3xl max-h-[80vh] mx-16 flex items-center justify-center"
          onClick={(e) => e.stopPropagation()}
        >
          <img
            src={photo.url}
            alt={photo.title}
            className="max-h-[80vh] max-w-full object-contain shadow-2xl"
          />
        </motion.div>
      </motion.div>
    </AnimatePresence>
  )
}
