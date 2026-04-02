import { memo, useMemo } from 'react'
import { motion } from 'framer-motion'
import { useQuiz } from '@context/QuizContext'
import { useSound } from '@context/SoundContext'
import { categoryLabels, categoryColors } from '@data/questions'
import { CheckCircle, Circle, AlertCircle, ChevronRight, Send, Layers, Sparkles } from 'lucide-react'

// Define which categories are "dimensions" vs "outcomes"
const dimensionCategories = ['intrapersonal', 'interpersonal', 'adaptability', 'stress-management', 'motivation', 'global']
const outcomeCategories = ['performance', 'teamwork', 'leadership', 'conflict-resolution']

/**
 * Review screen - allows users to review and modify answers before final submission
 */
function ReviewSection() {
  const { 
    questions, 
    answers, 
    answeredCount,
    totalQuestions,
    allQuestionsAnswered,
    unansweredQuestions,
    goToQuestion,
    submitQuiz,
  } = useQuiz()
  
  const { playSound } = useSound()
  
  const handleGoToQuestion = (index) => {
    playSound('click')
    goToQuestion(index)
  }
  
  const handleSubmit = () => {
    playSound('success')
    submitQuiz()
  }
  
  // Group questions by category
  const groupedQuestions = questions.reduce((acc, question, index) => {
    const category = question.category
    if (!acc[category]) {
      acc[category] = []
    }
    acc[category].push({ ...question, index })
    return acc
  }, {})
  
  // Separate dimensions and outcomes
  const dimensionGroups = useMemo(() => 
    Object.entries(groupedQuestions).filter(([category]) => dimensionCategories.includes(category)),
    [groupedQuestions]
  )
  
  const outcomeGroups = useMemo(() => 
    Object.entries(groupedQuestions).filter(([category]) => outcomeCategories.includes(category)),
    [groupedQuestions]
  )
  
  // Render a category group
  const renderCategoryGroup = ([category, categoryQuestions], categoryIndex, baseDelay = 0.1) => {
    const color = categoryColors[category]
    const answeredInCategory = categoryQuestions.filter(q => answers[q.id]).length
    
    return (
      <motion.div
        key={category}
        className="glass rounded-2xl overflow-hidden"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: baseDelay + categoryIndex * 0.05 }}
      >
        {/* Category header */}
        <div 
          className="px-4 py-3 flex items-center justify-between"
          style={{ 
            background: `linear-gradient(90deg, ${color.primary}20, transparent)`,
            borderBottom: `1px solid ${color.primary}30`,
          }}
        >
          <span 
            className="font-medium"
            style={{ color: color.primary }}
          >
            {categoryLabels[category]}
          </span>
          <span className="text-text-muted text-sm">
            {answeredInCategory}/{categoryQuestions.length}
          </span>
        </div>
        
        {/* Questions list */}
        <div className="divide-y divide-white/5">
          {categoryQuestions.map((question) => {
            const isAnswered = !!answers[question.id]
            const answer = answers[question.id]
            
            return (
              <motion.button
                key={question.id}
                onClick={() => handleGoToQuestion(question.index)}
                className="w-full px-4 py-3 flex items-center gap-3 text-left
                           hover:bg-white/5 transition-colors group"
                whileHover={{ x: 4 }}
                whileTap={{ scale: 0.98 }}
              >
                {/* Status icon */}
                {isAnswered ? (
                  <CheckCircle 
                    className="w-5 h-5 shrink-0" 
                    style={{ color: color.primary }}
                  />
                ) : (
                  <Circle className="w-5 h-5 text-text-muted shrink-0" />
                )}
                
                {/* Question text */}
                <div className="flex-grow min-w-0">
                  <p className={`text-sm truncate ${isAnswered ? 'text-text-primary' : 'text-text-secondary'}`}>
                    {question.text}
                  </p>
                  {isAnswered && (
                    <p className="text-xs text-text-muted mt-0.5">
                      Answer: {answer.answer}
                    </p>
                  )}
                </div>
                
                {/* Arrow */}
                <ChevronRight className="w-4 h-4 text-text-muted shrink-0 
                                          group-hover:text-text-primary transition-colors" />
              </motion.button>
            )
          })}
        </div>
      </motion.div>
    )
  }
  
  return (
    <motion.div 
      className="min-h-screen flex flex-col items-center px-4 py-12 relative z-10"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0, scale: 0.95 }}
      transition={{ duration: 0.5 }}
    >
      <div className="w-full max-w-2xl">
        {/* Header */}
        <motion.div
          className="text-center mb-8"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
        >
          <h1 className="text-3xl md:text-4xl font-bold mb-2 text-gradient">
            Review Your Answers
          </h1>
          <p className="text-text-secondary">
            {answeredCount} of {totalQuestions} questions answered
          </p>
        </motion.div>
        
        {/* Warning for unanswered questions */}
        {!allQuestionsAnswered && (
          <motion.div
            className="mb-6 p-4 rounded-2xl glass border border-secondary/30 flex items-start gap-3"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
          >
            <AlertCircle className="w-5 h-5 text-secondary shrink-0 mt-0.5" />
            <div>
              <p className="text-text-primary font-medium">
                You have {unansweredQuestions.length} unanswered question{unansweredQuestions.length > 1 ? 's' : ''}
              </p>
              <p className="text-text-secondary text-sm">
                Click on any question below to answer it
              </p>
            </div>
          </motion.div>
        )}
        
        {/* Questions by category - EI Dimensions */}
        <motion.div
          className="mb-4"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.2 }}
        >
          <div className="flex items-center gap-2 mb-4 px-1">
            <Layers className="w-5 h-5 text-primary" />
            <h2 className="text-lg font-semibold text-text-primary">EI Dimensions</h2>
            <span className="text-text-muted text-sm ml-auto">Core emotional intelligence skills</span>
          </div>
          <div className="space-y-4">
            {dimensionGroups.map((group, index) => renderCategoryGroup(group, index, 0.1))}
          </div>
        </motion.div>
        
        {/* Questions by category - EI Outcomes */}
        <motion.div
          className="mb-8"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.4 }}
        >
          <div className="flex items-center gap-2 mb-4 px-1">
            <Sparkles className="w-5 h-5 text-accent" />
            <h2 className="text-lg font-semibold text-text-primary">EI in Action</h2>
            <span className="text-text-muted text-sm ml-auto">Real-world applications</span>
          </div>
          <div className="space-y-4">
            {outcomeGroups.map((group, index) => renderCategoryGroup(group, index, 0.5))}
          </div>
        </motion.div>
        
        {/* Submit button */}
        <motion.div
          className="flex justify-center"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
        >
          <motion.button
            onClick={handleSubmit}
            disabled={!allQuestionsAnswered}
            className={`
              group relative px-10 py-4 rounded-full font-semibold text-lg
              flex items-center gap-3 shadow-lg overflow-hidden
              transition-all duration-300
              ${allQuestionsAnswered 
                ? 'bg-gradient-to-r from-primary via-tertiary to-accent text-white hover:shadow-[0_0_40px_rgba(255,107,157,0.4)]'
                : 'glass text-text-muted cursor-not-allowed'
              }
            `}
            whileHover={allQuestionsAnswered ? { scale: 1.05 } : {}}
            whileTap={allQuestionsAnswered ? { scale: 0.98 } : {}}
          >
            {allQuestionsAnswered && (
              <span 
                className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent
                           translate-x-[-200%] group-hover:translate-x-[200%] transition-transform duration-700"
              />
            )}
            <Send className="w-5 h-5" />
            <span className="relative z-10">
              {allQuestionsAnswered ? 'See My Results' : 'Answer All Questions First'}
            </span>
          </motion.button>
        </motion.div>
        
        {/* Completion encouragement */}
        {allQuestionsAnswered && (
          <motion.p
            className="text-center text-text-muted text-sm mt-4"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.6 }}
          >
            All questions answered! Ready to see your EI profile.
          </motion.p>
        )}
      </div>
    </motion.div>
  )
}

export default memo(ReviewSection)
