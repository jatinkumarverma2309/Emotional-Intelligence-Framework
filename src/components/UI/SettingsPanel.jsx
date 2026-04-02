import { memo } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useTheme } from '@context/ThemeContext'
import { useSound } from '@context/SoundContext'
import { Sun, Moon, Volume2, VolumeX, Music, Music2 } from 'lucide-react'

/**
 * Settings panel with theme and sound toggles
 */
function SettingsPanel() {
  const { isDark, toggleTheme } = useTheme()
  const { soundEnabled, musicEnabled, toggleSound, toggleMusic, playSound } = useSound()
  
  const handleToggleTheme = () => {
    playSound('click')
    toggleTheme()
  }
  
  const handleToggleSound = () => {
    toggleSound()
  }
  
  const handleToggleMusic = () => {
    playSound('click')
    toggleMusic()
  }
  
  return (
    <motion.div
      className="fixed top-4 right-4 z-50 flex items-center gap-2"
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.5 }}
    >
      {/* Music toggle */}
      <motion.button
        onClick={handleToggleMusic}
        className="p-3 rounded-full glass hover:bg-white/10 transition-colors"
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.95 }}
        title={musicEnabled ? 'Mute music' : 'Play music'}
      >
        <AnimatePresence mode="wait">
          {musicEnabled ? (
            <motion.div
              key="music-on"
              initial={{ rotate: -90, opacity: 0 }}
              animate={{ rotate: 0, opacity: 1 }}
              exit={{ rotate: 90, opacity: 0 }}
              transition={{ duration: 0.2 }}
            >
              <Music className="w-5 h-5 text-accent" />
            </motion.div>
          ) : (
            <motion.div
              key="music-off"
              initial={{ rotate: -90, opacity: 0 }}
              animate={{ rotate: 0, opacity: 1 }}
              exit={{ rotate: 90, opacity: 0 }}
              transition={{ duration: 0.2 }}
            >
              <Music2 className="w-5 h-5 text-text-muted" />
            </motion.div>
          )}
        </AnimatePresence>
      </motion.button>
      
      {/* Sound toggle */}
      <motion.button
        onClick={handleToggleSound}
        className="p-3 rounded-full glass hover:bg-white/10 transition-colors"
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.95 }}
        title={soundEnabled ? 'Mute sounds' : 'Enable sounds'}
      >
        <AnimatePresence mode="wait">
          {soundEnabled ? (
            <motion.div
              key="sound-on"
              initial={{ scale: 0.5, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.5, opacity: 0 }}
              transition={{ duration: 0.2 }}
            >
              <Volume2 className="w-5 h-5 text-primary" />
            </motion.div>
          ) : (
            <motion.div
              key="sound-off"
              initial={{ scale: 0.5, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.5, opacity: 0 }}
              transition={{ duration: 0.2 }}
            >
              <VolumeX className="w-5 h-5 text-text-muted" />
            </motion.div>
          )}
        </AnimatePresence>
      </motion.button>
      
      {/* Theme toggle */}
      <motion.button
        onClick={handleToggleTheme}
        className="p-3 rounded-full glass hover:bg-white/10 transition-colors"
        whileHover={{ scale: 1.1, rotate: 15 }}
        whileTap={{ scale: 0.95 }}
        title={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
      >
        <AnimatePresence mode="wait">
          {isDark ? (
            <motion.div
              key="dark"
              initial={{ rotate: -90, opacity: 0 }}
              animate={{ rotate: 0, opacity: 1 }}
              exit={{ rotate: 90, opacity: 0 }}
              transition={{ duration: 0.2 }}
            >
              <Moon className="w-5 h-5 text-secondary" />
            </motion.div>
          ) : (
            <motion.div
              key="light"
              initial={{ rotate: -90, opacity: 0 }}
              animate={{ rotate: 0, opacity: 1 }}
              exit={{ rotate: 90, opacity: 0 }}
              transition={{ duration: 0.2 }}
            >
              <Sun className="w-5 h-5 text-secondary" />
            </motion.div>
          )}
        </AnimatePresence>
      </motion.button>
    </motion.div>
  )
}

export default memo(SettingsPanel)
