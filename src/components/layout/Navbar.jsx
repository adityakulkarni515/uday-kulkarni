import { useState, useEffect } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { Menu, X } from 'lucide-react'

const navLinks = [
  { path: '/',            label: 'Home' },
  { path: '/about',       label: 'About' },
  { path: '/videos',      label: 'Videos' },
  { path: '/gallery',     label: 'Gallery' },
  { path: '/learn-tabla', label: 'Learn Tabla' },
  { path: '/contact',     label: 'Contact' },
]

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)
  const location = useLocation()

  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 40)
    window.addEventListener('scroll', fn, { passive: true })
    return () => window.removeEventListener('scroll', fn)
  }, [])

  useEffect(() => setMobileOpen(false), [location])

  return (
    <>
      <motion.nav
        initial={{ y: -80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6 }}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          scrolled
            ? 'bg-navy-deeper/95 backdrop-blur-md shadow-lg border-b border-gold/15'
            : 'bg-gradient-to-b from-navy-deeper/80 to-transparent backdrop-blur-sm'
        }`}
      >
        <div className="container-custom">
          <div className="flex items-center justify-between h-16 md:h-20">
            {/* Logo */}
            <Link to="/" className="flex flex-col leading-tight group">
              <span className="font-serif text-gold text-lg md:text-xl font-semibold group-hover:text-gold-300 transition-colors duration-300">
                Dr Uday Kulkarni
              </span>
              <span className="font-sans text-pearl/50 text-xs tracking-[0.2em] uppercase group-hover:text-pearl/80 transition-colors duration-300">
                Tabla Artist
              </span>
            </Link>

            {/* Desktop Links */}
            <div className="hidden md:flex items-center gap-1">
              {navLinks.map(link => {
                const active = location.pathname === link.path
                return (
                  <Link
                    key={link.path}
                    to={link.path}
                    className={`relative px-4 py-2 font-sans text-sm tracking-widest uppercase font-medium transition-colors duration-300 ${
                      active ? 'text-gold' : 'text-pearl/65 hover:text-gold'
                    }`}
                  >
                    {link.label}
                    {active && (
                      <motion.span
                        layoutId="nav-underline"
                        className="absolute bottom-0 left-0 right-0 h-px bg-gold-gradient"
                      />
                    )}
                  </Link>
                )
              })}
            </div>

            {/* Mobile toggle */}
            <button
              onClick={() => setMobileOpen(!mobileOpen)}
              className="md:hidden text-pearl hover:text-gold transition-colors p-2"
            >
              <AnimatePresence mode="wait">
                {mobileOpen
                  ? <motion.span key="x" initial={{ rotate: -90, opacity: 0 }} animate={{ rotate: 0, opacity: 1 }} exit={{ rotate: 90, opacity: 0 }} transition={{ duration: 0.2 }}><X size={24} /></motion.span>
                  : <motion.span key="m" initial={{ rotate: 90, opacity: 0 }} animate={{ rotate: 0, opacity: 1 }} exit={{ rotate: -90, opacity: 0 }} transition={{ duration: 0.2 }}><Menu size={24} /></motion.span>
                }
              </AnimatePresence>
            </button>
          </div>
        </div>
      </motion.nav>

      {/* Mobile menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, x: '100%' }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: '100%' }}
            transition={{ type: 'tween', duration: 0.35 }}
            className="fixed inset-0 z-40 bg-navy-deeper md:hidden flex flex-col"
          >
            <div className="h-0.5 bg-gradient-to-r from-transparent via-gold to-transparent" />
            <div className="flex flex-col items-center justify-center flex-1 gap-2 pt-20">
              <p className="font-serif text-gold text-2xl font-semibold mb-2">Dr Uday Kulkarni</p>
              <p className="font-sans text-pearl/40 text-xs tracking-widest uppercase mb-6">Tabla Artist</p>
              <div className="gold-line w-32 mb-4" />
              {navLinks.map((link, i) => (
                <motion.div key={link.path} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.07 }}>
                  <Link
                    to={link.path}
                    className={`block px-8 py-3 font-serif text-2xl text-center transition-colors duration-300 ${location.pathname === link.path ? 'text-gold' : 'text-pearl/75 hover:text-gold'}`}
                  >
                    {link.label}
                  </Link>
                </motion.div>
              ))}
            </div>
            <div className="pb-8 text-center">
              <p className="text-pearl/25 font-sans text-xs tracking-widest uppercase">Rhythm · Devotion · Mastery</p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
