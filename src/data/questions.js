/**
 * EI Assessment Questions Data
 * 
 * Categories:
 * - Intrapersonal (Q1-4): self-awareness + self-regulation
 * - Interpersonal (Q5-8): empathy + social awareness
 * - Adaptability (Q9-12): flexibility + problem-solving
 * - Stress Management (Q13-16): emotional regulation under pressure
 * - Motivation (Q17-20): self-drive + persistence
 * - Global/Mixed (Q21-25): integrated EI skills
 * - Performance (Q26-28): EI linked to work/task outcomes
 * - Teamwork (Q29-31): EI linked to collaboration
 * - Leadership (Q32-33): EI linked to leading others
 * - Conflict Resolution (Q34-35): EI linked to resolving disputes
 * 
 * Reverse Scoring (🔁): Q7, Q10, Q18, Q20, Q27, Q30, Q34
 * Formula for reverse: 6 - response
 */

// Category weights for scoring
export const categoryWeights = {
  'intrapersonal': 1.3,
  'interpersonal': 1.2,
  'adaptability': 1.1,
  'stress-management': 1.4, // Highest weight
  'motivation': 1.0,
  'global': 1.3,
  'performance': 1.2,
  'teamwork': 1.2,
  'leadership': 1.3,
  'conflict-resolution': 1.3,
}

// Category labels for display
export const categoryLabels = {
  'intrapersonal': 'Intrapersonal',
  'interpersonal': 'Interpersonal',
  'adaptability': 'Adaptability',
  'stress-management': 'Stress Management',
  'motivation': 'Motivation',
  'global': 'Global',
  'performance': 'Performance',
  'teamwork': 'Teamwork',
  'leadership': 'Leadership',
  'conflict-resolution': 'Conflict Resolution',
}

// Category colors for UI theming
export const categoryColors = {
  'intrapersonal': {
    primary: '#805ad5', // Purple
    light: '#b794f4',
  },
  'interpersonal': {
    primary: '#38b2ac', // Teal
    light: '#81e6d9',
  },
  'adaptability': {
    primary: '#ed8936', // Orange
    light: '#fbd38d',
  },
  'stress-management': {
    primary: '#e53e3e', // Red
    light: '#feb2b2',
  },
  'motivation': {
    primary: '#48bb78', // Green
    light: '#9ae6b4',
  },
  'global': {
    primary: '#667eea', // Indigo
    light: '#a3bffa',
  },
  'performance': {
    primary: '#d69e2e', // Yellow/Gold
    light: '#f6e05e',
  },
  'teamwork': {
    primary: '#00b5d8', // Cyan
    light: '#76e4f7',
  },
  'leadership': {
    primary: '#9f7aea', // Violet
    light: '#d6bcfa',
  },
  'conflict-resolution': {
    primary: '#f687b3', // Pink
    light: '#fed7e2',
  },
}

// Standard response options (same for all questions)
// Score 1-5, where 5 is highest EI
export const standardOptions = [
  { text: 'Strongly Disagree', score: 1 },
  { text: 'Disagree', score: 2 },
  { text: 'Neutral', score: 3 },
  { text: 'Agree', score: 4 },
  { text: 'Strongly Agree', score: 5 },
]

// Reverse-scored options (for negative statements)
// Formula: 6 - response
export const reverseOptions = [
  { text: 'Strongly Disagree', score: 5 }, // 6 - 1 = 5
  { text: 'Disagree', score: 4 },          // 6 - 2 = 4
  { text: 'Neutral', score: 3 },           // 6 - 3 = 3
  { text: 'Agree', score: 2 },             // 6 - 4 = 2
  { text: 'Strongly Agree', score: 1 },    // 6 - 5 = 1
]

/**
 * Questions array
 * Each question has:
 * - id: unique identifier
 * - text: the question text
 * - category: one of the 6 categories
 * - isReversed: true if this is a reverse-scored question
 * - options: auto-assigned based on isReversed flag
 */
export const questions = [
  // ========== INTRAPERSONAL (Q1-4) ==========
  {
    id: 'q1',
    text: 'I try to check if my decisions are based on facts and not just how I feel.',
    category: 'intrapersonal',
    isReversed: false,
  },
  {
    id: 'q2',
    text: 'I am not often surprised when others describe my behaviour in a way that doesn\'t match my own self image.',
    category: 'intrapersonal',
    isReversed: false,
  },
  {
    id: 'q3',
    text: 'I am aware of how my thoughts influence my emotions in different situations.',
    category: 'intrapersonal',
    isReversed: false,
  },
  {
    id: 'q4',
    text: 'I can notice when my mood is starting to change during the day.',
    category: 'intrapersonal',
    isReversed: false,
  },

  // ========== INTERPERSONAL (Q5-8) ==========
  {
    id: 'q5',
    text: 'I can understand when someone is not okay even if they don\'t say it directly.',
    category: 'interpersonal',
    isReversed: false,
  },
  {
    id: 'q6',
    text: 'I change the way I talk depending on who I am talking to.',
    category: 'interpersonal',
    isReversed: false,
  },
  {
    id: 'q7',
    text: 'I sometimes interrupt people and bring the conversation back to myself.',
    category: 'interpersonal',
    isReversed: true, // 🔁 Reverse scored
  },
  {
    id: 'q8',
    text: 'I try to understand others before making judgements.',
    category: 'interpersonal',
    isReversed: false,
  },

  // ========== ADAPTABILITY (Q9-12) ==========
  {
    id: 'q9',
    text: 'I am open to change my plans when needed.',
    category: 'adaptability',
    isReversed: false,
  },
  {
    id: 'q10',
    text: 'I feel frustrated when things don\'t go according to me.',
    category: 'adaptability',
    isReversed: true, // 🔁 Reverse scored
  },
  {
    id: 'q11',
    text: 'I can accept constructive criticism without becoming defensive.',
    category: 'adaptability',
    isReversed: false,
  },
  {
    id: 'q12',
    text: 'I know when to let things go instead of arguing.',
    category: 'adaptability',
    isReversed: false,
  },

  // ========== STRESS MANAGEMENT (Q13-16) ==========
  {
    id: 'q13',
    text: 'I stay calm even when pressure is high.',
    category: 'stress-management',
    isReversed: false,
  },
  {
    id: 'q14',
    text: 'I can focus on my work when I feel stressed.',
    category: 'stress-management',
    isReversed: false,
  },
  {
    id: 'q15',
    text: 'I can recover quickly after facing setback or failure.',
    category: 'stress-management',
    isReversed: false,
  },
  {
    id: 'q16',
    text: 'I handle disagreements without losing my temper.',
    category: 'stress-management',
    isReversed: false,
  },

  // ========== MOTIVATION (Q17-20) ==========
  {
    id: 'q17',
    text: 'I stay focused on my goals even if progress is slow.',
    category: 'motivation',
    isReversed: false,
  },
  {
    id: 'q18',
    text: 'I lose interest quickly when I don\'t see quick results.',
    category: 'motivation',
    isReversed: true, // 🔁 Reverse scored
  },
  {
    id: 'q19',
    text: 'I set clear goals for myself and work consistently to achieve them.',
    category: 'motivation',
    isReversed: false,
  },
  {
    id: 'q20',
    text: 'I find it difficult to feel happy for others when I am struggling.',
    category: 'motivation',
    isReversed: true, // 🔁 Reverse scored
  },

  // ========== GLOBAL / MIXED (Q21-25) ==========
  {
    id: 'q21',
    text: 'I feel in control of my reactions rather than feeling like my day is controlled by circumstances.',
    category: 'global',
    isReversed: false,
  },
  {
    id: 'q22',
    text: 'I generally believe that things will work out fine in the end, even when facing a major setback.',
    category: 'global',
    isReversed: false,
  },
  {
    id: 'q23',
    text: 'I don\'t feel a strong internal compulsion to defend an earlier stance even after I realize I was wrong.',
    category: 'global',
    isReversed: false,
  },
  {
    id: 'q24',
    text: 'I can provide critical feedback to others in a way that rarely triggers their defensiveness.',
    category: 'global',
    isReversed: false,
  },
  {
    id: 'q25',
    text: 'I don\'t often feel that I don\'t have much power over my own emotional life.',
    category: 'global',
    isReversed: false,
  },

  // ========== PERFORMANCE (Q26-28) ==========
  {
    id: 'q26',
    text: 'I maintain focus on tasks even when facing emotional distractions.',
    category: 'performance',
    isReversed: false,
  },
  {
    id: 'q27',
    text: 'My emotions negatively impact the quality of my work.',
    category: 'performance',
    isReversed: true, // 🔁 Reverse scored
  },
  {
    id: 'q28',
    text: 'I use my emotional awareness to make better decisions at work.',
    category: 'performance',
    isReversed: false,
  },

  // ========== TEAMWORK (Q29-31) ==========
  {
    id: 'q29',
    text: 'I contribute positively to team morale even during challenging projects.',
    category: 'teamwork',
    isReversed: false,
  },
  {
    id: 'q30',
    text: 'I struggle to collaborate with people whose working styles differ from mine.',
    category: 'teamwork',
    isReversed: true, // 🔁 Reverse scored
  },
  {
    id: 'q31',
    text: 'I help teammates manage their stress and stay motivated.',
    category: 'teamwork',
    isReversed: false,
  },

  // ========== LEADERSHIP (Q32-33) ==========
  {
    id: 'q32',
    text: 'I inspire others by managing my own emotions effectively.',
    category: 'leadership',
    isReversed: false,
  },
  {
    id: 'q33',
    text: 'I adapt my leadership approach based on the emotional needs of my team.',
    category: 'leadership',
    isReversed: false,
  },

  // ========== CONFLICT RESOLUTION (Q34-35) ==========
  {
    id: 'q34',
    text: 'I avoid addressing conflicts because they make me uncomfortable.',
    category: 'conflict-resolution',
    isReversed: true, // 🔁 Reverse scored
  },
  {
    id: 'q35',
    text: 'I can de-escalate tense situations by acknowledging others\' emotions.',
    category: 'conflict-resolution',
    isReversed: false,
  },
].map(q => ({
  ...q,
  options: q.isReversed ? reverseOptions : standardOptions,
}))

/**
 * Get score level interpretation based on weighted score
 * @param {number} weightedScore - The user's weighted score
 * @param {number} maxWeightedScore - Maximum possible weighted score
 * @returns {object} Score level with label and description
 */
export function getScoreLevel(weightedScore, maxWeightedScore) {
  const percentage = (weightedScore / maxWeightedScore) * 100
  
  if (percentage >= 90) {
    return {
      label: 'Exceptional',
      description: 'You demonstrate outstanding emotional intelligence across all dimensions. You have mastered both self-awareness and interpersonal skills.',
    }
  } else if (percentage >= 80) {
    return {
      label: 'Excellent',
      description: 'You demonstrate exceptional emotional intelligence. You have a strong understanding of your emotions and those of others.',
    }
  } else if (percentage >= 70) {
    return {
      label: 'Strong',
      description: 'You have well-developed emotional intelligence. You manage emotions effectively and connect well with others.',
    }
  } else if (percentage >= 60) {
    return {
      label: 'Good',
      description: 'You have solid emotional intelligence foundations. With continued practice, you can further strengthen your EI skills.',
    }
  } else if (percentage >= 50) {
    return {
      label: 'Developing',
      description: 'Your emotional intelligence is developing. Focus on self-awareness and empathy to continue growing.',
    }
  } else if (percentage >= 40) {
    return {
      label: 'Emerging',
      description: 'You are beginning to develop emotional intelligence. Practice mindfulness and active listening to improve.',
    }
  } else {
    return {
      label: 'Foundation',
      description: 'There is significant room for growth in emotional intelligence. Start with basic self-awareness exercises.',
    }
  }
}

/**
 * Calculate max possible weighted score
 * Based on 5 points per question × category weight
 */
export function calculateMaxWeightedScore() {
  return questions.reduce((total, q) => {
    const weight = categoryWeights[q.category] || 1.0
    return total + (5 * weight)
  }, 0)
}

/**
 * Get questions by category
 */
export function getQuestionsByCategory(category) {
  return questions.filter(q => q.category === category)
}

/**
 * Get all reverse-scored question IDs
 */
export function getReverseQuestionIds() {
  return questions.filter(q => q.isReversed).map(q => q.id)
}
