import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import { Helmet } from 'react-helmet-async'
import { X, ChevronLeft, ChevronRight } from 'lucide-react'
import PageTransition from '../components/ui/PageTransition'
import SectionHeader from '../components/ui/SectionHeader'

function FadeIn({ children, delay = 0, className = '' }) {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.1 })
  return (
    <motion.div ref={ref} initial={{ opacity: 0, y: 24 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.65, ease: 'easeOut', delay }} className={className}>
      {children}
    </motion.div>
  )
}

const galleryCategories = [
  {
    label: 'All',
    key: 'all',
  },
  {
    label: 'Performances',
    key: 'performances',
  },
  {
    label: 'Accompaniment',
    key: 'accompaniment',
  },
  {
    label: 'Teaching',
    key: 'teaching',
  },
]

const galleryItems = [
  { src: '/images/SirStudentUdayKulkarni.jpg', caption: 'Dr Uday Kulkarni — Solo Recital', category: 'performances' },
  { src: '/images/SirStudentUdayKulkarni.jpg', caption: 'With Pt. Anindo Chatterji', category: 'accompaniment' },
  { src: '/images/SirStudentUdayKulkarni.jpg', caption: 'Teaching Session at Goa College of Music', category: 'teaching' },
  { src: '/images/SirStudentUdayKulkarni.jpg', caption: 'Classical Concert — Tabla Solo', category: 'performances' },
  { src: '/images/SirStudentUdayKulkarni.jpg', caption: 'Accompanying a Vocal Recital', category: 'accompaniment' },
  { src: '/images/SirStudentUdayKulkarni.jpg', caption: 'Masterclass in Progress', category: 'teaching' },
  { src: '/images/SirStudentUdayKulkarni.jpg', caption: 'Stage Performance — Festival of Music', category: 'performances' },
  { src: '/images/SirStudentUdayKulkarni.jpg', caption: 'Duet with Sitar Maestro', category: 'accompaniment' },
  { src: '/images/SirStudentUdayKulkarni.jpg', caption: 'Annual Recital — Goa', category: 'performances' },
]

export default function Gallery() {
  const [activeFilter, setActiveFilter] = useState('all')
  const [lightbox, setLightbox] = useState(null)

  const filtered = activeFilter === 'all' ? galleryItems : galleryItems.filter(g => g.category === activeFilter)

  const openLightbox = (idx) => setLightbox(idx)
  const closeLightbox = () => setLightbox(null)
  const prev = () => setLightbox(i => (i - 1 + filtered.length) % filtered.length)
  const next = () => setLightbox(i => (i + 1) % filtered.length)

  return (
    <PageTransition>
      <Helmet>
        <title>Gallery | Dr Uday Kulkarni — Tabla Artist</title>
        <meta name="description" content="Photo gallery of Dr Uday Kulkarni's tabla performances, accompaniments, and teaching." />
      </Helmet>

      {/* ── HERO ── */}
      <section className="relative bg-navy-deeper pt-32 pb-16">
        <div className="absolute inset-0 tabla-rings opacity-30 pointer-events-none" />
        <div className="relative container-custom text-center">
          <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.2 }} className="font-sans text-xs tracking-[0.35em] uppercase text-saffron mb-3">
            Performances · Moments · Memories
          </motion.p>
          <motion.h1 initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4 }} className="font-serif text-pearl font-semibold" style={{ fontSize: 'clamp(2rem, 5vw, 3.8rem)' }}>
            Gallery
          </motion.h1>
          <motion.div initial={{ scaleX: 0 }} animate={{ scaleX: 1 }} transition={{ delay: 0.65 }} className="gold-line w-16 mt-4 mx-auto" />
        </div>
      </section>

      {/* ── GALLERY ── */}
      <section className="section-padding bg-navy tabla-rings">
        <div className="container-custom">
          {/* Filter tabs */}
          <FadeIn>
            <div className="flex flex-wrap gap-2 justify-center mb-12">
              {galleryCategories.map(cat => (
                <button
                  key={cat.key}
                  onClick={() => setActiveFilter(cat.key)}
                  className={`px-5 py-2 font-sans text-xs tracking-widest uppercase rounded-sm border transition-all duration-200 ${
                    activeFilter === cat.key
                      ? 'bg-gold text-navy-deeper border-gold'
                      : 'bg-transparent text-pearl/50 border-gold/20 hover:border-gold/50 hover:text-pearl/80'
                  }`}
                >
                  {cat.label}
                </button>
              ))}
            </div>
          </FadeIn>

          {/* Grid */}
          <motion.div layout className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            <AnimatePresence>
              {filtered.map((item, i) => (
                <motion.div
                  key={item.caption + item.category}
                  layout
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.4, delay: i * 0.05 }}
                >
                  <FadeIn delay={i * 0.05}>
                    <div
                      className="group relative overflow-hidden rounded-sm cursor-pointer"
                      onClick={() => openLightbox(i)}
                    >
                      <div className="aspect-[4/3] overflow-hidden">
                        <img
                          src={item.src}
                          alt={item.caption}
                          className="w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
                        />
                      </div>
                      <div className="absolute inset-0 bg-gradient-to-t from-navy-deeper/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-4">
                        <p className="font-serif text-pearl text-sm">{item.caption}</p>
                      </div>
                      <div className="absolute top-3 right-3 w-8 h-8 rounded-full bg-gold/20 border border-gold/30 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                        <svg className="w-4 h-4 text-gold" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0zM10 7v3m0 0v3m0-3h3m-3 0H7" />
                        </svg>
                      </div>
                    </div>
                  </FadeIn>
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>
        </div>
      </section>

      {/* ── LIGHTBOX ── */}
      <AnimatePresence>
        {lightbox !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-navy-deeper/95 flex items-center justify-center p-4"
            onClick={closeLightbox}
          >
            <button
              className="absolute top-4 right-4 w-10 h-10 rounded-full border border-gold/30 flex items-center justify-center text-pearl/60 hover:text-gold hover:border-gold transition-all duration-200 z-10"
              onClick={closeLightbox}
            >
              <X size={18} />
            </button>
            <button
              className="absolute left-4 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full border border-gold/30 flex items-center justify-center text-pearl/60 hover:text-gold hover:border-gold transition-all duration-200 z-10"
              onClick={(e) => { e.stopPropagation(); prev() }}
            >
              <ChevronLeft size={20} />
            </button>
            <button
              className="absolute right-4 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full border border-gold/30 flex items-center justify-center text-pearl/60 hover:text-gold hover:border-gold transition-all duration-200 z-10"
              onClick={(e) => { e.stopPropagation(); next() }}
            >
              <ChevronRight size={20} />
            </button>

            <motion.div
              key={lightbox}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              transition={{ duration: 0.3 }}
              className="max-w-3xl w-full"
              onClick={e => e.stopPropagation()}
            >
              <img
                src={filtered[lightbox].src}
                alt={filtered[lightbox].caption}
                className="w-full max-h-[70vh] object-contain"
              />
              <p className="font-serif text-pearl/80 text-center mt-4 text-sm">{filtered[lightbox].caption}</p>
              <p className="font-sans text-pearl/35 text-center text-xs mt-1 tracking-widest uppercase">
                {lightbox + 1} / {filtered.length}
              </p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </PageTransition>
  )
}
