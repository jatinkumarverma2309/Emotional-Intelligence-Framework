import { memo } from 'react'
import { motion } from 'framer-motion'

/**
 * Animated progress bar with percentage
 */
function ProgressBar({ progress, current, total }) {
  return (
    <div className="w-full max-w-xl mx-auto px-4">
      {/* Progress info */}
      <div className="flex justify-between items-center mb-2">
        <span className="text-text-secondary text-sm">
          Question {current} of {total}
        </span>
        <span className="text-text-muted text-sm">
          {Math.round(progress)}%
        </span>
      </div>
      
      {/* Progress bar container */}
      <div className="h-2 bg-bg-elevated rounded-full overflow-hidden relative">
        {/* Animated fill */}
        <motion.div
          className="h-full rounded-full relative"
          style={{
            background: 'linear-gradient(90deg, var(--color-primary), var(--color-tertiary), var(--color-accent))',
          }}
          initial={{ width: 0 }}
          animate={{ width: `${progress}%` }}
          transition={{ 
            duration: 0.5, 
            ease: [0.4, 0, 0.2, 1] 
          }}
        >
          {/* Shimmer effect */}
          <motion.div
            className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent"
            animate={{ x: ['-100%', '100%'] }}
            transition={{ 
              duration: 1.5, 
              repeat: Infinity, 
              ease: 'linear',
              repeatDelay: 1
            }}
          />
        </motion.div>
        
        {/* Glow effect at the end of progress */}
        <motion.div
          className="absolute top-1/2 -translate-y-1/2 w-4 h-4 rounded-full"
          style={{
            left: `calc(${progress}% - 8px)`,
            background: 'var(--color-primary)',
            filter: 'blur(4px)',
          }}
          animate={{ 
            opacity: [0.5, 1, 0.5],
            scale: [0.8, 1.2, 0.8]
          }}
          transition={{ 
            duration: 2, 
            repeat: Infinity, 
            ease: 'easeInOut' 
          }}
        />
      </div>
    </div>
  )
}

export default memo(ProgressBar)
