import { motion } from 'framer-motion'

export default function LoadingScreen() {
  return (
    <motion.div
      key="loader"
      initial={{ opacity: 1 }}
      exit={{ opacity: 0, transition: { duration: 0.8 } }}
      className="fixed inset-0 z-[100] bg-navy-deeper flex flex-col items-center justify-center"
    >
      {/* Tabla rings animation */}
      <div className="relative w-36 h-36 mb-8">
        {[0,1,2,3].map(i => (
          <motion.div
            key={i}
            className="absolute rounded-full border border-gold/30"
            style={{ inset: `${i * 14}px` }}
            animate={{ scale: [1, 1.08, 1], opacity: [0.4, 1, 0.4] }}
            transition={{ repeat: Infinity, duration: 2.5, ease: 'easeInOut', delay: i * 0.15 }}
          />
        ))}
        <div className="absolute inset-0 flex items-center justify-center">
          <motion.div
            className="w-10 h-10 rounded-full bg-gold/20 flex items-center justify-center"
            animate={{ opacity: [0.5, 1, 0.5] }}
            transition={{ repeat: Infinity, duration: 2 }}
          >
            <div className="w-4 h-4 rounded-full bg-gold" />
          </motion.div>
        </div>
      </div>

      <motion.p
        className="font-serif text-gold text-3xl font-semibold tracking-wide"
        animate={{ opacity: [0.6, 1, 0.6] }}
        transition={{ repeat: Infinity, duration: 2 }}
      >
        Dr Uday Kulkarni
      </motion.p>
      <motion.p
        className="font-sans text-pearl/40 text-xs tracking-[0.35em] uppercase mt-2"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.5 }}
      >
        Tabla Artist
      </motion.p>

      <div className="mt-10 w-48 h-px bg-gold/10 rounded-full overflow-hidden">
        <motion.div
          className="h-full bg-gold rounded-full"
          initial={{ width: '0%' }}
          animate={{ width: '100%' }}
          transition={{ duration: 1.8, ease: 'easeInOut' }}
        />
      </div>
    </motion.div>
  )
}
