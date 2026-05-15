import { useState } from 'react'
import { apiUrl, isDesktopApp } from '../utils/api'
import { saveResumeToSession } from '../utils/parseResumeData'

export default function DownloadButton({ resume, filename = 'Resume.pdf', downloadPath }) {
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)
  const [success, setSuccess] = useState(null)

  async function handleDownload() {
    if (!resume) {
      setError('Generate the resume before downloading')
      return
    }

    if (!downloadPath) {
      setError('Select a download folder first')
      return
    }

    setLoading(true)
    setError(null)
    setSuccess(null)

    try {
      saveResumeToSession(resume)

      const response = await fetch(apiUrl('/api/save-resume'), {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          base_path: downloadPath,
          resume,
          filename,
        }),
      })

      if (!response.ok) {
        const detail = await response.json().catch(() => null)
        throw new Error(detail?.detail ?? 'Download failed')
      }

      const data = await response.json()
      setSuccess(`Saved to ${data.relative_path}`)
    } catch (err) {
      setError(
        err.message?.includes('Failed to fetch')
          ? isDesktopApp()
            ? 'PDF service unavailable. Restart the app.'
            : 'PDF server unavailable. Run: npm run pdf-server'
          : err.message || 'Download failed',
      )
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="flex flex-col gap-2">
      <button
        type="button"
        onClick={handleDownload}
        disabled={loading || !downloadPath}
        className="w-full rounded-md border border-neutral-300 bg-white px-4 py-2.5 text-sm font-medium text-neutral-900 transition hover:bg-neutral-50 disabled:cursor-not-allowed disabled:opacity-60"
      >
        {loading ? 'Generating PDF…' : 'Download PDF'}
      </button>
      {success && <p className="text-sm text-green-700">{success}</p>}
      {error && <p className="text-sm text-red-600">{error}</p>}
    </div>
  )
}
