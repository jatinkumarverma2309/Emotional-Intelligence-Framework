import { memo, useMemo } from 'react'
import { motion } from 'framer-motion'
import { useTheme } from '@context/ThemeContext'
import { useReducedMotion } from '@hooks/useReducedMotion'

/**
 * Living animated background with breathing orbs and gradient effects
 * Creates an alive, organic feel - adapts to theme
 * Respects prefers-reduced-motion for accessibility
 */
function LivingBackground() {
  const { isDark } = useTheme()
  const prefersReducedMotion = useReducedMotion()
  
  const orbs = useMemo(() => [
    { 
      color: 'var(--color-primary)', 
      size: 400, 
      x: '10%', 
      y: '20%', 
      delay: 0,
      duration: 8 
    },
    { 
      color: 'var(--color-tertiary)', 
      size: 350, 
      x: '80%', 
      y: '30%', 
      delay: 2,
      duration: 10 
    },
    { 
      color: 'var(--color-secondary)', 
      size: 300, 
      x: '50%', 
      y: '70%', 
      delay: 1,
      duration: 9 
    },
    { 
      color: 'var(--color-accent)', 
      size: 280, 
      x: '20%', 
      y: '80%', 
      delay: 3,
      duration: 11 
    },
    { 
      color: 'var(--color-primary-light)', 
      size: 200, 
      x: '70%', 
      y: '85%', 
      delay: 1.5,
      duration: 7 
    },
    { 
      color: 'var(--color-tertiary-light)', 
      size: 250, 
      x: '90%', 
      y: '60%', 
      delay: 4,
      duration: 12 
    },
  ], [])

  // Adjust opacity based on theme
  const orbOpacity = isDark ? [0.3, 0.6, 0.3] : [0.15, 0.35, 0.15]
  const staticOrbOpacity = isDark ? 0.45 : 0.25
  const gradientOpacity = isDark ? 0.15 : 0.08

  return (
    <div className="fixed inset-0 overflow-hidden pointer-events-none z-0 transition-colors duration-500">
      {/* Gradient overlay */}
      <div 
        className="absolute inset-0 transition-all duration-500"
        style={{
          background: isDark 
            ? `
              radial-gradient(ellipse at 20% 20%, rgba(255, 107, 157, ${gradientOpacity}) 0%, transparent 50%),
              radial-gradient(ellipse at 80% 80%, rgba(128, 90, 213, ${gradientOpacity}) 0%, transparent 50%),
              radial-gradient(ellipse at 50% 50%, rgba(255, 159, 67, 0.08) 0%, transparent 60%)
            `
            : `
              radial-gradient(ellipse at 20% 20%, rgba(255, 107, 157, ${gradientOpacity}) 0%, transparent 50%),
              radial-gradient(ellipse at 80% 80%, rgba(128, 90, 213, ${gradientOpacity}) 0%, transparent 50%),
              radial-gradient(ellipse at 50% 50%, rgba(255, 159, 67, 0.04) 0%, transparent 60%)
            `
        }}
      />
      
      {/* Breathing orbs - static if reduced motion preferred */}
      {orbs.map((orb, index) => (
        prefersReducedMotion ? (
          <div
            key={index}
            className="absolute rounded-full"
            style={{
              width: orb.size,
              height: orb.size,
              left: orb.x,
              top: orb.y,
              background: `radial-gradient(circle, ${orb.color} 0%, transparent 70%)`,
              filter: isDark ? 'blur(60px)' : 'blur(80px)',
              transform: 'translate(-50%, -50%)',
              opacity: staticOrbOpacity,
            }}
          />
        ) : (
          <motion.div
            key={index}
            className="absolute rounded-full"
            style={{
              width: orb.size,
              height: orb.size,
              left: orb.x,
              top: orb.y,
              background: `radial-gradient(circle, ${orb.color} 0%, transparent 70%)`,
              filter: isDark ? 'blur(60px)' : 'blur(80px)',
              transform: 'translate(-50%, -50%)',
            }}
            animate={{
              scale: [1, 1.2, 1],
              opacity: orbOpacity,
            }}
            transition={{
              duration: orb.duration,
              repeat: Infinity,
              delay: orb.delay,
              ease: 'easeInOut',
            }}
          />
        )
      ))}
      
      {/* Floating particles - skip if reduced motion preferred */}
      {!prefersReducedMotion && <FloatingParticles isDark={isDark} />}
      
      {/* Subtle grid pattern */}
      <div 
        className="absolute inset-0 transition-opacity duration-500"
        style={{
          opacity: isDark ? 0.02 : 0.03,
          backgroundImage: isDark 
            ? `
              linear-gradient(rgba(255, 255, 255, 0.1) 1px, transparent 1px),
              linear-gradient(90deg, rgba(255, 255, 255, 0.1) 1px, transparent 1px)
            `
            : `
              linear-gradient(rgba(0, 0, 0, 0.05) 1px, transparent 1px),
              linear-gradient(90deg, rgba(0, 0, 0, 0.05) 1px, transparent 1px)
            `,
          backgroundSize: '50px 50px',
        }}
      />
    </div>
  )
}

/**
 * Small floating particles for extra liveliness
 * Memoized for performance
 */
const FloatingParticles = memo(function FloatingParticles({ isDark }) {
  const particles = useMemo(() => 
    Array.from({ length: 15 }, (_, i) => ({
      id: i,
      x: `${Math.random() * 100}%`,
      y: `${Math.random() * 100}%`,
      size: Math.random() * 4 + 2,
      duration: Math.random() * 10 + 10,
      delay: Math.random() * 5,
    })), []
  )

  const particleOpacity = isDark ? [0.2, 0.5, 0.2] : [0.1, 0.3, 0.1]

  return (
    <>
      {particles.map((particle) => (
        <motion.div
          key={particle.id}
          className="absolute rounded-full will-change-transform"
          style={{
            width: particle.size,
            height: particle.size,
            left: particle.x,
            top: particle.y,
            backgroundColor: isDark ? 'rgba(255, 255, 255, 0.3)' : 'rgba(0, 0, 0, 0.15)',
          }}
          animate={{
            y: [0, -30, 0],
            x: [0, 10, -10, 0],
            opacity: particleOpacity,
          }}
          transition={{
            duration: particle.duration,
            repeat: Infinity,
            delay: particle.delay,
            ease: 'easeInOut',
          }}
        />
      ))}
    </>
  )
})

export default memo(LivingBackground)
