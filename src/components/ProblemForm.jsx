
import { useEffect, useRef, useState } from 'react'
import { submitProblemToApi } from '../services/api'

const initialForm = {
  name: '',
  email: '',
  category: '',
  title: '',
  description: '',
}

const categories = [
  'Technical Issue',
  'Account & Access',
  'Contest Related',
  'Content & Information',
  'Other',
]

export default function ProblemForm() {
  const [form, setForm] = useState(initialForm)
  const [file, setFile] = useState(null)
  const [preview, setPreview] = useState('')
  const [dragging, setDragging] = useState(false)
  const [loading, setLoading] = useState(false)
  const [success, setSuccess] = useState(false)
  const [error, setError] = useState('')
  const fileInputRef = useRef(null)

  useEffect(() => {
    if (!file) {
      setPreview('')
      return
    }

    const objectUrl = URL.createObjectURL(file)
    setPreview(objectUrl)

    return () => URL.revokeObjectURL(objectUrl)
  }, [file])

  const updateField = (event) => {
    const { name, value } = event.target
    setForm((previous) => ({ ...previous, [name]: value }))
    setError('')
  }

  const handleFile = (selectedFile) => {
    if (!selectedFile) return

    const allowedTypes = ['image/png', 'image/jpeg', 'image/webp']

    if (!allowedTypes.includes(selectedFile.type)) {
      setError('Please upload a PNG, JPG or WEBP image.')
      return
    }

    if (selectedFile.size > 5 * 1024 * 1024) {
      setError('Image size must be 5 MB or less.')
      return
    }

    setFile(selectedFile)
    setError('')
  }

  const removeFile = () => {
    setFile(null)
    if (fileInputRef.current) fileInputRef.current.value = ''
  }

  const handleSubmit = async (event) => {
    event.preventDefault()
    setError('')

    if (!form.name.trim()) {
      setError('Please enter your name.')
      return
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
      setError('Please enter a valid email address.')
      return
    }

    if (!form.category) {
      setError('Please select a problem category.')
      return
    }

    if (form.title.trim().length < 5) {
      setError('Your problem title should be at least 5 characters.')
      return
    }

    if (form.description.trim().length < 20) {
      setError('Please describe the problem in at least 20 characters.')
      return
    }

    setLoading(true)

    try {
      await submitProblemToApi({
        ...form,
        evidence: file,
      })

      setSuccess(true)
      setForm(initialForm)
      setFile(null)

      if (fileInputRef.current) fileInputRef.current.value = ''
    } catch (err) {
      setError(err?.message || 'Something went wrong. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  const resetForm = () => {
    setForm(initialForm)
    setFile(null)
    setSuccess(false)
    setError('')
    if (fileInputRef.current) fileInputRef.current.value = ''
  }

  if (success) {
    return (
      <div className="success-panel">
        <div className="success-symbol">✓</div>
        <span className="form-eyebrow">SUBMISSION RECEIVED</span>
        <h3>Thank you for speaking up.</h3>
        <p>
          Your report has been submitted through this demo interface.
          Backend storage and review tracking still need to be connected.
        </p>
        <button type="button" onClick={resetForm} className="submit-button">
          Submit another problem <span>↗</span>
        </button>
      </div>
    )
  }

  return (
    <form className="problem-form" onSubmit={handleSubmit}>
      <div className="fields-grid">
        <label className="field-group">
          <span className="field-label">YOUR NAME <i>*</i></span>
          <input
            type="text"
            name="name"
            value={form.name}
            onChange={updateField}
            placeholder="Enter your name"
            autoComplete="name"
            required
          />
        </label>

        <label className="field-group">
          <span className="field-label">EMAIL ADDRESS <i>*</i></span>
          <input
            type="email"
            name="email"
            value={form.email}
            onChange={updateField}
            placeholder="you@example.com"
            autoComplete="email"
            required
          />
        </label>

        <label className="field-group">
          <span className="field-label">PROBLEM CATEGORY <i>*</i></span>
          <select
            name="category"
            value={form.category}
            onChange={updateField}
            required
          >
            <option value="">Choose a category</option>
            {categories.map((category) => (
              <option key={category} value={category}>{category}</option>
            ))}
          </select>
        </label>

        <label className="field-group">
          <span className="field-label">PROBLEM TITLE <i>*</i></span>
          <input
            type="text"
            name="title"
            value={form.title}
            onChange={updateField}
            placeholder="Give your problem a title"
            maxLength={100}
            required
          />
        </label>
      </div>

      <label className="field-group description-field">
        <span className="field-label">DETAILED DESCRIPTION <i>*</i></span>
        <textarea
          name="description"
          value={form.description}
          onChange={updateField}
          placeholder="Tell us what happened, what you expected, and what went wrong..."
          maxLength={1000}
          required
        />
        <span className="character-count">
          {form.description.length} / 1000
        </span>
      </label>

      <div className="upload-section">
        <div className="upload-heading">
          <span className="field-label">ATTACH AN IMAGE</span>
          <span className="optional-label">OPTIONAL · MAX 5 MB</span>
        </div>

        <input
          ref={fileInputRef}
          type="file"
          accept="image/png,image/jpeg,image/webp"
          className="hidden"
          onChange={(event) => handleFile(event.target.files?.[0])}
        />

        {file ? (
          <div className="file-preview">
            {preview && <img src={preview} alt="Selected evidence preview" />}
            <div className="file-info">
              <strong>{file.name}</strong>
              <span>{(file.size / 1024 / 1024).toFixed(2)} MB</span>
            </div>
            <button type="button" onClick={removeFile} className="remove-file">
              Remove
            </button>
          </div>
        ) : (
          <button
            type="button"
            className={`upload-dropzone ${dragging ? 'upload-dragging' : ''}`}
            onClick={() => fileInputRef.current?.click()}
            onDragOver={(event) => {
              event.preventDefault()
              setDragging(true)
            }}
            onDragLeave={() => setDragging(false)}
            onDrop={(event) => {
              event.preventDefault()
              setDragging(false)
              handleFile(event.dataTransfer.files?.[0])
            }}
          >
            <span className="upload-icon">↑</span>
            <span className="upload-copy">
              <strong>Choose a file</strong> or drag it here
              <small>PNG, JPG or WEBP</small>
            </span>
            <span className="upload-browse">Browse</span>
          </button>
        )}
      </div>

      {error && (
        <p className="form-error" role="alert">
          <span>!</span> {error}
        </p>
      )}

      <div className="form-actions">
        <button
          type="button"
          className="cancel-button"
          onClick={resetForm}
          disabled={loading}
        >
          Clear form
        </button>

        <button type="submit" className="submit-button" disabled={loading}>
          {loading ? 'Submitting...' : 'Submit problem'}
          {!loading && <span>↗</span>}
        </button>
      </div>

      <p className="form-footnote">
        <span>✳</span> Fields marked with * are required.
      </p>
    </form>
  )
}
