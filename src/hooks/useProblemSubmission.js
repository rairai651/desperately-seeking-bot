import { useState } from 'react'

export function useProblemSubmission() {
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)
  const [result, setResult] = useState(null)

  return { loading, error, result, setLoading, setError, setResult }
}
