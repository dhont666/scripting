import { motion } from 'framer-motion'

export default function StatCard({ icon: Icon, label, value, trend, color = 'brand' }) {
  const colors = {
    brand: 'from-brand-500/20 to-brand-600/10 border-brand-500/20',
    success: 'from-emerald-500/20 to-emerald-600/10 border-emerald-500/20',
    warning: 'from-amber-500/20 to-amber-600/10 border-amber-500/20',
    purple: 'from-purple-500/20 to-purple-600/10 border-purple-500/20',
  }
  const iconColors = {
    brand: 'text-brand-400',
    success: 'text-emerald-400',
    warning: 'text-amber-400',
    purple: 'text-purple-400',
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className={`bg-gradient-to-br ${colors[color]} border rounded-xl p-5`}
    >
      <div className="flex items-center justify-between mb-3">
        <Icon size={20} className={iconColors[color]} />
        {trend && (
          <span className={`text-xs font-medium ${trend > 0 ? 'text-emerald-400' : 'text-red-400'}`}>
            {trend > 0 ? '+' : ''}{trend}%
          </span>
        )}
      </div>
      <p className="text-2xl font-bold text-white">{value}</p>
      <p className="text-sm text-surface-200/60 mt-1">{label}</p>
    </motion.div>
  )
}
