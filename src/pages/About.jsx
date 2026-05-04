import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import { Helmet } from 'react-helmet-async'
import PageTransition from '../components/ui/PageTransition'
import SectionHeader from '../components/ui/SectionHeader'

function FadeIn({ children, delay = 0, className = '' }) {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.1 })
  return (
    <motion.div ref={ref} initial={{ opacity: 0, y: 26 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.7, ease: 'easeOut', delay }} className={className}>
      {children}
    </motion.div>
  )
}

const teachers = [
  { name: 'Pt. H. Somashekhar',       role: 'Primary Guru',                  desc: 'The revered Tabla maestro whose devotion to rhythm laid the spiritual foundation of Dr Kulkarni\'s artistry.' },
  { name: 'Dr. Rachayya Hiremath',    role: 'Guru',                          desc: 'A distinguished master whose structured pedagogy shaped Dr Kulkarni\'s technical precision and classical grounding.' },
  { name: 'Pt. Ravindra & Yavagal',  role: 'Gurus',                         desc: 'Advanced training under these seasoned maestros enriched his multi-Gharana versatility.' },
  { name: 'Pt. Anindo Chatterji',    role: 'Current Guide & Mentor',        desc: 'The legendary Tabla virtuoso under whom Dr Kulkarni continues to deepen his mastery. Pt. Chatterji is one of the most celebrated Tabla artists in the world.' },
]

const gharanas = [
  { name: 'Delhi Gharana',     desc: 'Known for its powerful, bass-heavy playing style emphasising the resonance of the bayan (left drum).' },
  { name: 'Ajrada Gharana',    desc: 'A distinctive blend of both tabla heads played in unison, known for its unique rhythmic compositions.' },
  { name: 'Farukabad Gharana', desc: 'Celebrated for its lyrical quality and the use of elaborate, flowing compositions called relas.' },
  { name: 'Punjab Gharana',    desc: 'Renowned for its robust, vigorous style with emphasis on strong, resonant strokes.' },
  { name: 'Banaras Gharana',   desc: 'Characterised by a slow, deep, contemplative style with emphasis on the tabla\'s bass tones.' },
]

export default function About() {
  return (
    <PageTransition>
      <Helmet>
        <title>About Dr Uday Kulkarni | Tabla Artist</title>
        <meta name="description" content="Biography, training lineage, and Gharana traditions of Dr Uday Kulkarni — 'A' Grade Tabla artist and disciple of Pt. Anindo Chatterji." />
      </Helmet>

      {/* ── HERO ── */}
      <section className="relative h-[55vh] min-h-[360px] flex items-end overflow-hidden">
        <img src="/images/SirStudentUdayKulkarni.jpg" alt="Dr Uday Kulkarni" className="absolute inset-0 w-full h-full object-cover object-top" />
        <div className="absolute inset-0 bg-gradient-to-b from-navy-deeper/40 via-navy-dark/60 to-navy-deeper" />
        <div className="relative z-10 container-custom pb-14">
          <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.3 }} className="font-sans text-xs tracking-[0.35em] uppercase text-saffron mb-3">
            Biography · Training · Tradition
          </motion.p>
          <motion.h1 initial={{ opacity: 0, y: 22 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.45 }} className="font-serif text-pearl font-semibold" style={{ fontSize: 'clamp(2rem, 5vw, 3.8rem)' }}>
            About Dr Uday Kulkarni
          </motion.h1>
          <motion.div initial={{ scaleX: 0 }} animate={{ scaleX: 1 }} transition={{ delay: 0.7 }} className="gold-line w-20 mt-4" />
        </div>
      </section>

      {/* ── BIOGRAPHY ── */}
      <section className="section-padding bg-navy tabla-rings">
        <div className="container-custom">
          <div className="grid lg:grid-cols-5 gap-12 items-start">
            <div className="lg:col-span-2 lg:sticky lg:top-28">
              <FadeIn>
                <div className="relative rounded-sm overflow-hidden shadow-navy">
                  <img src="/images/SirStudentUdayKulkarni.jpg" alt="Dr Uday Kulkarni" className="w-full object-cover object-top" style={{ maxHeight: '460px' }} />
                  <div className="absolute top-3 left-3 w-12 h-12 border-t-2 border-l-2 border-gold/50" />
                  <div className="absolute bottom-3 right-3 w-12 h-12 border-b-2 border-r-2 border-gold/50" />
                  <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-navy-deeper/90 to-transparent p-4">
                    <p className="font-serif text-pearl">Dr Uday Kulkarni</p>
                    <p className="font-sans text-gold/70 text-xs mt-0.5 tracking-wide">'A' Grade · AIR & Doordarshan</p>
                  </div>
                </div>

                {/* Credential badge */}
                <div className="mt-4 border border-gold/20 bg-navy-dark/60 rounded-sm p-4">
                  <p className="font-sans text-xs tracking-widest uppercase text-gold/60 mb-2">Current Position</p>
                  <p className="font-serif text-pearl text-base">Assistant Professor in Tabla</p>
                  <p className="font-sans text-pearl/50 text-sm mt-0.5">Goa College of Music</p>
                </div>
              </FadeIn>
            </div>

            <div className="lg:col-span-3 space-y-6">
              <FadeIn>
                <SectionHeader eyebrow="Biography" title="A Life in Rhythm" align="left" />
              </FadeIn>

              <FadeIn delay={0.1}>
                <p className="font-serif text-pearl/80 text-lg leading-relaxed">
                  Dr Uday Kulkarni stands among the most accomplished Tabla artists of his generation, bearing the prestigious 'A' Grade classification from All India Radio and Doordarshan — an honour bestowed upon only the finest classical performers in India.
                </p>
              </FadeIn>
              <FadeIn delay={0.15}>
                <p className="font-sans text-pearl/55 leading-relaxed">
                  His musical journey has been shaped by the rigorous Guru-Shishya Parampara — the traditional master-disciple relationship at the heart of Hindustani classical music. This sacred transmission of knowledge, passed directly from teacher to student over years of dedicated study, has formed the bedrock of his artistic identity.
                </p>
              </FadeIn>
              <FadeIn delay={0.2}>
                <p className="font-sans text-pearl/55 leading-relaxed">
                  Trained by an illustrious lineage of maestros, Dr Kulkarni's artistry reflects the depth of multiple Gharana traditions. He currently studies under the legendary Pt. Anindo Chatterji, one of the most celebrated Tabla virtuosos in the world, continuing to evolve as both a performer and a scholar of rhythm.
                </p>
              </FadeIn>
              <FadeIn delay={0.25}>
                <p className="font-sans text-pearl/55 leading-relaxed">
                  As Assistant Professor in Tabla at the Goa College of Music, Dr Kulkarni devotes himself not only to performance but to the education of the next generation of classical musicians — carrying forward the sacred duty of the Guru with the same devotion that his own teachers showed him.
                </p>
              </FadeIn>

              {/* Pull quote */}
              <FadeIn delay={0.3}>
                <blockquote className="relative pl-5 border-l-2 border-gold/40 mt-6">
                  <span className="absolute -top-3 -left-2 text-gold/15 font-serif text-6xl leading-none">"</span>
                  <p className="font-serif italic text-pearl/75 text-xl leading-relaxed">
                    The tabla is not merely an instrument — it is a conversation between the soul and the cosmos, expressed through the language of rhythm.
                  </p>
                  <cite className="block mt-3 font-sans text-xs tracking-widest uppercase text-saffron not-italic">
                    — Dr Uday Kulkarni
                  </cite>
                </blockquote>
              </FadeIn>
            </div>
          </div>
        </div>
      </section>

      {/* ── TRAINING LINEAGE ── */}
      <section className="section-padding bg-navy-dark">
        <div className="container-custom">
          <FadeIn>
            <SectionHeader eyebrow="Guru-Shishya Parampara" title="Training Lineage" subtitle="The sacred teachers who shaped Dr Kulkarni's artistry" />
          </FadeIn>
          <div className="mt-12 grid grid-cols-1 md:grid-cols-2 gap-5 max-w-4xl mx-auto">
            {teachers.map((t, i) => (
              <FadeIn key={t.name} delay={i * 0.1}>
                <div className="card-navy p-6 h-full">
                  <div className="flex items-start gap-4">
                    <div className="w-10 h-10 rounded-full bg-gold/10 border border-gold/25 flex items-center justify-center shrink-0 mt-1">
                      <span className="font-serif text-gold font-semibold text-sm">{i + 1}</span>
                    </div>
                    <div>
                      <p className="font-serif text-pearl text-lg font-semibold">{t.name}</p>
                      <p className="font-sans text-saffron text-xs tracking-widest uppercase mt-0.5 mb-2">{t.role}</p>
                      <p className="font-sans text-pearl/50 text-sm leading-relaxed">{t.desc}</p>
                    </div>
                  </div>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* ── GHARANA TRADITIONS ── */}
      <section className="section-padding bg-navy tabla-rings">
        <div className="container-custom">
          <FadeIn>
            <SectionHeader eyebrow="Traditions" title="Gharana Mastery" subtitle="Dr Kulkarni's rare versatility spans five distinct Gharana traditions of Hindustani Tabla" />
          </FadeIn>
          <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {gharanas.map((g, i) => (
              <FadeIn key={g.name} delay={i * 0.08}>
                <div className="card-navy p-6 h-full border-t-2 border-t-gold/30">
                  <p className="font-serif text-gold text-lg font-semibold mb-3">{g.name}</p>
                  <div className="gold-line w-12 mb-3" />
                  <p className="font-sans text-pearl/50 text-sm leading-relaxed">{g.desc}</p>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>
    </PageTransition>
  )
}
