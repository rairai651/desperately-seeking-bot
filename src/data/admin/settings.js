export const AI_MODELS = [
  { value: 'gemini-2.0-flash', label: 'Gemini 2.0 Flash', provider: 'Google' },
  { value: 'llama-3.3-70b', label: 'Llama 3.3 70B', provider: 'Groq' },
  { value: 'gpt-4o-mini', label: 'GPT-4o mini', provider: 'OpenRouter' },
]

export const TONES = [
  { value: 'friendly', label: 'Friendly and plain' },
  { value: 'formal', label: 'Formal' },
  { value: 'concise', label: 'Short and direct' },
]

export const TIMEZONES = [
  { value: 'Asia/Dhaka', label: 'Dhaka (GMT+6)' },
  { value: 'Asia/Kolkata', label: 'Kolkata (GMT+5:30)' },
  { value: 'UTC', label: 'UTC' },
]

export const defaultSettings = {
  profile: { name: 'Sombit M.', email: 'sombit@dsb.team', timezone: 'Asia/Dhaka' },
  notifications: {
    newSubmission: true,
    aiFailure: true,
    assignedToMe: true,
    dailyDigest: false,
  },
  ai: {
    autoAnalyse: true,
    model: 'gemini-2.0-flash',
    minConfidence: 'medium',
    tone: 'friendly',
    reviewNotice: true,
  },
}
