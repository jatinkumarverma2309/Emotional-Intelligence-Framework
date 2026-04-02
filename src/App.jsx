import { memo, Suspense, lazy } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { useQuiz, QUIZ_STATES } from '@context/QuizContext'
import { LivingBackground } from '@components/Background'
import { IntroSection, SettingsPanel } from '@components/UI'
import { CardStack } from '@components/CardStack'

// Lazy load heavy components that aren't needed immediately
const ReviewSection = lazy(() => import('@components/UI/ReviewSection'))
const ResultsSection = lazy(() => import('@components/Results/ResultsSection'))

// Loading fallback component
function LoadingFallback() {
  return (
    <div className="min-h-screen flex items-center justify-center">
      <motion.div
        className="w-12 h-12 rounded-full border-4 border-primary border-t-transparent"
        animate={{ rotate: 360 }}
        transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
      />
    </div>
  )
}

function App() {
  const { status, startQuiz } = useQuiz()

  return (
    <div className="relative min-h-screen overflow-hidden">
      {/* Skip link for accessibility */}
      <a 
        href="#main-content" 
        className="sr-only focus:not-sr-only focus:absolute focus:top-4 focus:left-4 
                   focus:z-50 focus:px-4 focus:py-2 focus:bg-primary focus:text-white 
                   focus:rounded-lg focus:outline-none"
      >
        Skip to main content
      </a>
      
      {/* Animated living background */}
      <LivingBackground />
      
      {/* Settings panel (always visible) */}
      <SettingsPanel />
      
      {/* Main content with transitions */}
      <main id="main-content" role="main">
        <AnimatePresence mode="wait">
          {status === QUIZ_STATES.INTRO && (
            <IntroSection key="intro" onStart={startQuiz} />
          )}
          
          {status === QUIZ_STATES.QUIZ && (
            <CardStack key="quiz" />
          )}
          
          {status === QUIZ_STATES.REVIEW && (
            <Suspense fallback={<LoadingFallback />}>
              <ReviewSection key="review" />
            </Suspense>
          )}
          
          {status === QUIZ_STATES.RESULTS && (
            <Suspense fallback={<LoadingFallback />}>
              <ResultsSection key="results" />
            </Suspense>
          )}
        </AnimatePresence>
      </main>
    </div>
  )
}

export default memo(App)
