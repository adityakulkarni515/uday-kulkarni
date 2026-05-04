import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import { Helmet } from 'react-helmet-async'
import { Link } from 'react-router-dom'
import { CheckCircle, Monitor, MapPin, Clock, Users, ArrowRight } from 'lucide-react'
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

const offerings = [
  {
    icon: Monitor,
    title: 'Online Lessons',
    desc: 'Live one-on-one sessions via Zoom or Google Meet, tailored to your schedule. Suitable for students worldwide.',
    features: ['Flexible scheduling', 'Recorded sessions available', 'Students worldwide', 'All skill levels'],
  },
  {
    icon: MapPin,
    title: 'In-Person Lessons',
    desc: 'Personal tutelage at the Goa College of Music or by prior arrangement in Goa. Experience the traditional Guru-Shishya environment.',
    features: ['Goa College of Music', 'Traditional setting', 'Hands-on guidance', 'Local students'],
  },
]

const levels = [
  {
    title: 'Beginner',
    desc: 'Introduction to the tabla — basic bols, hand placement, posture, and the fundamental rhythmic cycles (talas). No prior experience required.',
    duration: '6–12 months',
    topics: ['Basic bols (syllables)', 'Proper hand technique', 'Teen Taal & Dadra', 'Simple compositions'],
  },
  {
    title: 'Intermediate',
    desc: 'Deepening of technique with relas, kaidas, and complex compositions. Introduction to accompanying vocalists and instrumentalists.',
    duration: '1–3 years',
    topics: ['Kaidas & Relas', 'Multiple tala cycles', 'Accompaniment basics', 'Layakari concepts'],
  },
  {
    title: 'Advanced',
    desc: 'Concert-level preparation with solo repertoire, advanced compositions from multiple Gharana traditions, and stage performance guidance.',
    duration: '3+ years',
    topics: ['Gat compositions', 'Multi-Gharana styles', 'Solo performance', 'Improvisation'],
  },
]

const curriculum = [
  { title: 'Bol Recitation', desc: 'Oral tradition of tabla syllables — the foundation of all tabla learning.' },
  { title: 'Tala & Laya', desc: 'Understanding time cycles and rhythmic speed relationships.' },
  { title: 'Compositions', desc: 'Kaidas, relas, tukdas, chakradars, and solo gat pieces.' },
  { title: 'Gharana Styles', desc: 'Exposure to Delhi, Ajrada, Farukabad, Punjab, and Banaras traditions.' },
  { title: 'Accompaniment', desc: 'Techniques for supporting vocalists, sitar, sarod and other classical performers.' },
  { title: 'Theory', desc: 'History of the tabla, Gharana traditions, and the principles of Hindustani rhythm.' },
]

export default function LearnTabla() {
  return (
    <PageTransition>
      <Helmet>
        <title>Learn Tabla | Dr Uday Kulkarni — Tabla Artist</title>
        <meta name="description" content="Study tabla online or in person with Dr Uday Kulkarni — 'A' Grade AIR artist and disciple of Pt. Anindo Chatterji. All levels welcome." />
      </Helmet>

      {/* ── HERO ── */}
      <section className="relative h-[60vh] min-h-[400px] flex items-end overflow-hidden">
        <img src="/images/SirStudentUdayKulkarni.jpg" alt="Dr Uday Kulkarni teaching" className="absolute inset-0 w-full h-full object-cover object-top" />
        <div className="absolute inset-0 bg-gradient-to-b from-navy-deeper/50 via-navy-dark/60 to-navy-deeper" />
        <div className="absolute inset-0 tabla-rings opacity-20 pointer-events-none" />
        <div className="relative z-10 container-custom pb-16">
          <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.3 }} className="font-sans text-xs tracking-[0.35em] uppercase text-saffron mb-3">
            Online & In-Person · All Levels
          </motion.p>
          <motion.h1 initial={{ opacity: 0, y: 22 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.45 }} className="font-serif text-pearl font-semibold" style={{ fontSize: 'clamp(2rem, 5vw, 3.8rem)' }}>
            Learn Tabla
          </motion.h1>
          <motion.div initial={{ scaleX: 0 }} animate={{ scaleX: 1 }} transition={{ delay: 0.7 }} className="gold-line w-20 mt-4" />
        </div>
      </section>

      {/* ── INTRO ── */}
      <section className="section-padding bg-navy tabla-rings">
        <div className="container-custom max-w-3xl mx-auto text-center">
          <FadeIn>
            <SectionHeader
              eyebrow="Guru-Shishya Parampara"
              title="Study Under a Master"
              subtitle="Dr Uday Kulkarni brings the sacred tradition of tabla teaching — shaped by decades of rigorous training under Pt. Anindo Chatterji and other legendary maestros — to students everywhere."
            />
          </FadeIn>
          <FadeIn delay={0.15}>
            <p className="font-serif text-pearl/65 text-lg italic leading-relaxed mt-6">
              "The tabla is a language that takes years to speak fluently, but the first word spoken correctly is a revelation."
            </p>
            <p className="font-sans text-xs tracking-widest uppercase text-saffron mt-3">— Dr Uday Kulkarni</p>
          </FadeIn>
        </div>
      </section>

      {/* ── OFFERINGS ── */}
      <section className="section-padding bg-navy-dark">
        <div className="container-custom">
          <FadeIn>
            <SectionHeader eyebrow="How to Learn" title="Lesson Formats" subtitle="Choose the format that suits your lifestyle and location" />
          </FadeIn>
          <div className="mt-12 grid grid-cols-1 md:grid-cols-2 gap-6 max-w-3xl mx-auto">
            {offerings.map((o, i) => (
              <FadeIn key={o.title} delay={i * 0.15}>
                <div className="card-navy p-8 h-full">
                  <div className="w-12 h-12 rounded-full bg-gold/10 border border-gold/25 flex items-center justify-center mb-5">
                    <o.icon size={20} className="text-gold" />
                  </div>
                  <h3 className="font-serif text-pearl text-xl font-semibold mb-3">{o.title}</h3>
                  <p className="font-sans text-pearl/55 text-sm leading-relaxed mb-5">{o.desc}</p>
                  <ul className="space-y-2">
                    {o.features.map(f => (
                      <li key={f} className="flex items-center gap-2 font-sans text-xs text-pearl/60">
                        <CheckCircle size={12} className="text-gold/60 shrink-0" />
                        {f}
                      </li>
                    ))}
                  </ul>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* ── LEVELS ── */}
      <section className="section-padding bg-navy tabla-rings">
        <div className="container-custom">
          <FadeIn>
            <SectionHeader eyebrow="Curriculum" title="Levels of Study" subtitle="A structured path from first strokes to concert-ready mastery" />
          </FadeIn>
          <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-6">
            {levels.map((level, i) => (
              <FadeIn key={level.title} delay={i * 0.1}>
                <div className="card-navy p-6 h-full border-t-2 border-t-gold/30">
                  <div className="flex items-center gap-3 mb-4">
                    <div className="w-8 h-8 rounded-full bg-gold/10 border border-gold/25 flex items-center justify-center shrink-0">
                      <span className="font-serif text-gold font-semibold text-sm">{i + 1}</span>
                    </div>
                    <h3 className="font-serif text-gold text-lg font-semibold">{level.title}</h3>
                  </div>
                  <div className="gold-line w-10 mb-4" />
                  <p className="font-sans text-pearl/55 text-sm leading-relaxed mb-4">{level.desc}</p>
                  <div className="flex items-center gap-2 mb-4">
                    <Clock size={12} className="text-gold/50" />
                    <span className="font-sans text-xs text-gold/60 tracking-wide">{level.duration}</span>
                  </div>
                  <ul className="space-y-1.5">
                    {level.topics.map(t => (
                      <li key={t} className="flex items-center gap-2 font-sans text-xs text-pearl/50">
                        <span className="w-1 h-1 rounded-full bg-gold/40 shrink-0" />
                        {t}
                      </li>
                    ))}
                  </ul>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* ── CURRICULUM ── */}
      <section className="section-padding bg-navy-dark">
        <div className="container-custom">
          <FadeIn>
            <SectionHeader eyebrow="What You'll Learn" title="Course Content" subtitle="A comprehensive tabla education rooted in authentic classical tradition" />
          </FadeIn>
          <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 max-w-5xl mx-auto">
            {curriculum.map((c, i) => (
              <FadeIn key={c.title} delay={i * 0.08}>
                <div className="card-navy p-5 h-full flex gap-4">
                  <div className="w-8 h-8 rounded-full bg-gold/10 border border-gold/20 flex items-center justify-center shrink-0 mt-0.5">
                    <span className="font-serif text-gold text-xs font-semibold">{String(i + 1).padStart(2, '0')}</span>
                  </div>
                  <div>
                    <p className="font-serif text-pearl text-base font-semibold mb-1">{c.title}</p>
                    <p className="font-sans text-pearl/50 text-xs leading-relaxed">{c.desc}</p>
                  </div>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* ── WHY LEARN WITH DR KULKARNI ── */}
      <section className="section-padding bg-navy tabla-rings">
        <div className="container-custom">
          <div className="grid lg:grid-cols-2 gap-12 items-center max-w-5xl mx-auto">
            <FadeIn>
              <div className="relative rounded-sm overflow-hidden shadow-navy">
                <img src="/images/SirStudentUdayKulkarni.jpg" alt="Dr Uday Kulkarni" className="w-full object-cover object-top" style={{ maxHeight: '420px' }} />
                <div className="absolute top-3 left-3 w-10 h-10 border-t-2 border-l-2 border-gold/50" />
                <div className="absolute bottom-3 right-3 w-10 h-10 border-b-2 border-r-2 border-gold/50" />
              </div>
            </FadeIn>
            <div>
              <FadeIn>
                <SectionHeader eyebrow="Why Learn with Dr Kulkarni" title="A Living Lineage" align="left" />
              </FadeIn>
              <FadeIn delay={0.1}>
                <p className="font-sans text-pearl/60 text-sm leading-relaxed mt-4">
                  Dr Kulkarni carries the authentic transmission of the Guru-Shishya Parampara — a lineage stretching from Pt. H. Somashekhar through Pt. Anindo Chatterji, one of the most celebrated tabla artists of our time.
                </p>
              </FadeIn>
              <FadeIn delay={0.15}>
                <p className="font-sans text-pearl/60 text-sm leading-relaxed mt-4">
                  His teaching is not merely technical instruction but a holistic initiation into the art — encompassing the spiritual, aesthetic, and musical dimensions that define classical tabla mastery.
                </p>
              </FadeIn>
              <FadeIn delay={0.2}>
                <div className="mt-6 space-y-3">
                  {[
                    "'A' Grade AIR & Doordarshan certified artist",
                    "Disciple of Pt. Anindo Chatterji",
                    "Multi-Gharana mastery across 5 traditions",
                    "Assistant Professor, Goa College of Music",
                    "Decades of concert performance experience",
                  ].map((point, i) => (
                    <div key={i} className="flex items-start gap-3">
                      <CheckCircle size={14} className="text-gold/70 shrink-0 mt-0.5" />
                      <p className="font-sans text-pearl/65 text-sm">{point}</p>
                    </div>
                  ))}
                </div>
              </FadeIn>
              <FadeIn delay={0.3} className="mt-8">
                <Link to="/contact" className="btn-gold inline-flex items-center gap-2">
                  Enquire About Lessons <ArrowRight size={14} />
                </Link>
              </FadeIn>
            </div>
          </div>
        </div>
      </section>

      {/* ── CTA ── */}
      <section className="py-20 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-navy-dark via-slate to-navy-dark" />
        <div className="absolute inset-0 tabla-rings opacity-30 pointer-events-none" />
        <div className="absolute top-0 left-0 right-0 h-px gold-line" />
        <div className="absolute bottom-0 left-0 right-0 h-px gold-line" />
        <div className="relative container-custom text-center">
          <FadeIn>
            <p className="font-sans text-xs tracking-[0.35em] uppercase text-saffron mb-4">Begin Your Journey</p>
            <h2 className="font-serif text-pearl font-semibold mb-4" style={{ fontSize: 'clamp(1.8rem, 4vw, 2.8rem)' }}>
              Ready to Learn the Tabla?
            </h2>
            <div className="gold-line w-24 mx-auto mb-6" />
            <p className="font-serif italic text-pearl/55 max-w-xl mx-auto mb-8 text-lg">
              Whether you are a complete beginner or an advancing student, Dr Kulkarni welcomes you into the sacred tradition of tabla learning.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link to="/contact" className="btn-gold">Contact Dr Kulkarni</Link>
              <Link to="/videos" className="btn-outline inline-flex items-center gap-2">
                Watch Performances <ArrowRight size={14} />
              </Link>
            </div>
          </FadeIn>
        </div>
      </section>
    </PageTransition>
  )
}
