import { useState } from 'react'
import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import { Helmet } from 'react-helmet-async'
import { ExternalLink } from 'lucide-react'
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

const videoCategories = [
  {
    title: 'Tabla Solo Performances',
    desc: 'Solo recitals showcasing Dr Kulkarni\'s mastery of gat compositions, rhythmic precision and artistic expression.',
    videos: [
      { title: 'Tabla Solo — Musical Gat Composition', desc: 'A live performance exploring aesthetic gat compositions in classical style.' },
      { title: '5 in 4 Rhythmic Piece', desc: 'A mesmerising exploration of 5 beats within a 4-beat cycle.' },
    ],
  },
  {
    title: 'Classical Accompaniment',
    desc: 'Performances accompanying eminent vocalists and instrumentalists in the Hindustani classical tradition.',
    videos: [
      { title: 'Raag Shree with Dr Shashank Maktedar', desc: 'A deeply evocative rendition of Raag Shree with acclaimed vocalist Dr Shashank Maktedar.' },
      { title: 'Raag Bhoop with Dr Shashank Maktedar', desc: 'The serene and majestic Raag Bhoop, performed in a memorable collaboration.' },
      { title: 'Raag Yaman — Sitar Recital by Yogiraj Naik', desc: 'Tabla accompaniment for a fine sitar recital in the beloved Raag Yaman.' },
      { title: 'Pt. Ulhas Kashalkar — Raag Basanti Kedar & Kafi Kanada', desc: 'Accompanying one of the greatest Hindustani classical vocalists in a landmark performance.' },
    ],
  },
  {
    title: 'Conversations & Masterclasses',
    desc: 'Insights into rhythm, tradition, and the art of tabla from Dr Kulkarni and maestros.',
    videos: [
      { title: 'Conversation with Pt. Anindo Chatterjee', desc: 'A rare and illuminating conversation with the tabla legend and Dr Kulkarni\'s guru.' },
    ],
  },
  {
    title: 'Learn Tabla — Educational',
    desc: 'Educational content for tabla students — compositions, techniques and rhythmic exercises.',
    videos: [
      { title: "Dhirdhir Composition — Teaching & Learning", desc: "Learn the iconic 'Dhirdhir' bol composition with Dr Kulkarni's step-by-step guidance." },
      { title: 'Rhythmic Voyage in 5.5 Matra', desc: 'An educational exploration of the challenging 5.5 matra rhythmic cycle.' },
      { title: 'Chalan — 2 Finger Technique', desc: 'A focused tutorial on the 2-finger chalan technique essential for tabla fluency.' },
      { title: 'Learn Tabla Online — Series', desc: 'A comprehensive online series for students learning tabla at all levels.' },
    ],
  },
]

export default function Videos() {
  const [activeTab, setActiveTab] = useState(0)

  return (
    <PageTransition>
      <Helmet>
        <title>Videos | Dr Uday Kulkarni — Tabla Artist</title>
        <meta name="description" content="Watch Dr Uday Kulkarni's tabla performances, classical accompaniments, and educational content." />
      </Helmet>

      {/* ── HERO ── */}
      <section className="relative bg-navy-deeper pt-32 pb-16">
        <div className="absolute inset-0 tabla-rings opacity-30 pointer-events-none" />
        <div className="relative container-custom text-center">
          <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.2 }} className="font-sans text-xs tracking-[0.35em] uppercase text-saffron mb-3">
            Performances · Accompaniments · Education
          </motion.p>
          <motion.h1 initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4 }} className="font-serif text-pearl font-semibold" style={{ fontSize: 'clamp(2rem, 5vw, 3.8rem)' }}>
            Videos
          </motion.h1>
          <motion.div initial={{ scaleX: 0 }} animate={{ scaleX: 1 }} transition={{ delay: 0.65 }} className="gold-line w-16 mt-4 mx-auto" />
        </div>
      </section>

      {/* ── YOUTUBE CTA ── */}
      <section className="py-8 bg-navy-dark border-b border-gold/10">
        <div className="container-custom flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="font-serif text-pearl/70 italic">Watch all performances on the official YouTube channel</p>
          <a
            href="https://youtube.com/c/UdayKulkarni"
            target="_blank"
            rel="noopener noreferrer"
            className="btn-gold inline-flex items-center gap-2 text-xs"
          >
            Visit YouTube Channel <ExternalLink size={12} />
          </a>
        </div>
      </section>

      {/* ── VIDEO CATEGORIES ── */}
      <section className="section-padding bg-navy tabla-rings">
        <div className="container-custom">
          {/* Tab selector */}
          <FadeIn>
            <div className="flex flex-wrap gap-2 justify-center mb-12">
              {videoCategories.map((cat, i) => (
                <button
                  key={cat.title}
                  onClick={() => setActiveTab(i)}
                  className={`px-4 py-2 font-sans text-xs tracking-widest uppercase rounded-sm border transition-all duration-200 ${
                    activeTab === i
                      ? 'bg-gold text-navy-deeper border-gold'
                      : 'bg-transparent text-pearl/50 border-gold/20 hover:border-gold/50 hover:text-pearl/80'
                  }`}
                >
                  {cat.title}
                </button>
              ))}
            </div>
          </FadeIn>

          {videoCategories.map((cat, ci) => (
            activeTab === ci && (
              <div key={cat.title}>
                <FadeIn>
                  <SectionHeader eyebrow="Category" title={cat.title} subtitle={cat.desc} />
                </FadeIn>
                <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-2 gap-6 max-w-4xl mx-auto">
                  {cat.videos.map((v, vi) => (
                    <FadeIn key={v.title} delay={vi * 0.1}>
                      <div className="card-navy overflow-hidden group">
                        {/* Placeholder video thumbnail */}
                        <div className="relative bg-navy-deeper aspect-video flex items-center justify-center overflow-hidden">
                          <div className="absolute inset-0 tabla-rings opacity-50" />
                          <div className="relative z-10 text-center px-4">
                            <div className="w-14 h-14 rounded-full bg-gold/15 border-2 border-gold/30 flex items-center justify-center mx-auto mb-3 group-hover:bg-gold/25 transition-all duration-300">
                              <svg className="w-5 h-5 text-gold ml-1" fill="currentColor" viewBox="0 0 20 20">
                                <path d="M6.3 2.841A1.5 1.5 0 004 4.11V15.89a1.5 1.5 0 002.3 1.269l9.344-5.89a1.5 1.5 0 000-2.538L6.3 2.84z" />
                              </svg>
                            </div>
                          </div>
                          <div className="absolute inset-0 bg-gradient-to-t from-navy-deeper/60 to-transparent" />
                        </div>
                        <div className="p-5">
                          <p className="font-serif text-pearl text-base font-semibold leading-snug">{v.title}</p>
                          <p className="font-sans text-pearl/45 text-xs mt-2 leading-relaxed">{v.desc}</p>
                          <a
                            href="https://youtube.com/c/UdayKulkarni"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1.5 font-sans text-xs tracking-widest uppercase text-gold/60 hover:text-gold transition-colors duration-200 mt-3"
                          >
                            Watch on YouTube <ExternalLink size={11} />
                          </a>
                        </div>
                      </div>
                    </FadeIn>
                  ))}
                </div>
              </div>
            )
          ))}
        </div>
      </section>
    </PageTransition>
  )
}
