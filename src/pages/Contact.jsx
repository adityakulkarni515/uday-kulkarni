import { useState } from 'react'
import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import { Helmet } from 'react-helmet-async'
import { Mail, Facebook, Youtube, Instagram, Twitter, Send, CheckCircle } from 'lucide-react'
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

const FORMSPREE_ENDPOINT = 'https://formspree.io/f/xykokjob'

const enquiryTypes = [
  'Booking / Performance',
  'Tabla Lessons',
  'Collaboration',
  'Media / Press',
  'General Enquiry',
]

const socials = [
  { icon: Facebook,  href: 'https://www.facebook.com/uday.m.kulkarni',  label: 'Facebook' },
  { icon: Instagram, href: 'https://www.instagram.com/udaykulkarni_uk?igsh=MTN6aTBtdDd6amowcg%3D%3D&utm_source=qr', label: 'Instagram' },
  { icon: Youtube,   href: 'https://youtube.com/c/UdayKulkarni',          label: 'YouTube' },
  { icon: Twitter,   href: 'https://twitter.com/udayrhythm',              label: 'Twitter' },
]

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', type: enquiryTypes[0], message: '' })
  const [status, setStatus] = useState('idle') // idle | sending | success | error

  const handleChange = e => setForm(f => ({ ...f, [e.target.name]: e.target.value }))

  const handleSubmit = async (e) => {
    e.preventDefault()
    setStatus('sending')
    try {
      const res = await fetch(FORMSPREE_ENDPOINT, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({
          name: form.name,
          email: form.email,
          enquiry_type: form.type,
          message: form.message,
        }),
      })
      if (res.ok) {
        setStatus('success')
        setForm({ name: '', email: '', type: enquiryTypes[0], message: '' })
      } else {
        setStatus('error')
      }
    } catch {
      setStatus('error')
    }
  }

  return (
    <PageTransition>
      <Helmet>
        <title>Contact | Dr Uday Kulkarni — Tabla Artist</title>
        <meta name="description" content="Contact Dr Uday Kulkarni for tabla lessons, performance bookings, collaborations and media enquiries." />
      </Helmet>

      {/* ── HERO ── */}
      <section className="relative bg-navy-deeper pt-32 pb-16">
        <div className="absolute inset-0 tabla-rings opacity-30 pointer-events-none" />
        <div className="relative container-custom text-center">
          <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.2 }} className="font-sans text-xs tracking-[0.35em] uppercase text-saffron mb-3">
            Bookings · Lessons · Collaborations
          </motion.p>
          <motion.h1 initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4 }} className="font-serif text-pearl font-semibold" style={{ fontSize: 'clamp(2rem, 5vw, 3.8rem)' }}>
            Get in Touch
          </motion.h1>
          <motion.div initial={{ scaleX: 0 }} animate={{ scaleX: 1 }} transition={{ delay: 0.65 }} className="gold-line w-16 mt-4 mx-auto" />
        </div>
      </section>

      {/* ── CONTACT BODY ── */}
      <section className="section-padding bg-navy tabla-rings">
        <div className="container-custom">
          <div className="grid lg:grid-cols-5 gap-12 max-w-5xl mx-auto">

            {/* ── LEFT PANEL ── */}
            <div className="lg:col-span-2 space-y-8">
              <FadeIn>
                <SectionHeader eyebrow="Contact" title="Let's Connect" align="left" />
                <p className="font-sans text-pearl/55 text-sm leading-relaxed mt-4">
                  Whether you are interested in booking a performance, enquiring about tabla lessons, proposing a collaboration, or simply reaching out — Dr Kulkarni welcomes your message.
                </p>
              </FadeIn>

              <FadeIn delay={0.1}>
                <div className="card-navy p-6 space-y-4">
                  <a
                    href="mailto:uday.m.kulkarni@gmail.com"
                    className="flex items-center gap-4 group"
                  >
                    <div className="w-10 h-10 rounded-full bg-gold/10 border border-gold/25 flex items-center justify-center shrink-0 group-hover:bg-gold/20 transition-all duration-300">
                      <Mail size={15} className="text-gold" />
                    </div>
                    <div>
                      <p className="font-sans text-xs tracking-widest uppercase text-gold/60 mb-0.5">Email</p>
                      <p className="font-serif text-pearl/80 text-sm group-hover:text-gold transition-colors duration-200">uday.m.kulkarni@gmail.com</p>
                    </div>
                  </a>

                  <div className="h-px bg-gold/10" />

                  <div>
                    <p className="font-sans text-xs tracking-widest uppercase text-gold/60 mb-3">Follow</p>
                    <div className="flex gap-3">
                      {socials.map(({ icon: Icon, href, label }) => (
                        <a
                          key={label}
                          href={href}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label={label}
                          className="w-9 h-9 rounded-full border border-gold/25 flex items-center justify-center text-pearl/40 hover:text-gold hover:border-gold transition-all duration-300"
                        >
                          <Icon size={14} />
                        </a>
                      ))}
                    </div>
                  </div>
                </div>
              </FadeIn>

              <FadeIn delay={0.15}>
                <div className="card-navy p-6">
                  <p className="font-sans text-xs tracking-widest uppercase text-gold/60 mb-3">Based in</p>
                  <p className="font-serif text-pearl text-base font-semibold">Goa, India</p>
                  <p className="font-sans text-pearl/50 text-sm mt-1">Assistant Professor, Goa College of Music</p>
                  <div className="h-px bg-gold/10 my-4" />
                  <p className="font-sans text-xs tracking-widest uppercase text-gold/60 mb-2">Available for</p>
                  {['Solo Performances', 'Classical Accompaniment', 'Tabla Workshops', 'Online & In-Person Lessons'].map(item => (
                    <div key={item} className="flex items-center gap-2 mt-1.5">
                      <span className="w-1 h-1 rounded-full bg-gold/50 shrink-0" />
                      <p className="font-sans text-pearl/55 text-xs">{item}</p>
                    </div>
                  ))}
                </div>
              </FadeIn>
            </div>

            {/* ── FORM ── */}
            <div className="lg:col-span-3">
              <FadeIn delay={0.1}>
                <form onSubmit={handleSubmit} className="card-navy p-8 space-y-5">
                  <h3 className="font-serif text-pearl text-xl font-semibold mb-2">Send a Message</h3>
                  <div className="gold-line w-12 mb-6" />

                  <div className="grid sm:grid-cols-2 gap-5">
                    <div>
                      <label className="block font-sans text-xs tracking-widest uppercase text-gold/60 mb-1.5">Your Name</label>
                      <input
                        type="text"
                        name="name"
                        required
                        value={form.name}
                        onChange={handleChange}
                        placeholder="Full name"
                        className="w-full bg-navy-deeper border border-gold/20 rounded-sm px-4 py-3 font-sans text-sm text-pearl placeholder-pearl/25 focus:outline-none focus:border-gold/50 transition-colors duration-200"
                      />
                    </div>
                    <div>
                      <label className="block font-sans text-xs tracking-widest uppercase text-gold/60 mb-1.5">Email Address</label>
                      <input
                        type="email"
                        name="email"
                        required
                        value={form.email}
                        onChange={handleChange}
                        placeholder="your@email.com"
                        className="w-full bg-navy-deeper border border-gold/20 rounded-sm px-4 py-3 font-sans text-sm text-pearl placeholder-pearl/25 focus:outline-none focus:border-gold/50 transition-colors duration-200"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block font-sans text-xs tracking-widest uppercase text-gold/60 mb-1.5">Enquiry Type</label>
                    <select
                      name="type"
                      value={form.type}
                      onChange={handleChange}
                      className="w-full bg-navy-deeper border border-gold/20 rounded-sm px-4 py-3 font-sans text-sm text-pearl focus:outline-none focus:border-gold/50 transition-colors duration-200 appearance-none cursor-pointer"
                    >
                      {enquiryTypes.map(t => <option key={t} value={t}>{t}</option>)}
                    </select>
                  </div>

                  <div>
                    <label className="block font-sans text-xs tracking-widest uppercase text-gold/60 mb-1.5">Message</label>
                    <textarea
                      name="message"
                      required
                      value={form.message}
                      onChange={handleChange}
                      rows={6}
                      placeholder="Share your enquiry, requirements, or message..."
                      className="w-full bg-navy-deeper border border-gold/20 rounded-sm px-4 py-3 font-sans text-sm text-pearl placeholder-pearl/25 focus:outline-none focus:border-gold/50 transition-colors duration-200 resize-none"
                    />
                  </div>

                  {status === 'success' && (
                    <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="flex items-center gap-3 bg-gold/10 border border-gold/30 rounded-sm px-4 py-3">
                      <CheckCircle size={16} className="text-gold shrink-0" />
                      <p className="font-sans text-sm text-gold">Message sent! Dr Kulkarni will be in touch shortly.</p>
                    </motion.div>
                  )}

                  {status === 'error' && (
                    <div className="bg-red-900/20 border border-red-500/30 rounded-sm px-4 py-3">
                      <p className="font-sans text-sm text-red-300">Something went wrong. Please email directly at uday.m.kulkarni@gmail.com</p>
                    </div>
                  )}

                  <button
                    type="submit"
                    disabled={status === 'sending'}
                    className="btn-gold inline-flex items-center gap-2 disabled:opacity-60 disabled:cursor-not-allowed w-full sm:w-auto justify-center"
                  >
                    {status === 'sending' ? (
                      <>
                        <motion.span animate={{ rotate: 360 }} transition={{ repeat: Infinity, duration: 1, ease: 'linear' }} className="w-4 h-4 border-2 border-navy-deeper/30 border-t-navy-deeper rounded-full block" />
                        Sending…
                      </>
                    ) : (
                      <>Send Message <Send size={13} /></>
                    )}
                  </button>
                </form>
              </FadeIn>
            </div>
          </div>
        </div>
      </section>
    </PageTransition>
  )
}
