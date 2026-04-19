import { useState, useRef } from 'react'
import { signOut } from 'firebase/auth'
import { collection, addDoc, deleteDoc, doc, serverTimestamp } from 'firebase/firestore'
import { ref as storageRef, uploadBytesResumable, getDownloadURL, deleteObject } from 'firebase/storage'
import { auth, db, storage } from '../firebase/config'
import { usePhotos, PLACEHOLDER_PHOTOS } from '../hooks/usePhotos'
import { useNavigate } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { IoCloseOutline, IoCloudUploadOutline, IoTrashOutline } from 'react-icons/io5'

const CATEGORIES = ['editorial', 'runway', 'commercial', 'campaign']

export default function AdminDashboard() {
  const navigate = useNavigate()
  const { photos, usingPlaceholders } = usePhotos()

  const [activeTab, setActiveTab] = useState('all')
  const [uploading, setUploading] = useState(false)
  const [progress, setProgress] = useState(0)
  const [uploadError, setUploadError] = useState('')
  const [preview, setPreview] = useState(null)
  const [file, setFile] = useState(null)
  const [category, setCategory] = useState('editorial')
  const [title, setTitle] = useState('')
  const [deleteConfirm, setDeleteConfirm] = useState(null)

  const fileInputRef = useRef(null)

  const handleLogout = async () => {
    await signOut(auth)
    navigate('/admin/login')
  }

  const handleFileChange = (e) => {
    const f = e.target.files[0]
    if (!f) return
    if (!f.type.startsWith('image/')) {
      setUploadError('Only image files are allowed.')
      return
    }
    if (f.size > 10 * 1024 * 1024) {
      setUploadError('File must be under 10MB.')
      return
    }
    setFile(f)
    setUploadError('')
    const reader = new FileReader()
    reader.onload = (ev) => setPreview(ev.target.result)
    reader.readAsDataURL(f)
  }

  const handleDrop = (e) => {
    e.preventDefault()
    const f = e.dataTransfer.files[0]
    if (f) {
      fileInputRef.current.files = e.dataTransfer.files
      handleFileChange({ target: { files: e.dataTransfer.files } })
    }
  }

  const handleUpload = async () => {
    if (!file) return
    setUploading(true)
    setUploadError('')
    try {
      const fileName = `${Date.now()}-${file.name.replace(/\s+/g, '_')}`
      const fileRef = storageRef(storage, `photos/${category}/${fileName}`)
      const uploadTask = uploadBytesResumable(fileRef, file)

      await new Promise((resolve, reject) => {
        uploadTask.on(
          'state_changed',
          (snap) => setProgress(Math.round((snap.bytesTransferred / snap.totalBytes) * 100)),
          reject,
          resolve
        )
      })

      const url = await getDownloadURL(uploadTask.snapshot.ref)
      await addDoc(collection(db, 'photos'), {
        url,
        category,
        title: title || `${category} — untitled`,
        storagePath: `photos/${category}/${fileName}`,
        createdAt: serverTimestamp(),
      })

      setFile(null)
      setPreview(null)
      setTitle('')
      setProgress(0)
    } catch (err) {
      setUploadError('Upload failed. Please try again.')
      console.error(err)
    } finally {
      setUploading(false)
    }
  }

  const handleDelete = async (photo) => {
    try {
      await deleteDoc(doc(db, 'photos', photo.id))
      if (photo.storagePath) {
        await deleteObject(storageRef(storage, photo.storagePath)).catch(() => {})
      }
    } catch (err) {
      console.error('Delete failed:', err)
    } finally {
      setDeleteConfirm(null)
    }
  }

  const displayed = activeTab === 'all'
    ? photos.filter((p) => !usingPlaceholders || !PLACEHOLDER_PHOTOS.find((x) => x.id === p.id))
    : photos.filter((p) => p.category === activeTab)

  const tabPhotos = usingPlaceholders ? [] : displayed

  return (
    <div className="min-h-screen bg-dark font-sans text-cream">
      {/* Header */}
      <header className="sticky top-0 z-40 bg-dark/90 backdrop-blur border-b border-cream/5 flex items-center justify-between px-6 md:px-10 h-14">
        <div>
          <span className="font-serif text-gold text-lg">NHN</span>
          <span className="ml-3 text-xs tracking-widest uppercase text-cream/30">Admin</span>
        </div>
        <div className="flex items-center gap-4">
          <a href="/" className="text-xs text-cream/30 hover:text-gold transition-colors tracking-widest uppercase">
            View Site
          </a>
          <button
            onClick={handleLogout}
            className="text-xs text-cream/30 hover:text-gold transition-colors tracking-widest uppercase"
          >
            Sign Out
          </button>
        </div>
      </header>

      <div className="max-w-6xl mx-auto px-6 md:px-10 py-10">

        {/* Upload panel */}
        <div className="bg-charcoal p-6 md:p-8 mb-10">
          <h2 className="text-sm font-semibold tracking-[0.2em] uppercase text-cream/70 mb-6">
            Upload Photo
          </h2>

          <div className="grid md:grid-cols-2 gap-8">
            {/* Drop zone */}
            <div
              onDrop={handleDrop}
              onDragOver={(e) => e.preventDefault()}
              onClick={() => fileInputRef.current.click()}
              className="relative border-2 border-dashed border-cream/10 hover:border-gold/40 transition-colors cursor-pointer flex flex-col items-center justify-center min-h-[200px] gap-3"
            >
              <input
                ref={fileInputRef}
                type="file"
                accept="image/*"
                onChange={handleFileChange}
                className="hidden"
              />
              {preview ? (
                <img src={preview} alt="Preview" className="max-h-48 object-contain" />
              ) : (
                <>
                  <IoCloudUploadOutline size={32} className="text-cream/20" />
                  <p className="text-xs text-cream/30 tracking-widest uppercase">
                    Drop image or click to browse
                  </p>
                  <p className="text-[10px] text-cream/15">Max 10MB · JPG, PNG, WEBP</p>
                </>
              )}
              {preview && (
                <button
                  onClick={(e) => { e.stopPropagation(); setPreview(null); setFile(null) }}
                  className="absolute top-2 right-2 text-cream/40 hover:text-gold"
                >
                  <IoCloseOutline size={20} />
                </button>
              )}
            </div>

            {/* Meta fields */}
            <div className="flex flex-col gap-4">
              <div className="flex flex-col gap-1.5">
                <label className="text-[10px] tracking-widest uppercase text-cream/40">Category</label>
                <select
                  value={category}
                  onChange={(e) => setCategory(e.target.value)}
                  className="bg-dark border border-cream/10 focus:border-gold outline-none px-4 py-2.5 text-sm text-cream capitalize"
                >
                  {CATEGORIES.map((c) => (
                    <option key={c} value={c}>{c.charAt(0).toUpperCase() + c.slice(1)}</option>
                  ))}
                </select>
              </div>
              <div className="flex flex-col gap-1.5">
                <label className="text-[10px] tracking-widest uppercase text-cream/40">Title (optional)</label>
                <input
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  placeholder="e.g. Azaaraz Campaign"
                  className="bg-dark border border-cream/10 focus:border-gold outline-none px-4 py-2.5 text-sm text-cream placeholder-cream/20"
                />
              </div>

              {uploadError && (
                <p className="text-sm text-red-400">{uploadError}</p>
              )}

              {uploading && (
                <div>
                  <div className="h-1 bg-cream/10 mt-2">
                    <div
                      className="h-full bg-gold transition-all duration-300"
                      style={{ width: `${progress}%` }}
                    />
                  </div>
                  <p className="text-xs text-cream/40 mt-1">{progress}%</p>
                </div>
              )}

              <button
                onClick={handleUpload}
                disabled={!file || uploading}
                className="mt-auto py-3 bg-gold text-dark text-xs font-semibold tracking-[0.2em] uppercase hover:bg-gold-light transition-colors disabled:opacity-40 disabled:cursor-not-allowed"
              >
                {uploading ? 'Uploading…' : 'Upload Photo'}
              </button>
            </div>
          </div>
        </div>

        {/* Photo library */}
        <div>
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-sm font-semibold tracking-[0.2em] uppercase text-cream/70">
              Photo Library
            </h2>
            {usingPlaceholders && (
              <p className="text-xs text-gold/60 tracking-wider">
                Firebase not connected — showing placeholders
              </p>
            )}
          </div>

          {/* Tabs */}
          <div className="flex flex-wrap gap-2 mb-6">
            {['all', ...CATEGORIES].map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`px-4 py-1.5 text-[10px] tracking-[0.2em] uppercase border transition-all ${
                  activeTab === tab
                    ? 'bg-gold text-dark border-gold'
                    : 'border-cream/15 text-cream/40 hover:border-gold/40 hover:text-gold/70'
                }`}
              >
                {tab}
              </button>
            ))}
          </div>

          {usingPlaceholders ? (
            <div className="text-center py-16 text-cream/20">
              <p className="font-serif text-2xl">No photos yet</p>
              <p className="text-sm mt-2">Upload your first photo above once Firebase is connected.</p>
            </div>
          ) : (
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-3">
              <AnimatePresence>
                {tabPhotos.map((photo) => (
                  <motion.div
                    key={photo.id}
                    layout
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.9 }}
                    className="relative group aspect-[3/4] overflow-hidden bg-charcoal"
                  >
                    <img
                      src={photo.url}
                      alt={photo.title}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-dark/70 opacity-0 group-hover:opacity-100 transition-opacity flex flex-col justify-between p-3">
                      <button
                        onClick={() => setDeleteConfirm(photo)}
                        className="self-end text-cream/60 hover:text-red-400 transition-colors"
                      >
                        <IoTrashOutline size={18} />
                      </button>
                      <div>
                        <p className="text-cream text-xs truncate">{photo.title}</p>
                        <p className="text-gold/70 text-[10px] uppercase tracking-wider">{photo.category}</p>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </AnimatePresence>
            </div>
          )}
        </div>
      </div>

      {/* Delete confirm modal */}
      <AnimatePresence>
        {deleteConfirm && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-dark/80 backdrop-blur-sm flex items-center justify-center px-6"
          >
            <motion.div
              initial={{ scale: 0.95, y: 10 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.95, y: 10 }}
              className="bg-charcoal p-8 max-w-sm w-full"
            >
              <h3 className="font-serif text-xl text-cream mb-2">Delete Photo</h3>
              <p className="text-sm text-cream/50 mb-6">
                &ldquo;{deleteConfirm.title}&rdquo; will be permanently removed from Firebase. This cannot be undone.
              </p>
              <div className="flex gap-3">
                <button
                  onClick={() => handleDelete(deleteConfirm)}
                  className="flex-1 py-2.5 bg-red-500/80 text-white text-xs font-semibold tracking-widest uppercase hover:bg-red-500 transition-colors"
                >
                  Delete
                </button>
                <button
                  onClick={() => setDeleteConfirm(null)}
                  className="flex-1 py-2.5 border border-cream/15 text-cream/50 text-xs font-semibold tracking-widest uppercase hover:border-cream/40 transition-colors"
                >
                  Cancel
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
