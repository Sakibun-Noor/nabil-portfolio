import { useState, useEffect } from 'react'
import { collection, onSnapshot, query, orderBy } from 'firebase/firestore'
import { db } from '../firebase/config'

// Placeholder photos shown before Firebase is configured or when collection is empty
export const PLACEHOLDER_PHOTOS = [
  { id: 'p1', url: 'https://picsum.photos/seed/fashion1/600/900', category: 'editorial', title: 'Editorial — Studio' },
  { id: 'p2', url: 'https://picsum.photos/seed/fashion2/600/800', category: 'editorial', title: 'Editorial — Outdoor' },
  { id: 'p3', url: 'https://picsum.photos/seed/fashion3/600/750', category: 'runway', title: 'Runway — Fashion Week' },
  { id: 'p4', url: 'https://picsum.photos/seed/fashion4/600/900', category: 'commercial', title: 'Commercial — Brand Campaign' },
  { id: 'p5', url: 'https://picsum.photos/seed/fashion5/600/800', category: 'runway', title: 'Runway — Showpiece' },
  { id: 'p6', url: 'https://picsum.photos/seed/fashion6/600/1000', category: 'campaign', title: 'Campaign — Winter 24/25' },
  { id: 'p7', url: 'https://picsum.photos/seed/fashion7/600/850', category: 'editorial', title: 'Editorial — Monochrome' },
  { id: 'p8', url: 'https://picsum.photos/seed/fashion8/600/900', category: 'commercial', title: 'Commercial — Streetwear' },
  { id: 'p9', url: 'https://picsum.photos/seed/fashion9/600/750', category: 'campaign', title: 'Campaign — Summer' },
  { id: 'p10', url: 'https://picsum.photos/seed/fashion10/600/900', category: 'editorial', title: 'Editorial — High Fashion' },
  { id: 'p11', url: 'https://picsum.photos/seed/fashion11/600/800', category: 'runway', title: 'Runway — Closing Walk' },
  { id: 'p12', url: 'https://picsum.photos/seed/fashion12/600/950', category: 'campaign', title: 'Campaign — Denim' },
]

export function usePhotos() {
  const [photos, setPhotos] = useState([])
  const [loading, setLoading] = useState(true)
  const [usingPlaceholders, setUsingPlaceholders] = useState(false)

  useEffect(() => {
    // If Firebase env vars aren't set, fall back to placeholders
    if (!import.meta.env.VITE_FIREBASE_PROJECT_ID) {
      setPhotos(PLACEHOLDER_PHOTOS)
      setUsingPlaceholders(true)
      setLoading(false)
      return
    }

    const q = query(collection(db, 'photos'), orderBy('createdAt', 'desc'))
    const unsubscribe = onSnapshot(
      q,
      (snapshot) => {
        const data = snapshot.docs.map((doc) => ({ id: doc.id, ...doc.data() }))
        if (data.length === 0) {
          setPhotos(PLACEHOLDER_PHOTOS)
          setUsingPlaceholders(true)
        } else {
          setPhotos(data)
          setUsingPlaceholders(false)
        }
        setLoading(false)
      },
      () => {
        setPhotos(PLACEHOLDER_PHOTOS)
        setUsingPlaceholders(true)
        setLoading(false)
      }
    )

    return () => unsubscribe()
  }, [])

  return { photos, loading, usingPlaceholders }
}
