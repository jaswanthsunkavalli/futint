import { motion } from 'framer-motion'

export default function LoadingScreen() {
  return (
    <motion.div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/95"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.4 }}
    >
      <motion.div
        className="flex h-28 w-28 items-center justify-center rounded-full bg-slate-900/95 shadow-[0_0_80px_rgba(59,130,246,0.3)]"
        animate={{ scale: [1, 1.15, 1] }}
        transition={{ duration: 1.6, repeat: Infinity, ease: 'easeInOut' }}
      >
        <div className="grid h-16 w-16 place-items-center rounded-full bg-gradient-to-br from-cyan-400 via-blue-500 to-violet-500 text-xl font-bold text-slate-950">
          J
        </div>
      </motion.div>
    </motion.div>
  )
}
