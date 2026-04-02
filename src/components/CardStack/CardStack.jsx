import { memo, useState, useCallback, useEffect } from 'react'
import { motion, AnimatePresence, useMotionValue, useTransform, useAnimation } from 'framer-motion'
import { useQuiz } from '@context/QuizContext'
import { useSound } from '@context/SoundContext'
import QuestionCard from './QuestionCard'
import { ProgressBar } from '@components/UI'
import { ChevronLeft, ChevronRight, ListChecks } from 'lucide-react'

// Animation variants moved outside component for performance
const cardVariants = {
  enter: (direction) => ({
    x: direction > 0 ? 300 : -300,
    opacity: 0,
    scale: 0.9,
    rotateY: direction > 0 ? 10 : -10,
  }),
  current: {
    x: 0,
    y: 0,
    opacity: 1,
    scale: 1,
    rotateY: 0,
    zIndex: 30,
    transition: {
      type: 'spring',
      stiffness: 300,
      damping: 30,
    },
  },
  stack1: {
    x: 0,
    y: 12,
    opacity: 0.6,
    scale: 0.97,
    rotateY: 0,
    zIndex: 20,
  },
  stack2: {
    x: 0,
    y: 24,
    opacity: 0.3,
    scale: 0.94,
    rotateY: 0,
    zIndex: 10,
  },
  exit: (direction) => ({
    x: direction > 0 ? -400 : 400,
    opacity: 0,
    scale: 0.9,
    rotateY: direction > 0 ? -15 : 15,
    zIndex: 40,
    transition: {
      type: 'spring',
      stiffness: 300,
      damping: 30,
    },
  }),
}

// Swipe threshold in pixels
const SWIPE_THRESHOLD = 100

/**
 * Card stack container with layered stacking effect
 * Supports swipe gestures for navigation
 */
function CardStack() {
  const { 
    questions, 
    currentIndex, 
    currentQuestion,
    answers,
    progress,
    totalQuestions,
    answeredCount,
    answerQuestion,
    nextQuestion,
    previousQuestion,
    goToReview,
    goToQuestion,
  } = useQuiz()
  
  const { playSound } = useSound()
  
  const [direction, setDirection] = useState(1)
  const [isAnimating, setIsAnimating] = useState(false)
  
  // Swipe gesture handling
  const x = useMotionValue(0)
  const controls = useAnimation()
  const rotate = useTransform(x, [-200, 0, 200], [-8, 0, 8])
  
  // Keyboard navigation for the card stack
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (isAnimating) return
      
      // Arrow keys for prev/next
      if (e.key === 'ArrowLeft' && currentIndex > 0) {
        e.preventDefault()
        handlePrevious()
      } else if (e.key === 'ArrowRight' && answers[currentQuestion?.id]) {
        e.preventDefault()
        handleNext()
      } else if (e.key === 'r' || e.key === 'R') {
        e.preventDefault()
        handleGoToReview()
      }
    }
    
    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [currentIndex, isAnimating, currentQuestion, answers])
  
  const handleAnswer = useCallback((option) => {
    if (isAnimating) return
    
    playSound('select')
    answerQuestion(currentQuestion.id, option.text, option.score)
    setDirection(1)
    setIsAnimating(true)
    
    setTimeout(() => {
      playSound('whoosh')
      nextQuestion()
      setIsAnimating(false)
    }, 300)
  }, [currentQuestion, answerQuestion, nextQuestion, isAnimating, playSound])
  
  const handlePrevious = useCallback(() => {
    if (isAnimating || currentIndex === 0) return
    playSound('click')
    setDirection(-1)
    setIsAnimating(true)
    setTimeout(() => {
      previousQuestion()
      setIsAnimating(false)
    }, 300)
  }, [previousQuestion, currentIndex, isAnimating, playSound])
  
  const handleNext = useCallback(() => {
    if (isAnimating || !answers[currentQuestion?.id]) return
    playSound('click')
    setDirection(1)
    setIsAnimating(true)
    setTimeout(() => {
      nextQuestion()
      setIsAnimating(false)
    }, 300)
  }, [nextQuestion, isAnimating, playSound, answers, currentQuestion])
  
  const handleGoToReview = useCallback(() => {
    playSound('click')
    goToReview()
  }, [goToReview, playSound])
  
  const handleDotClick = useCallback((index) => {
    if (isAnimating || index === currentIndex) return
    playSound('click')
    setDirection(index > currentIndex ? 1 : -1)
    setIsAnimating(true)
    setTimeout(() => {
      goToQuestion(index)
      setIsAnimating(false)
    }, 300)
  }, [goToQuestion, currentIndex, isAnimating, playSound])
  
  // Swipe gesture handlers
  const handleDragEnd = useCallback((event, info) => {
    const { offset } = info
    
    // Swipe left (next question) - only if current question is answered
    if (offset.x < -SWIPE_THRESHOLD && answers[currentQuestion?.id]) {
      if (currentIndex < totalQuestions - 1) {
        handleNext()
      } else {
        handleGoToReview()
      }
    }
    // Swipe right (previous question)
    else if (offset.x > SWIPE_THRESHOLD && currentIndex > 0) {
      handlePrevious()
    }
    // Snap back
    else {
      controls.start({ x: 0, transition: { type: 'spring', stiffness: 500, damping: 30 } })
    }
    
    x.set(0)
  }, [currentIndex, totalQuestions, answers, currentQuestion, handleNext, handlePrevious, handleGoToReview, controls, x])
  
  // Get visible cards for stack effect
  const visibleCards = questions.slice(currentIndex, currentIndex + 3)

  return (
    <div className="flex flex-col items-center min-h-screen px-4 py-6 sm:py-8 relative z-10">
      {/* Progress bar at top */}
      <div className="w-full max-w-xl mb-6 sm:mb-8">
        <ProgressBar 
          progress={progress} 
          current={currentIndex + 1} 
          total={totalQuestions} 
        />
      </div>
      
      {/* Card stack container - flexible height */}
      <div 
        className="relative w-full max-w-lg flex-1 flex items-center justify-center touch-pan-y"
        style={{ perspective: '1200px', minHeight: '400px' }}
      >
        {/* Background stack cards - decorative placeholders */}
        {visibleCards.slice(1, 3).reverse().map((_, reverseIndex) => {
          const stackIndex = 2 - reverseIndex
          return (
            <motion.div
              key={`stack-${stackIndex}`}
              className="absolute inset-x-0 top-0 pointer-events-none"
              initial={stackIndex === 1 ? 'stack1' : 'stack2'}
              animate={stackIndex === 1 ? 'stack1' : 'stack2'}
              variants={cardVariants}
              style={{ transformStyle: 'preserve-3d' }}
            >
              <div className="glass-strong rounded-3xl h-[200px] sm:h-[280px]" />
            </motion.div>
          )
        })}
        
        {/* Active card with swipe support */}
        <AnimatePresence mode="wait" custom={direction}>
          {currentQuestion && (
            <motion.div
              key={currentQuestion.id}
              className="w-full max-w-lg cursor-grab active:cursor-grabbing"
              custom={direction}
              variants={cardVariants}
              initial="enter"
              animate="current"
              exit="exit"
              style={{ 
                transformStyle: 'preserve-3d',
                x,
                rotate,
              }}
              drag="x"
              dragConstraints={{ left: 0, right: 0 }}
              dragElastic={0.2}
              onDragEnd={handleDragEnd}
              whileDrag={{ scale: 1.01 }}
            >
              <QuestionCard
                question={currentQuestion}
                questionNumber={currentIndex + 1}
                selectedAnswer={answers[currentQuestion.id]?.answer}
                onAnswer={handleAnswer}
                isAnimating={isAnimating}
              />
              
              {/* Swipe hints */}
              <motion.div 
                className="absolute inset-y-0 left-0 w-12 flex items-center justify-center pointer-events-none"
                style={{ opacity: useTransform(x, [0, 80], [0, 0.6]) }}
              >
                {currentIndex > 0 && (
                  <ChevronLeft className="w-6 h-6 text-primary" />
                )}
              </motion.div>
              <motion.div 
                className="absolute inset-y-0 right-0 w-12 flex items-center justify-center pointer-events-none"
                style={{ opacity: useTransform(x, [-80, 0], [0.6, 0]) }}
              >
                {answers[currentQuestion.id] && (
                  <ChevronRight className="w-6 h-6 text-accent" />
                )}
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
      
      {/* Navigation - fixed at bottom */}
      <div className="w-full max-w-lg mt-6 sm:mt-8">
        <div className="flex items-center justify-center gap-4 sm:gap-6">
          {/* Previous button */}
          <motion.button
            onClick={handlePrevious}
            disabled={currentIndex === 0 || isAnimating}
            className="p-2.5 sm:p-3 rounded-full glass disabled:opacity-30 disabled:cursor-not-allowed
                       hover:bg-white/10 transition-colors focus:outline-none focus:ring-2 focus:ring-primary"
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.95 }}
            aria-label="Previous question"
            title="Previous question (← or swipe right)"
          >
            <ChevronLeft className="w-5 h-5 sm:w-6 sm:h-6 text-text-secondary" />
          </motion.button>
          
          {/* Dots indicator - clickable for navigation */}
          <div 
            className="flex gap-1 sm:gap-1.5 flex-wrap justify-center max-w-[180px] sm:max-w-[220px]"
            role="tablist"
            aria-label="Question navigation"
          >
            {Array.from({ length: Math.min(totalQuestions, 25) }).map((_, i) => {
              const isAnswered = !!answers[questions[i]?.id]
              const isCurrent = i === currentIndex
              
              return (
                <motion.button
                  key={i}
                  role="tab"
                  aria-selected={isCurrent}
                  aria-label={`Question ${i + 1}${isAnswered ? ' (answered)' : ''}`}
                  onClick={() => handleDotClick(i)}
                  className="w-2 h-2 sm:w-2.5 sm:h-2.5 rounded-full cursor-pointer focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-1"
                  style={{
                    backgroundColor: isAnswered
                      ? 'var(--color-accent)' 
                      : isCurrent 
                        ? 'var(--color-primary)' 
                        : 'var(--color-bg-elevated)',
                  }}
                  animate={isCurrent ? {
                    scale: [1, 1.3, 1],
                  } : {}}
                  transition={{ duration: 1, repeat: isCurrent ? Infinity : 0 }}
                  whileHover={{ scale: 1.5 }}
                />
              )
            })}
          </div>
          
          {/* Review button */}
          <motion.button
            onClick={handleGoToReview}
            disabled={isAnimating}
            className="p-2.5 sm:p-3 rounded-full glass hover:bg-white/10 transition-colors
                       disabled:opacity-30 disabled:cursor-not-allowed
                       focus:outline-none focus:ring-2 focus:ring-primary"
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.95 }}
            aria-label="Review answers"
            title="Review answers (R)"
          >
            <ListChecks className="w-5 h-5 sm:w-6 sm:h-6 text-text-secondary" />
          </motion.button>
        </div>
        
        {/* Status hint */}
        <div className="flex flex-col items-center mt-3 sm:mt-4 gap-0.5">
          <p className="text-text-muted text-xs">
            {answers[currentQuestion?.id] ? 'Swipe or press → to continue' : 'Select an answer to continue'}
          </p>
          <p className="text-text-muted text-xs">
            {answeredCount} of {totalQuestions} answered
          </p>
        </div>
      </div>
    </div>
  )
}

export default memo(CardStack)
