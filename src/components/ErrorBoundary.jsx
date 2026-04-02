import { Component } from 'react'
import { motion } from 'framer-motion'
import { AlertTriangle, RefreshCcw } from 'lucide-react'

/**
 * Error Boundary component to catch and handle React errors gracefully
 */
class ErrorBoundary extends Component {
  constructor(props) {
    super(props)
    this.state = { hasError: false, error: null, errorInfo: null }
  }

  static getDerivedStateFromError(error) {
    return { hasError: true, error }
  }

  componentDidCatch(error, errorInfo) {
    this.setState({ errorInfo })
    // Log error to console in development
    if (import.meta.env.DEV) {
      console.error('ErrorBoundary caught an error:', error, errorInfo)
    }
  }

  handleReset = () => {
    // Clear localStorage to reset quiz state
    try {
      localStorage.removeItem('ei-quiz-progress')
    } catch (e) {
      // Ignore storage errors
    }
    this.setState({ hasError: false, error: null, errorInfo: null })
    window.location.reload()
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen flex items-center justify-center px-4 bg-bg-primary">
          <motion.div 
            className="max-w-md w-full glass-strong rounded-3xl p-8 text-center"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
          >
            <motion.div
              className="w-16 h-16 mx-auto mb-6 rounded-full bg-red-500/20 flex items-center justify-center"
              animate={{ 
                boxShadow: [
                  '0 0 20px rgba(239, 68, 68, 0.2)',
                  '0 0 40px rgba(239, 68, 68, 0.4)',
                  '0 0 20px rgba(239, 68, 68, 0.2)',
                ],
              }}
              transition={{ duration: 2, repeat: Infinity }}
            >
              <AlertTriangle className="w-8 h-8 text-red-500" />
            </motion.div>
            
            <h1 className="text-2xl font-bold text-text-primary mb-2">
              Something went wrong
            </h1>
            <p className="text-text-secondary mb-6">
              We encountered an unexpected error. Don't worry, your progress may be saved.
            </p>
            
            {import.meta.env.DEV && this.state.error && (
              <details className="text-left mb-6 p-4 bg-bg-elevated rounded-xl text-xs">
                <summary className="cursor-pointer text-text-muted mb-2">
                  Error details (dev only)
                </summary>
                <pre className="overflow-auto text-red-400">
                  {this.state.error.toString()}
                  {this.state.errorInfo?.componentStack}
                </pre>
              </details>
            )}
            
            <motion.button
              onClick={this.handleReset}
              className="px-6 py-3 rounded-full font-semibold
                         bg-gradient-to-r from-primary via-tertiary to-accent
                         text-white shadow-lg flex items-center justify-center gap-2 mx-auto
                         hover:shadow-[0_0_30px_rgba(255,107,157,0.4)]
                         transition-shadow duration-300"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.98 }}
            >
              <RefreshCcw className="w-5 h-5" />
              Reload App
            </motion.button>
          </motion.div>
        </div>
      )
    }

    return this.props.children
  }
}

export default ErrorBoundary
