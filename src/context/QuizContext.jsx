import { createContext, useContext, useReducer, useCallback, useMemo, useEffect } from 'react'
import { questions as allQuestions, categoryWeights, calculateMaxWeightedScore } from '@data/questions'
import { shuffleArray } from '@utils/shuffle'

const QuizContext = createContext(null)

const STORAGE_KEY = 'ei-quiz-progress'

const QUIZ_STATES = {
  INTRO: 'intro',
  QUIZ: 'quiz',
  REVIEW: 'review',
  RESULTS: 'results',
}

const initialState = {
  status: QUIZ_STATES.INTRO,
  questions: [],
  currentIndex: 0,
  answers: {},
  startTime: null,
  endTime: null,
}

/**
 * Safely get data from localStorage
 */
function loadFromStorage() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY)
    if (saved) {
      const parsed = JSON.parse(saved)
      // Validate saved state has required fields
      if (parsed.questions?.length > 0 && parsed.status) {
        return parsed
      }
    }
  } catch (e) {
    console.warn('Failed to load quiz progress from localStorage:', e)
  }
  return null
}

/**
 * Safely save data to localStorage
 */
function saveToStorage(state) {
  try {
    // Only save in-progress quizzes (not intro or results)
    if (state.status === QUIZ_STATES.QUIZ || state.status === QUIZ_STATES.REVIEW) {
      localStorage.setItem(STORAGE_KEY, JSON.stringify({
        status: state.status,
        questions: state.questions,
        currentIndex: state.currentIndex,
        answers: state.answers,
        startTime: state.startTime,
        endTime: state.endTime,
      }))
    } else {
      // Clear storage when quiz is complete or reset
      localStorage.removeItem(STORAGE_KEY)
    }
  } catch (e) {
    console.warn('Failed to save quiz progress to localStorage:', e)
  }
}

/**
 * Clear saved progress from storage
 */
function clearStorage() {
  try {
    localStorage.removeItem(STORAGE_KEY)
  } catch (e) {
    console.warn('Failed to clear localStorage:', e)
  }
}

function quizReducer(state, action) {
  switch (action.type) {
    case 'RESTORE_STATE': {
      return {
        ...state,
        ...action.payload,
      }
    }
    
    case 'START_QUIZ': {
      const shuffled = shuffleArray([...allQuestions])
      return {
        ...state,
        status: QUIZ_STATES.QUIZ,
        questions: shuffled,
        currentIndex: 0,
        answers: {},
        startTime: Date.now(),
        endTime: null,
      }
    }
    
    case 'ANSWER_QUESTION': {
      const { questionId, answer, score } = action.payload
      const newAnswers = {
        ...state.answers,
        [questionId]: { answer, score },
      }
      return {
        ...state,
        answers: newAnswers,
      }
    }
    
    case 'NEXT_QUESTION': {
      const nextIndex = state.currentIndex + 1
      if (nextIndex >= state.questions.length) {
        // Go to review instead of results
        return {
          ...state,
          status: QUIZ_STATES.REVIEW,
          endTime: Date.now(),
        }
      }
      return {
        ...state,
        currentIndex: nextIndex,
      }
    }
    
    case 'PREVIOUS_QUESTION': {
      return {
        ...state,
        currentIndex: Math.max(0, state.currentIndex - 1),
      }
    }
    
    case 'GO_TO_QUESTION': {
      return {
        ...state,
        status: QUIZ_STATES.QUIZ,
        currentIndex: Math.min(Math.max(0, action.payload), state.questions.length - 1),
      }
    }
    
    case 'GO_TO_REVIEW': {
      return {
        ...state,
        status: QUIZ_STATES.REVIEW,
        endTime: state.endTime || Date.now(),
      }
    }
    
    case 'SUBMIT_QUIZ': {
      return {
        ...state,
        status: QUIZ_STATES.RESULTS,
        endTime: state.endTime || Date.now(),
      }
    }
    
    case 'RESTART_QUIZ': {
      clearStorage()
      return initialState
    }
    
    default:
      return state
  }
}

export function QuizProvider({ children }) {
  const [state, dispatch] = useReducer(quizReducer, initialState)
  
  // Restore saved progress on mount
  useEffect(() => {
    const savedState = loadFromStorage()
    if (savedState) {
      dispatch({ type: 'RESTORE_STATE', payload: savedState })
    }
  }, [])
  
  // Save progress whenever state changes
  useEffect(() => {
    saveToStorage(state)
  }, [state])
  
  const startQuiz = useCallback(() => {
    dispatch({ type: 'START_QUIZ' })
  }, [])
  
  const answerQuestion = useCallback((questionId, answer, score) => {
    dispatch({ type: 'ANSWER_QUESTION', payload: { questionId, answer, score } })
  }, [])
  
  const nextQuestion = useCallback(() => {
    dispatch({ type: 'NEXT_QUESTION' })
  }, [])
  
  const previousQuestion = useCallback(() => {
    dispatch({ type: 'PREVIOUS_QUESTION' })
  }, [])
  
  const goToQuestion = useCallback((index) => {
    dispatch({ type: 'GO_TO_QUESTION', payload: index })
  }, [])
  
  const goToReview = useCallback(() => {
    dispatch({ type: 'GO_TO_REVIEW' })
  }, [])
  
  const submitQuiz = useCallback(() => {
    dispatch({ type: 'SUBMIT_QUIZ' })
  }, [])
  
  const restartQuiz = useCallback(() => {
    dispatch({ type: 'RESTART_QUIZ' })
  }, [])
  
  // Check if there's saved progress to resume
  const hasSavedProgress = useMemo(() => {
    const saved = loadFromStorage()
    return saved !== null && (saved.status === QUIZ_STATES.QUIZ || saved.status === QUIZ_STATES.REVIEW)
  }, [])
  
  const currentQuestion = useMemo(() => {
    return state.questions[state.currentIndex] || null
  }, [state.questions, state.currentIndex])
  
  const progress = useMemo(() => {
    if (state.questions.length === 0) return 0
    return ((state.currentIndex + 1) / state.questions.length) * 100
  }, [state.currentIndex, state.questions.length])
  
  // Raw total score (without weights)
  const totalScore = useMemo(() => {
    return Object.values(state.answers).reduce((sum, { score }) => sum + score, 0)
  }, [state.answers])
  
  // Weighted score calculation
  const weightedScore = useMemo(() => {
    let total = 0
    state.questions.forEach((question) => {
      const answer = state.answers[question.id]
      if (answer) {
        const weight = categoryWeights[question.category] || 1.0
        total += answer.score * weight
      }
    })
    return Math.round(total * 10) / 10 // Round to 1 decimal
  }, [state.questions, state.answers])
  
  // Max possible raw score
  const maxPossibleScore = useMemo(() => {
    return state.questions.length * 5 // 5 points per question
  }, [state.questions.length])
  
  // Max possible weighted score
  const maxWeightedScore = useMemo(() => {
    if (state.questions.length === 0) return calculateMaxWeightedScore()
    return state.questions.reduce((total, q) => {
      const weight = categoryWeights[q.category] || 1.0
      return total + (5 * weight)
    }, 0)
  }, [state.questions])
  
  const allQuestionsAnswered = useMemo(() => {
    return Object.keys(state.answers).length === state.questions.length
  }, [state.answers, state.questions.length])
  
  const unansweredQuestions = useMemo(() => {
    return state.questions
      .map((q, index) => ({ ...q, index }))
      .filter((q) => !state.answers[q.id])
  }, [state.questions, state.answers])
  
  const value = useMemo(() => ({
    // State
    status: state.status,
    questions: state.questions,
    currentIndex: state.currentIndex,
    answers: state.answers,
    startTime: state.startTime,
    endTime: state.endTime,
    currentQuestion,
    progress,
    totalScore,
    weightedScore,
    maxPossibleScore,
    maxWeightedScore,
    totalQuestions: state.questions.length,
    answeredCount: Object.keys(state.answers).length,
    allQuestionsAnswered,
    unansweredQuestions,
    hasSavedProgress,
    
    // Actions
    startQuiz,
    answerQuestion,
    nextQuestion,
    previousQuestion,
    goToQuestion,
    goToReview,
    submitQuiz,
    restartQuiz,
    
    // Constants
    QUIZ_STATES,
  }), [
    state,
    currentQuestion,
    progress,
    totalScore,
    weightedScore,
    maxPossibleScore,
    maxWeightedScore,
    allQuestionsAnswered,
    unansweredQuestions,
    hasSavedProgress,
    startQuiz,
    answerQuestion,
    nextQuestion,
    previousQuestion,
    goToQuestion,
    goToReview,
    submitQuiz,
    restartQuiz,
  ])
  
  return (
    <QuizContext.Provider value={value}>
      {children}
    </QuizContext.Provider>
  )
}

export function useQuiz() {
  const context = useContext(QuizContext)
  if (!context) {
    throw new Error('useQuiz must be used within a QuizProvider')
  }
  return context
}

export { QUIZ_STATES }
