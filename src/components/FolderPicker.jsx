import { apiUrl, isDesktopApp } from '../utils/api'

const STORAGE_KEY = 'resume-download-path'

export function loadDownloadPath() {
  try {
    return localStorage.getItem(STORAGE_KEY) || ''
  } catch {
    return ''
  }
}

export function saveDownloadPath(path) {
  try {
    localStorage.setItem(STORAGE_KEY, path)
  } catch {
    /* ignore */
  }
}

export default function FolderPicker({ downloadPath, onSelect, error, onError }) {
  async function handleBrowse() {
    onError?.(null)

    try {
      const response = await fetch(apiUrl('/api/pick-folder'), { method: 'POST' })
      if (!response.ok) {
        const detail = await response.json().catch(() => null)
        if (response.status === 404) {
          throw new Error(
            isDesktopApp()
              ? 'PDF service not ready. Restart the app.'
              : 'PDF server outdated. Stop it and run: npm run pdf-server',
          )
        }
        throw new Error(detail?.detail ?? 'Could not select folder')
      }

      const { path } = await response.json()
      saveDownloadPath(path)
      onSelect(path)
    } catch (err) {
      if (err?.name === 'AbortError') return
      onError?.(
        err.message?.includes('Failed to fetch')
          ? isDesktopApp()
            ? 'PDF service unavailable. Restart the app.'
            : 'PDF server unavailable. Run: npm run pdf-server'
          : err.message || 'Could not select folder',
      )
    }
  }

  return (
    <div className="flex flex-col gap-1.5">
      <label className="text-sm font-medium text-neutral-700">Download folder</label>
      <div className="flex gap-2">
        <input
          type="text"
          readOnly
          value={downloadPath}
          placeholder="No folder selected"
          className="min-w-0 flex-1 rounded-md border border-neutral-300 bg-neutral-50 px-3 py-2 text-sm text-neutral-800 outline-none"
        />
        <button
          type="button"
          onClick={handleBrowse}
          className="shrink-0 rounded-md border border-neutral-300 bg-white px-3 py-2 text-sm font-medium text-neutral-900 transition hover:bg-neutral-50"
        >
          Browse...
        </button>
      </div>
      {error && <p className="text-sm text-red-600">{error}</p>}
    </div>
  )
}
