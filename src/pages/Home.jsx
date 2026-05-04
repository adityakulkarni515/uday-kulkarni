import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import { Link } from 'react-router-dom'
import { ArrowRight, Play, Music, Award, Radio, BookOpen } from 'lucide-react'
import { Helmet } from 'react-helmet-async'
import PageTransition from '../components/ui/PageTransition'
import SectionHeader from '../components/ui/SectionHeader'

function FadeIn({ children, delay = 0, className = '', direction = 'up' }) {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.12 })
  return (
    <motion.div ref={ref}
      initial={{ opacity: 0, y: direction === 'up' ? 28 : direction === 'down' ? -28 : 0, x: direction === 'left' ? 28 : direction === 'right' ? -28 : 0 }}
      animate={inView ? { opacity: 1, y: 0, x: 0 } : {}}
      transition={{ duration: 0.7, ease: 'easeOut', delay }}
      className={className}
    >{children}</motion.div>
  )
}

const highlights = [
  { icon: Radio,    title: "'A' Grade Artist",   desc: 'All India Radio & Doordarshan' },
  { icon: Music,    title: 'Multi-Gharana',      desc: 'Delhi, Ajrada, Farukabad, Punjab, Banaras' },
  { icon: Award,    title: 'Disciple of',        desc: 'Pt. Anindo Chatterji, Tabla Maestro' },
  { icon: BookOpen, title: 'Guru-Shishya',       desc: 'Traditional Parampara training lineage' },
]

const featuredVideos = [
  { id: 'dQw4w9WgXcQ', title: 'Tabla Solo Live Performance', desc: 'Musical and aesthetic gat compositions' },
  { id: 'dQw4w9WgXcQ', title: 'Raag Shree Accompaniment', desc: 'With Dr Shashank Maktedar' },
  { id: 'dQw4w9WgXcQ', title: 'Rhythmic Voyage in 5.5 Matra', desc: 'Educational tabla content' },
]

export default function Home() {
  return (
    <PageTransition>
      <Helmet>
        <title>Dr Uday Kulkarni | Tabla Artist</title>
        <meta name="description" content="Dr Uday Kulkarni — acclaimed Tabla artist, 'A' Grade AIR & Doordarshan performer, disciple of Pt. Anindo Chatterji." />
      </Helmet>

      {/* ── HERO ── */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0">
          <img src="/images/SirStudentUdayKulkarni.jpg" alt="Dr Uday Kulkarni" className="w-full h-full object-cover object-top" loading="eager" />
          <div className="absolute inset-0 bg-gradient-to-b from-navy-deeper/70 via-navy-dark/65 to-navy-deeper/95" />
          {/* Decorative rings */}
          <div className="absolute inset-0 flex items-center justify-center opacity-10 pointer-events-none">
            {[500, 380, 260, 160].map(s => (
              <div key={s} className="absolute rounded-full border border-gold" style={{ width: s, height: s }} />
            ))}
          </div>
        </div>

        <div className="relative z-10 container-custom text-center py-32">
          <motion.p
            initial={{ opacity: 0, y: -15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="font-sans text-xs tracking-[0.4em] uppercase text-saffron mb-4"
          >
            Tabla Artist · Performer · Teacher
          </motion.p>

          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5, duration: 1 }}
            className="font-serif font-semibold text-pearl leading-tight mb-4"
            style={{ fontSize: 'clamp(2.8rem, 8vw, 6rem)' }}
          >
            Dr Uday<br />
            <span className="text-shimmer">Kulkarni</span>
          </motion.h1>

          <motion.div
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ delay: 1, duration: 0.8 }}
            className="gold-line w-32 mx-auto mb-6"
          />

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.2 }}
            className="font-serif italic text-pearl/65 text-lg md:text-2xl mb-4 tracking-wide"
          >
            'A' Grade Artist · All India Radio & Doordarshan
          </motion.p>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.4 }}
            className="font-sans text-pearl/45 text-sm mb-10 tracking-widest uppercase"
          >
            Disciple of Pt. Anindo Chatterji
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.5 }}
            className="flex flex-col sm:flex-row gap-4 justify-center"
          >
            <Link to="/about" className="btn-gold">Explore Journey</Link>
            <Link to="/videos" className="btn-outline inline-flex items-center gap-2">
              <Play size={14} /> Watch Performances
            </Link>
          </motion.div>
        </div>
      </section>

      {/* ── HIGHLIGHTS ── */}
      <section className="py-16 bg-navy-dark">
        <div className="container-custom">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            {highlights.map(({ icon: Icon, title, desc }, i) => (
              <FadeIn key={title} delay={i * 0.1}>
                <div className="card-navy p-5 text-center">
                  <div className="w-10 h-10 rounded-full bg-gold/10 border border-gold/20 flex items-center justify-center mx-auto mb-3">
                    <Icon size={16} className="text-gold" />
                  </div>
                  <p className="font-serif text-gold text-base font-semibold">{title}</p>
                  <p className="font-sans text-pearl/50 text-xs mt-1 leading-snug">{desc}</p>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* ── ABOUT SNIPPET ── */}
      <section className="section-padding bg-navy tabla-rings">
        <div className="container-custom">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
            <FadeIn direction="right">
              <div className="relative">
                <img
                  src="/images/SirStudentUdayKulkarni.jpg"
                  alt="Dr Uday Kulkarni"
                  className="w-full rounded-sm shadow-navy object-cover object-top"
                  style={{ maxHeight: '500px' }}
                />
                <div className="absolute top-4 left-4 w-12 h-12 border-t-2 border-l-2 border-gold/50" />
                <div className="absolute bottom-4 right-4 w-12 h-12 border-b-2 border-r-2 border-gold/50" />
                <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-navy-deeper/90 to-transparent p-5">
                  <p className="font-serif text-pearl text-base">Dr Uday Kulkarni</p>
                  <p className="font-sans text-gold/70 text-xs tracking-wide mt-0.5">Assistant Professor, Goa College of Music</p>
                </div>
              </div>
            </FadeIn>

            <div>
              <FadeIn>
                <SectionHeader eyebrow="About the Artist" title="A Voice in Rhythm" align="left" />
              </FadeIn>
              <FadeIn delay={0.15}>
                <p className="font-serif text-pearl/75 text-lg leading-relaxed mt-3">
                  Dr Uday Kulkarni is an acclaimed Tabla artist classified as an 'A' Grade performer by All India Radio and Doordarshan — one of the highest recognitions in Indian classical music.
                </p>
              </FadeIn>
              <FadeIn delay={0.2}>
                <p className="font-sans text-pearl/55 leading-relaxed mt-4 text-sm">
                  Trained in the sacred Guru-Shishya tradition under luminaries including Pt. H. Somashekhar, Dr. Rachayya Hiremath, Pt. Ravindra, and Yavagal, Dr Kulkarni now deepens his artistry under the direct guidance of the legendary Pt. Anindo Chatterji.
                </p>
              </FadeIn>
              <FadeIn delay={0.25}>
                <p className="font-sans text-pearl/55 leading-relaxed mt-4 text-sm">
                  His mastery spans multiple Gharana traditions — Delhi, Ajrada, Farukabad, Punjab and Banaras — bringing rare versatility to his performances and teaching.
                </p>
              </FadeIn>

              {/* Gharana badges */}
              <FadeIn delay={0.3} className="mt-6 flex flex-wrap gap-2">
                {['Delhi Gharana', 'Ajrada Gharana', 'Farukabad Gharana', 'Punjab', 'Banaras'].map(g => (
                  <span key={g} className="font-sans text-xs tracking-wide border border-gold/25 text-gold/70 px-3 py-1 rounded-sm bg-gold/5">
                    {g}
                  </span>
                ))}
              </FadeIn>

              <FadeIn delay={0.4} className="mt-8">
                <Link to="/about" className="btn-gold inline-flex items-center gap-2">
                  Full Biography <ArrowRight size={14} />
                </Link>
              </FadeIn>
            </div>
          </div>
        </div>
      </section>

      {/* ── FEATURED VIDEOS ── */}
      <section className="section-padding bg-navy-dark">
        <div className="container-custom">
          <FadeIn>
            <SectionHeader
              eyebrow="Performances"
              title="Watch Dr Uday Kulkarni"
              subtitle="Solo performances, classical accompaniments, and educational tabla content"
            />
          </FadeIn>
          <div className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-6">
            {featuredVideos.map((v, i) => (
              <FadeIn key={v.title} delay={i * 0.1}>
                <div className="card-navy overflow-hidden group">
                  <div className="relative bg-navy-deeper aspect-video flex items-center justify-center">
                    <div className="w-14 h-14 rounded-full bg-gold/15 border border-gold/30 flex items-center justify-center group-hover:bg-gold/25 transition-all duration-300">
                      <Play size={20} className="text-gold ml-1" />
                    </div>
                    <div className="absolute inset-0 tabla-rings opacity-40" />
                  </div>
                  <div className="p-4">
                    <p className="font-serif text-pearl text-base font-semibold">{v.title}</p>
                    <p className="font-sans text-pearl/45 text-xs mt-1">{v.desc}</p>
                  </div>
                </div>
              </FadeIn>
            ))}
          </div>
          <FadeIn delay={0.3} className="mt-8 text-center">
            <Link to="/videos" className="btn-outline inline-flex items-center gap-2">
              View All Videos <ArrowRight size={14} />
            </Link>
          </FadeIn>
        </div>
      </section>

      {/* ── LEARN TABLA CTA ── */}
      <section className="py-20 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-navy-dark via-slate to-navy-dark" />
        <div className="absolute inset-0 tabla-rings opacity-30 pointer-events-none" />
        <div className="absolute top-0 left-0 right-0 h-px gold-line" />
        <div className="absolute bottom-0 left-0 right-0 h-px gold-line" />
        <div className="relative container-custom text-center">
          <FadeIn>
            <p className="font-sans text-xs tracking-[0.35em] uppercase text-saffron mb-4">Online & In-Person</p>
            <h2 className="font-serif text-pearl font-semibold mb-4" style={{ fontSize: 'clamp(2rem, 4vw, 3rem)' }}>
              Learn Tabla with Dr Uday Kulkarni
            </h2>
            <div className="gold-line w-24 mx-auto mb-6" />
            <p className="font-serif italic text-pearl/55 max-w-xl mx-auto mb-8 text-lg">
              Study the ancient art of Tabla under the guidance of a seasoned performer and dedicated teacher. Beginners to advanced students welcome.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link to="/learn-tabla" className="btn-gold">Explore Lessons</Link>
              <Link to="/contact" className="btn-outline">Get in Touch</Link>
            </div>
          </FadeIn>
        </div>
      </section>
    </PageTransition>
  )
}
