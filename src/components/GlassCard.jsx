import { motion } from 'framer-motion'

export default function GlassCard({ children, className = '', title, actions }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className={`bg-surface-800/80 backdrop-blur border border-surface-700 rounded-xl ${className}`}
    >
      {title && (
        <div className="flex items-center justify-between px-5 py-4 border-b border-surface-700">
          <h3 className="font-semibold text-white">{title}</h3>
          {actions}
        </div>
      )}
      <div className="p-5">{children}</div>
    </motion.div>
  )
}
