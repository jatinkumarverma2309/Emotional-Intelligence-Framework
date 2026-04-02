import { memo, useCallback } from 'react'
import { motion } from 'framer-motion'
import { Heart, Brain, Sparkles, Users, Target } from 'lucide-react'
import { useSound } from '@context/SoundContext'

/**
 * Intro/Landing section with animated entry
 */
function IntroSection({ onStart }) {
  const { playSound } = useSound()
  
  const handleStart = useCallback(() => {
    playSound('success')
    onStart()
  }, [onStart, playSound])
  
  return (
    <motion.div 
      className="min-h-screen flex flex-col items-center justify-center px-6 py-12 relative z-10"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0, scale: 0.95 }}
      transition={{ duration: 0.5 }}
    >
      {/* Floating icons */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <motion.div
          className="absolute top-[15%] left-[10%] text-primary/30"
          animate={{ y: [0, -20, 0], rotate: [0, 10, 0] }}
          transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
        >
          <Heart size={48} />
        </motion.div>
        <motion.div
          className="absolute top-[25%] right-[15%] text-accent/30"
          animate={{ y: [0, -15, 0], rotate: [0, -10, 0] }}
          transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut', delay: 1 }}
        >
          <Brain size={56} />
        </motion.div>
        <motion.div
          className="absolute bottom-[20%] left-[20%] text-secondary/30"
          animate={{ y: [0, -25, 0], rotate: [0, 15, 0] }}
          transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut', delay: 2 }}
        >
          <Sparkles size={40} />
        </motion.div>
        <motion.div
          className="absolute top-[60%] right-[8%] text-tertiary/30"
          animate={{ y: [0, -18, 0], rotate: [0, -8, 0] }}
          transition={{ duration: 5.5, repeat: Infinity, ease: 'easeInOut', delay: 0.5 }}
        >
          <Users size={44} />
        </motion.div>
        <motion.div
          className="absolute bottom-[35%] left-[8%] text-accent/25"
          animate={{ y: [0, -22, 0], rotate: [0, 12, 0] }}
          transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut', delay: 1.5 }}
        >
          <Target size={36} />
        </motion.div>
      </div>

      {/* Main content */}
      <motion.div
        className="text-center max-w-2xl"
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.2 }}
      >
        {/* Logo/Icon */}
        <motion.div
          className="w-24 h-24 mx-auto mb-8 rounded-full glass-strong flex items-center justify-center relative"
          animate={{ 
            boxShadow: [
              '0 0 30px rgba(255, 107, 157, 0.3)',
              '0 0 50px rgba(255, 107, 157, 0.5)',
              '0 0 30px rgba(255, 107, 157, 0.3)',
            ]
          }}
          transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
        >
          {/* Pulsing ring */}
          <motion.div
            className="absolute inset-0 rounded-full border-2 border-primary/30"
            animate={{ scale: [1, 1.2, 1], opacity: [0.5, 0, 0.5] }}
            transition={{ duration: 2, repeat: Infinity }}
          />
          <Heart className="w-12 h-12 text-primary" fill="currentColor" />
        </motion.div>

        {/* Title */}
        <motion.h1
          className="text-5xl md:text-6xl lg:text-7xl font-bold mb-6 text-gradient"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
        >
          EI Assessment
        </motion.h1>

        {/* Subtitle */}
        <motion.p
          className="text-xl md:text-2xl text-text-secondary mb-4"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
        >
          Discover Your Emotional Intelligence
        </motion.p>

        {/* Description */}
        <motion.p
          className="text-text-muted mb-10 max-w-md mx-auto"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.5 }}
        >
          Answer 35 thoughtful questions to understand your emotional awareness, 
          empathy, leadership, and teamwork skills. It takes about 7 minutes.
        </motion.p>

        {/* Features */}
        <motion.div
          className="flex flex-wrap justify-center gap-4 mb-12"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.6 }}
        >
          {[
            { icon: '35', label: 'Questions' },
            { icon: '10', label: 'Categories' },
            { icon: '~7', label: 'Minutes' },
          ].map((feature, i) => (
            <motion.div 
              key={i}
              className="glass px-5 py-3 rounded-full flex items-center gap-2"
              whileHover={{ scale: 1.05, y: -2 }}
              transition={{ type: 'spring', stiffness: 400 }}
            >
              <span className="text-primary font-bold text-lg">{feature.icon}</span>
              <span className="text-text-secondary text-sm">{feature.label}</span>
            </motion.div>
          ))}
        </motion.div>

        {/* CTA Button */}
        <motion.button
          onClick={handleStart}
          className="group relative px-10 py-4 rounded-full font-semibold text-lg 
                     bg-gradient-to-r from-primary via-tertiary to-accent
                     text-white shadow-lg overflow-hidden
                     hover:shadow-[0_0_40px_rgba(255,107,157,0.4)]
                     transition-shadow duration-300"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.7 }}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.98 }}
        >
          {/* Shimmer effect */}
          <motion.span 
            className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent"
            animate={{ x: ['-200%', '200%'] }}
            transition={{ duration: 3, repeat: Infinity, ease: 'linear' }}
          />
          <span className="relative z-10">Begin Assessment</span>
        </motion.button>

        {/* Privacy note */}
        <motion.p
          className="text-text-muted text-xs mt-6"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.9 }}
        >
          Your responses are private and not stored anywhere.
        </motion.p>
      </motion.div>
    </motion.div>
  )
}

export default memo(IntroSection)
