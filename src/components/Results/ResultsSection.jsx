import { memo, useMemo, useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useQuiz } from '@context/QuizContext'
import { useSound } from '@context/SoundContext'
import { categoryLabels, categoryColors, categoryWeights, getScoreLevel } from '@data/questions'
import { triggerCelebration, triggerFireworks } from '@utils/confetti'
import { Trophy, RefreshCcw, Brain, Target, Users, MessageCircle, Zap, Shield, TrendingUp, X, Award, Handshake, Crown, Scale } from 'lucide-react'
import { useReducedMotion } from '@hooks/useReducedMotion'

// Category icons mapping - EI Dimensions
const categoryIcons = {
  'intrapersonal': Brain,
  'interpersonal': Users,
  'adaptability': Zap,
  'stress-management': Shield,
  'motivation': TrendingUp,
  'global': Target,
}

// Outcome icons mapping - EI Outcomes
const outcomeIcons = {
  'performance': Award,
  'teamwork': Handshake,
  'leadership': Crown,
  'conflict-resolution': Scale,
}

// Define which categories are "dimensions" vs "outcomes"
const dimensionCategories = ['intrapersonal', 'interpersonal', 'adaptability', 'stress-management', 'motivation', 'global']
const outcomeCategories = ['performance', 'teamwork', 'leadership', 'conflict-resolution']

/**
 * Confirmation dialog for restarting the quiz
 */
function ConfirmDialog({ isOpen, onConfirm, onCancel }) {
  if (!isOpen) return null
  
  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm"
        onClick={onCancel}
      >
        <motion.div
          initial={{ scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          exit={{ scale: 0.9, opacity: 0 }}
          className="glass-strong rounded-2xl p-6 max-w-sm w-full text-center"
          onClick={e => e.stopPropagation()}
        >
          <div className="flex justify-between items-start mb-4">
            <h3 className="text-lg font-semibold text-text-primary flex-1 text-center">Start Over?</h3>
            <button 
              onClick={onCancel}
              className="p-1 rounded-full hover:bg-white/10 transition-colors"
              aria-label="Cancel"
            >
              <X className="w-5 h-5 text-text-muted" />
            </button>
          </div>
          <p className="text-text-secondary mb-6 text-center">
            Your current results will be cleared and you'll start a fresh assessment with new randomized questions.
          </p>
          <div className="flex gap-3">
            <button
              onClick={onCancel}
              className="flex-1 px-4 py-2 rounded-full glass hover:bg-white/10 
                         text-text-primary font-medium transition-colors"
            >
              Keep Results
            </button>
            <button
              onClick={onConfirm}
              className="flex-1 px-4 py-2 rounded-full bg-primary hover:bg-primary/90 
                         text-white font-medium transition-colors"
            >
              Start Over
            </button>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  )
}

/**
 * Results section with animated score display and category breakdown
 */
function ResultsSection() {
  const { 
    questions, 
    answers, 
    totalScore,
    weightedScore,
    maxPossibleScore,
    maxWeightedScore,
    startTime,
    endTime,
    restartQuiz,
  } = useQuiz()
  
  const { playSound } = useSound()
  const prefersReducedMotion = useReducedMotion()
  const [showConfirm, setShowConfirm] = useState(false)
  
  // Calculate category scores with weights
  const categoryScores = useMemo(() => {
    const scores = {}
    
    questions.forEach((question) => {
      const category = question.category
      if (!scores[category]) {
        scores[category] = { total: 0, max: 0, count: 0, weight: categoryWeights[category] || 1.0 }
      }
      scores[category].max += 5 // Max score per question
      scores[category].count += 1
      
      const answer = answers[question.id]
      if (answer) {
        scores[category].total += answer.score
      }
    })
    
    return Object.entries(scores).map(([category, data]) => ({
      category,
      label: categoryLabels[category],
      score: data.total,
      max: data.max,
      weight: data.weight,
      weightedScore: Math.round(data.total * data.weight * 10) / 10,
      weightedMax: Math.round(data.max * data.weight * 10) / 10,
      percentage: Math.round((data.total / data.max) * 100),
      color: categoryColors[category],
      Icon: categoryIcons[category] || outcomeIcons[category] || Brain,
      isOutcome: outcomeCategories.includes(category),
    }))
  }, [questions, answers])
  
  // Separate dimensions and outcomes
  const dimensionScores = useMemo(() => 
    categoryScores.filter(cat => !cat.isOutcome), [categoryScores])
  
  const outcomeScores = useMemo(() => 
    categoryScores.filter(cat => cat.isOutcome), [categoryScores])
  
  // Get score interpretation based on weighted score
  const scoreLevel = useMemo(() => getScoreLevel(weightedScore, maxWeightedScore), [weightedScore, maxWeightedScore])
  
  // Calculate time taken
  const timeTaken = useMemo(() => {
    if (!startTime || !endTime) return null
    const seconds = Math.round((endTime - startTime) / 1000)
    const minutes = Math.floor(seconds / 60)
    const remainingSeconds = seconds % 60
    return `${minutes}m ${remainingSeconds}s`
  }, [startTime, endTime])
  
  const percentage = Math.round((weightedScore / maxWeightedScore) * 100)
  
  // Trigger celebration effects on mount
  useEffect(() => {
    if (prefersReducedMotion) return
    
    const timer = setTimeout(() => {
      playSound('celebration')
      if (percentage >= 80) {
        triggerFireworks()
      } else {
        triggerCelebration()
      }
    }, 500)
    
    return () => clearTimeout(timer)
  }, [percentage, playSound, prefersReducedMotion])
  
  const handleRestartClick = () => {
    playSound('click')
    setShowConfirm(true)
  }
  
  const handleConfirmRestart = () => {
    setShowConfirm(false)
    restartQuiz()
  }
  
  const handleCancelRestart = () => {
    playSound('click')
    setShowConfirm(false)
  }
  
  const handleShare = () => {
    playSound('pop')
    const text = `I scored ${Math.round(weightedScore)}/${Math.round(maxWeightedScore)} (${scoreLevel.label}) on my EI Assessment! #EmotionalIntelligence`
    if (navigator.share) {
      navigator.share({ 
        title: 'My EI Assessment Results', 
        text,
        url: window.location.href,
      })
    } else {
      navigator.clipboard.writeText(text)
      alert('Results copied to clipboard!')
    }
  }
  
  return (
    <>
      {/* Confirmation dialog */}
      <ConfirmDialog 
        isOpen={showConfirm} 
        onConfirm={handleConfirmRestart} 
        onCancel={handleCancelRestart}
      />
      
      <motion.div 
        className="min-h-screen flex flex-col items-center justify-center px-4 py-12 relative z-10"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.5 }}
      >
        <div className="w-full max-w-2xl">
          {/* Header */}
          <motion.div
            className="text-center mb-10"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
          >
            <motion.div
              className="w-20 h-20 mx-auto mb-6 rounded-full glass-strong flex items-center justify-center"
              animate={{ 
                boxShadow: [
                  '0 0 30px rgba(84, 230, 175, 0.3)',
                  '0 0 50px rgba(84, 230, 175, 0.5)',
                  '0 0 30px rgba(84, 230, 175, 0.3)',
                ],
                scale: [1, 1.05, 1],
              }}
              transition={{ duration: 3, repeat: Infinity }}
            >
              <Trophy className="w-10 h-10 text-accent" />
            </motion.div>
            
            <h1 className="text-4xl md:text-5xl font-bold mb-2 text-gradient">
              Assessment Complete!
            </h1>
            <p className="text-text-secondary text-center">
              Here's your Emotional Intelligence profile
            </p>
          </motion.div>
          
          {/* Main score card */}
          <motion.div
            className="glass-strong rounded-3xl p-8 mb-8"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.3, type: 'spring' }}
            style={{
              boxShadow: '0 0 60px rgba(255, 107, 157, 0.2), 0 8px 32px rgba(0, 0, 0, 0.3)',
            }}
          >
            {/* Circular progress */}
            <div className="relative w-48 h-48 mx-auto mb-6">
              {/* Background circle */}
              <svg className="w-full h-full -rotate-90">
                <circle
                  cx="96"
                  cy="96"
                  r="88"
                  fill="none"
                  stroke="var(--color-bg-elevated)"
                  strokeWidth="12"
                />
                <motion.circle
                  cx="96"
                  cy="96"
                  r="88"
                  fill="none"
                  stroke="url(#scoreGradient)"
                  strokeWidth="12"
                  strokeLinecap="round"
                  strokeDasharray={2 * Math.PI * 88}
                  initial={{ strokeDashoffset: 2 * Math.PI * 88 }}
                  animate={{ strokeDashoffset: 2 * Math.PI * 88 * (1 - percentage / 100) }}
                  transition={{ duration: 1.5, delay: 0.5, ease: 'easeOut' }}
                />
                <defs>
                  <linearGradient id="scoreGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="var(--color-primary)" />
                    <stop offset="50%" stopColor="var(--color-tertiary)" />
                    <stop offset="100%" stopColor="var(--color-accent)" />
                  </linearGradient>
                </defs>
              </svg>
              
              {/* Score text */}
              <div className="absolute inset-0 flex flex-col items-center justify-center">
                <motion.span
                  className="text-5xl font-bold text-gradient"
                  initial={{ opacity: 0, scale: 0.5 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 1, type: 'spring' }}
                >
                  {Math.round(weightedScore)}
                </motion.span>
                <span className="text-text-muted text-sm text-center">
                  out of {Math.round(maxWeightedScore)}
                </span>
              </div>
            </div>
            
            {/* Score level */}
            <motion.div
              className="text-center"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1.2 }}
            >
              <motion.span 
                className="inline-block px-4 py-2 rounded-full text-lg font-semibold mb-4"
                style={{
                  background: 'linear-gradient(135deg, var(--color-primary), var(--color-tertiary))',
                  color: 'white',
                }}
                animate={{ scale: [1, 1.05, 1] }}
                transition={{ duration: 2, repeat: Infinity, delay: 1.5 }}
              >
                {scoreLevel.label} EI
              </motion.span>
              <p className="text-text-secondary text-center max-w-md mx-auto">
                {scoreLevel.description}
              </p>
            </motion.div>
            
            {/* Raw vs Weighted scores */}
            <motion.div
              className="flex justify-center gap-8 mt-6 pt-6 border-t border-white/10"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1.3 }}
            >
              <div className="text-center">
                <p className="text-text-muted text-xs uppercase tracking-wide">Raw Score</p>
                <p className="text-text-primary font-semibold">{totalScore}/{maxPossibleScore}</p>
              </div>
              <div className="text-center">
                <p className="text-text-muted text-xs uppercase tracking-wide">Weighted Score</p>
                <p className="text-text-primary font-semibold">{Math.round(weightedScore)}/{Math.round(maxWeightedScore)}</p>
              </div>
            </motion.div>
            
            {/* Time taken */}
            {timeTaken && (
              <motion.p
                className="text-text-muted text-sm mt-4 text-center"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 1.4 }}
              >
                Completed in {timeTaken}
              </motion.p>
            )}
          </motion.div>
          
          {/* Category breakdown - EI Dimensions */}
          <motion.div
            className="glass rounded-3xl p-6 mb-6"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
          >
            <h3 className="text-lg font-semibold mb-6 text-center">
              EI Dimensions
            </h3>
            
            <div className="space-y-4">
              {dimensionScores.map((cat, index) => {
                const Icon = cat.Icon
                return (
                  <motion.div
                    key={cat.category}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.6 + index * 0.1 }}
                    className="group"
                  >
                    <div className="flex items-center justify-between mb-2">
                      <div className="flex items-center gap-2">
                        <motion.div
                          whileHover={{ rotate: 15, scale: 1.2 }}
                          transition={{ type: 'spring' }}
                        >
                          <Icon 
                            className="w-4 h-4" 
                            style={{ color: cat.color.primary }}
                          />
                        </motion.div>
                        <span className="text-text-primary text-sm font-medium">
                          {cat.label}
                        </span>
                      </div>
                      <span className="text-text-secondary text-sm">
                        {cat.score}/{cat.max} ({cat.percentage}%)
                      </span>
                    </div>
                    
                    {/* Progress bar */}
                    <div className="h-2 bg-bg-elevated rounded-full overflow-hidden">
                      <motion.div
                        className="h-full rounded-full relative overflow-hidden"
                        style={{ backgroundColor: cat.color.primary }}
                        initial={{ width: 0 }}
                        animate={{ width: `${cat.percentage}%` }}
                        transition={{ delay: 0.8 + index * 0.1, duration: 0.5 }}
                      >
                        {/* Shimmer effect */}
                        <motion.div
                          className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent"
                          animate={{ x: ['-100%', '100%'] }}
                          transition={{ 
                            duration: 1.5, 
                            repeat: Infinity, 
                            delay: 1 + index * 0.2,
                            repeatDelay: 2
                          }}
                        />
                      </motion.div>
                    </div>
                  </motion.div>
                )
              })}
            </div>
          </motion.div>
          
          {/* EI Outcomes section */}
          <motion.div
            className="glass rounded-3xl p-6 mb-8"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.7 }}
          >
            <h3 className="text-lg font-semibold mb-2 text-center">
              EI in Action
            </h3>
            <p className="text-text-muted text-sm text-center mb-6">
              How your emotional intelligence applies to real-world outcomes
            </p>
            
            <div className="grid grid-cols-2 gap-4">
              {outcomeScores.map((cat, index) => {
                const Icon = cat.Icon
                const level = cat.percentage >= 80 ? 'Excellent' : 
                              cat.percentage >= 60 ? 'Good' : 
                              cat.percentage >= 40 ? 'Developing' : 'Emerging'
                
                return (
                  <motion.div
                    key={cat.category}
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: 0.8 + index * 0.1 }}
                    className="glass-strong rounded-2xl p-4 text-center relative overflow-hidden"
                    style={{
                      boxShadow: `0 0 20px ${cat.color.primary}15`,
                    }}
                  >
                    {/* Background glow */}
                    <div 
                      className="absolute inset-0 opacity-10"
                      style={{
                        background: `radial-gradient(circle at center, ${cat.color.primary}, transparent 70%)`,
                      }}
                    />
                    
                    <motion.div
                      whileHover={{ rotate: 10, scale: 1.1 }}
                      transition={{ type: 'spring' }}
                      className="relative z-10"
                    >
                      <Icon 
                        className="w-8 h-8 mx-auto mb-2" 
                        style={{ color: cat.color.primary }}
                      />
                    </motion.div>
                    
                    <h4 className="font-medium text-text-primary text-sm mb-1 relative z-10">
                      {cat.label}
                    </h4>
                    
                    <div className="relative z-10">
                      <span 
                        className="text-2xl font-bold"
                        style={{ color: cat.color.primary }}
                      >
                        {cat.percentage}%
                      </span>
                    </div>
                    
                    <span 
                      className="text-xs px-2 py-0.5 rounded-full mt-2 inline-block relative z-10"
                      style={{
                        backgroundColor: `${cat.color.primary}20`,
                        color: cat.color.primary,
                      }}
                    >
                      {level}
                    </span>
                  </motion.div>
                )
              })}
            </div>
          </motion.div>
          
          {/* Action buttons */}
          <motion.div
            className="flex flex-col sm:flex-row gap-4 justify-center"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1 }}
          >
            <motion.button
              onClick={handleRestartClick}
              className="group px-8 py-4 rounded-full font-semibold
                         bg-gradient-to-r from-primary via-tertiary to-accent
                         text-white shadow-lg flex items-center justify-center gap-2
                         hover:shadow-[0_0_40px_rgba(255,107,157,0.4)]
                         transition-shadow duration-300 relative overflow-hidden
                         focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.98 }}
            >
              <span 
                className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent
                           translate-x-[-200%] group-hover:translate-x-[200%] transition-transform duration-700"
              />
              <RefreshCcw className="w-5 h-5" />
              <span className="relative z-10">Take Again</span>
            </motion.button>
            
            <motion.button
              onClick={handleShare}
              className="px-8 py-4 rounded-full font-semibold glass
                         text-text-primary flex items-center justify-center gap-2
                         hover:bg-white/10 transition-colors
                         focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.98 }}
            >
              <MessageCircle className="w-5 h-5" />
              Share Results
            </motion.button>
          </motion.div>
          
          {/* Motivational footer */}
          <motion.p
            className="text-center text-text-muted text-sm mt-8"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.5 }}
          >
            Remember: Emotional intelligence can be developed with practice and self-reflection.
          </motion.p>
        </div>
      </motion.div>
    </>
  )
}

export default memo(ResultsSection)
