import { memo, useEffect, useRef, useCallback } from 'react'
import { motion } from 'framer-motion'
import { categoryLabels, categoryColors } from '@data/questions'

/**
 * Individual question card with animated options
 * Supports keyboard navigation (1-5 keys) and proper ARIA roles
 */
function QuestionCard({ question, questionNumber, selectedAnswer, onAnswer, isAnimating }) {
  const category = question.category
  const categoryColor = categoryColors[category] || categoryColors['intrapersonal']
  const categoryLabel = categoryLabels[category] || 'General'
  const optionsRef = useRef(null)
  const firstOptionRef = useRef(null)
  
  // Focus first option when card mounts/changes
  useEffect(() => {
    const timer = setTimeout(() => {
      if (firstOptionRef.current) {
        firstOptionRef.current.focus()
      }
    }, 350) // Wait for animation to complete
    
    return () => clearTimeout(timer)
  }, [question.id])
  
  // Keyboard shortcuts: 1-5 or A-E to select options
  const handleKeyDown = useCallback((e) => {
    if (isAnimating) return
    
    const keyNumber = parseInt(e.key)
    const keyLetter = e.key.toLowerCase()
    
    // Number keys 1-5
    if (keyNumber >= 1 && keyNumber <= question.options.length) {
      e.preventDefault()
      onAnswer(question.options[keyNumber - 1])
      return
    }
    
    // Letter keys A-E
    const letterIndex = keyLetter.charCodeAt(0) - 97 // 'a' = 0, 'b' = 1, etc.
    if (letterIndex >= 0 && letterIndex < question.options.length) {
      e.preventDefault()
      onAnswer(question.options[letterIndex])
      return
    }
    
    // Arrow key navigation within options
    const currentIndex = [...optionsRef.current.querySelectorAll('button')].findIndex(
      btn => btn === document.activeElement
    )
    
    if (e.key === 'ArrowDown' || e.key === 'ArrowRight') {
      e.preventDefault()
      const buttons = optionsRef.current.querySelectorAll('button')
      const nextIndex = (currentIndex + 1) % buttons.length
      buttons[nextIndex]?.focus()
    } else if (e.key === 'ArrowUp' || e.key === 'ArrowLeft') {
      e.preventDefault()
      const buttons = optionsRef.current.querySelectorAll('button')
      const prevIndex = currentIndex <= 0 ? buttons.length - 1 : currentIndex - 1
      buttons[prevIndex]?.focus()
    }
  }, [isAnimating, onAnswer, question.options])
  
  return (
    <div 
      className="glass-strong rounded-3xl p-5 sm:p-6 md:p-8 flex flex-col"
      style={{
        boxShadow: `0 0 60px ${categoryColor.primary}20, 0 8px 32px rgba(0, 0, 0, 0.3)`,
      }}
      onKeyDown={handleKeyDown}
    >
      {/* Category badge */}
      <motion.div
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="flex items-center gap-2 mb-4 flex-wrap"
      >
        <span 
          className="px-3 py-1 rounded-full text-xs font-medium"
          style={{
            background: `${categoryColor.primary}20`,
            color: categoryColor.primary,
            border: `1px solid ${categoryColor.primary}40`,
          }}
        >
          {categoryLabel}
        </span>
        <span className="text-text-muted text-xs">
          #{questionNumber}
        </span>
        {/* Keyboard hint */}
        <span className="text-text-muted text-xs ml-auto hidden sm:inline">
          Press 1-5 to answer
        </span>
      </motion.div>
      
      {/* Question text */}
      <motion.h2
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.15 }}
        className="text-base sm:text-lg md:text-xl lg:text-2xl font-semibold text-text-primary mb-5 sm:mb-6 leading-relaxed"
        id={`question-${question.id}`}
      >
        {question.text}
      </motion.h2>
      
      {/* Options - using radiogroup for accessibility */}
      <div 
        ref={optionsRef}
        className="space-y-2 sm:space-y-2.5 mt-auto"
        role="radiogroup"
        aria-labelledby={`question-${question.id}`}
        aria-describedby="keyboard-hint"
      >
        <span id="keyboard-hint" className="sr-only">
          Press keys 1 through 5 or use arrow keys to navigate options
        </span>
        {question.options.map((option, index) => {
          const isSelected = selectedAnswer === option.text
          
          return (
            <motion.button
              key={option.text}
              ref={index === 0 ? firstOptionRef : null}
              onClick={() => !isAnimating && onAnswer(option)}
              disabled={isAnimating}
              role="radio"
              aria-checked={isSelected}
              aria-label={`Option ${index + 1}: ${option.text}`}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.2 + index * 0.05 }}
              whileHover={{ 
                scale: 1.02,
                x: 8,
              }}
              whileTap={{ scale: 0.98 }}
              className={`
                w-full min-h-[44px] p-2.5 sm:p-3 rounded-xl text-left transition-all duration-200
                flex items-center gap-2.5 sm:gap-3 group
                ${isSelected 
                  ? 'bg-primary/20 border-primary' 
                  : 'glass hover:bg-white/10'
                }
                border border-transparent
                ${!isAnimating ? 'cursor-pointer' : 'cursor-not-allowed'}
                focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2 focus:ring-offset-transparent
              `}
              style={isSelected ? {
                borderColor: categoryColor.primary,
                boxShadow: `0 0 20px ${categoryColor.primary}30`,
              } : {}}
            >
              {/* Option indicator - min 44px touch target */}
              <span 
                className={`
                  w-8 h-8 sm:w-7 sm:h-7 rounded-full flex items-center justify-center
                  text-xs sm:text-sm font-medium shrink-0 transition-colors
                  ${isSelected 
                    ? 'bg-primary text-white' 
                    : 'bg-bg-elevated text-text-secondary group-hover:bg-primary/30 group-hover:text-primary'
                  }
                `}
              >
                {index + 1}
              </span>
              
              {/* Option text */}
              <span className={`
                text-xs sm:text-sm transition-colors flex-1
                ${isSelected ? 'text-text-primary font-medium' : 'text-text-secondary group-hover:text-text-primary'}
              `}>
                {option.text}
              </span>
              
              {/* Selection indicator */}
              {isSelected && (
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  className="ml-auto shrink-0"
                  aria-hidden="true"
                >
                  <svg 
                    className="w-5 h-5" 
                    fill="currentColor" 
                    viewBox="0 0 20 20"
                    style={{ color: categoryColor.primary }}
                  >
                    <path 
                      fillRule="evenodd" 
                      d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" 
                      clipRule="evenodd" 
                    />
                  </svg>
                </motion.div>
              )}
            </motion.button>
          )
        })}
      </div>
    </div>
  )
}

export default memo(QuestionCard)
