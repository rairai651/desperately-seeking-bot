import { useCallback, useEffect, useMemo, useState } from 'react'
import { Link, useLocation } from 'react-router-dom'

const categories = [
  'Technical Issue',
  'Account & Access',
  'Contest Related',
  'Content & Information',
  'Other',
]

const REVIEW_NOTICE =
  'Our team will review your submission manually and provide you with the final result. The AI-generated response is an initial analysis and should not be considered the final decision.'

function getSubmittedProblem(locationState) {
  const fromRoute =
    locationState?.problem ||
    locationState?.submission ||
    locationState?.formData ||
    locationState

  if (fromRoute && typeof fromRoute === 'object' && (fromRoute.title || fromRoute.description)) {
    return {
      name: fromRoute.name || fromRoute.userName || '',
      email: fromRoute.email || '',
      title: fromRoute.title || fromRoute.problemTitle || '',
      category: fromRoute.category || fromRoute.problemCategory || 'Other',
      description: fromRoute.description || fromRoute.problemDescription || '',
    }
  }

  // Supports a submission saved by another page without requiring changes here.
  for (const key of ['submittedProblem', 'problemSubmission', 'problemData']) {
    try {
      const saved = sessionStorage.getItem(key)
      if (!saved) continue
      const parsed = JSON.parse(saved)
      if (parsed && (parsed.title || parsed.description)) {
        return {
