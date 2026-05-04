import { Link } from 'react-router-dom'
import { Mail, Facebook, Youtube, Instagram, Twitter } from 'lucide-react'

const navLinks = [
  { path: '/',            label: 'Home' },
  { path: '/about',       label: 'About' },
  { path: '/videos',      label: 'Videos' },
  { path: '/gallery',     label: 'Gallery' },
  { path: '/learn-tabla', label: 'Learn Tabla' },
  { path: '/contact',     label: 'Contact' },
]

const socials = [
  { icon: Facebook,  href: 'https://www.facebook.com/uday.m.kulkarni',        label: 'Facebook' },
  { icon: Instagram, href: 'https://www.instagram.com/udaykulkarni_uk?igsh=MTN6aTBtdDd6amowcg%3D%3D&utm_source=qr', label: 'Instagram' },
  { icon: Youtube,   href: 'https://youtube.com/c/UdayKulkarni',              label: 'YouTube' },
  { icon: Twitter,   href: 'https://twitter.com/udayrhythm',                  label: 'Twitter' },
]

export default function Footer() {
  return (
    <footer className="bg-navy-deeper text-pearl">
      <div className="h-px bg-gradient-to-r from-transparent via-gold/40 to-transparent" />

      <div className="bg-navy/50 py-3 text-center">
        <p className="font-serif text-gold/70 italic text-sm tracking-wide">
          "ताल — The Eternal Pulse of Creation"
        </p>
      </div>

      <div className="container-custom py-14">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          {/* Brand */}
          <div>
            <p className="font-serif text-gold text-2xl font-semibold mb-1">Dr Uday Kulkarni</p>
            <p className="font-sans text-pearl/40 text-xs tracking-[0.2em] uppercase mb-4">Tabla Artist</p>
            <div className="gold-line w-16 mb-4" />
            <p className="font-sans text-pearl/50 text-sm leading-relaxed">
              'A' Grade Artist of All India Radio & Doordarshan. Disciple of Pt. Anindo Chatterji in the Delhi, Ajrada and Farukabad Gharana traditions.
            </p>
            <div className="flex gap-3 mt-5">
              {socials.map(({ icon: Icon, href, label }) => (
                <a key={label} href={href} target="_blank" rel="noopener noreferrer" aria-label={label}
                  className="w-9 h-9 rounded-full border border-gold/25 flex items-center justify-center text-pearl/40 hover:text-gold hover:border-gold transition-all duration-300"
                >
                  <Icon size={14} />
                </a>
              ))}
            </div>
          </div>

          {/* Navigation */}
          <div>
            <h3 className="font-serif text-gold text-lg mb-4">Navigation</h3>
            <div className="gold-line w-10 mb-4" />
            <ul className="space-y-3">
              {navLinks.map(link => (
                <li key={link.path}>
                  <Link to={link.path} className="font-sans text-sm text-pearl/50 hover:text-gold transition-colors duration-300 flex items-center gap-2 group">
                    <span className="w-3 h-px bg-gold/0 group-hover:bg-gold/60 transition-all duration-300" />
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="font-serif text-gold text-lg mb-4">Get in Touch</h3>
            <div className="gold-line w-10 mb-4" />
            <a href="mailto:uday.m.kulkarni@gmail.com" className="flex items-center gap-3 text-pearl/50 hover:text-gold transition-colors duration-300 text-sm group">
              <Mail size={14} className="text-gold/60 shrink-0" />
              uday.m.kulkarni@gmail.com
            </a>
            <div className="mt-5 border border-gold/15 rounded-sm p-4 bg-navy/40">
              <p className="font-sans text-xs tracking-widest uppercase text-gold/60 mb-2">Learn Tabla</p>
              <p className="font-serif text-pearl/70 text-sm">Online & in-person tabla lessons available for all levels.</p>
              <Link to="/learn-tabla" className="inline-block mt-3 font-sans text-xs tracking-widest uppercase text-gold hover:text-gold-300 transition-colors duration-200">
                Enquire Now →
              </Link>
            </div>
          </div>
        </div>

        <div className="mt-12 pt-5 border-t border-pearl/5 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="font-sans text-xs text-pearl/25">© 2022–2026 Dr Uday Kulkarni. All rights reserved.</p>
          <p className="font-serif text-xs text-gold/30 italic">Disciple of Pt. Anindo Chatterji</p>
        </div>
      </div>
    </footer>
  )
}
