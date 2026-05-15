import { useEffect, useState } from 'react'
import { parseResumeJson } from '../utils/parseResumeData'
import DownloadButton from './DownloadButton'
import FolderPicker, { loadDownloadPath } from './FolderPicker'

export default function ResumeEditor({ initialJson, onGenerate, resume }) {
  const [jsonText, setJsonText] = useState(initialJson)
  const [error, setError] = useState(null)
  const [downloadPath, setDownloadPath] = useState('')
  const [folderError, setFolderError] = useState(null)

  useEffect(() => {
    setDownloadPath(loadDownloadPath())
  }, [])

  function handleGenerate() {
    try {
      const data = parseResumeJson(jsonText)
      setError(null)
      onGenerate(data)
    } catch (err) {
      setError(err.message)
    }
  }

  const filename = `${(resume?.name ?? 'resume').replace(/\s+/g, '_')}_Resume.pdf`

  return (
    <div className="flex h-full min-h-0 flex-col">
      <div className="mb-4">
        <h1 className="text-lg font-semibold text-neutral-900">Resume JSON</h1>
        <p className="mt-1 text-sm text-neutral-500">
          Paste or edit your resume data, then click Generate.
        </p>
      </div>

      <textarea
        value={jsonText}
        onChange={(e) => setJsonText(e.target.value)}
        spellCheck={false}
        className="min-h-0 flex-1 resize-none rounded-lg border border-neutral-300 bg-neutral-50 p-3 font-mono text-xs leading-relaxed text-neutral-800 outline-none focus:border-neutral-500 focus:ring-1 focus:ring-neutral-500"
        aria-label="Resume JSON"
      />

      {error && (
        <p className="mt-3 shrink-0 text-sm text-red-600" role="alert">
          {error}
        </p>
      )}

      <div className="mt-4 flex shrink-0 flex-col gap-3">
        <FolderPicker
          downloadPath={downloadPath}
          onSelect={setDownloadPath}
          error={folderError}
          onError={setFolderError}
        />
        <button
          type="button"
          onClick={handleGenerate}
          className="w-full rounded-md bg-neutral-900 px-4 py-2.5 text-sm font-medium text-white transition hover:bg-neutral-800"
        >
          Generate
        </button>
        <DownloadButton resume={resume} filename={filename} downloadPath={downloadPath} />
      </div>
    </div>
  )
}
