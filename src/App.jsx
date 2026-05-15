import { useMemo, useState } from 'react'
import Resume from './components/Resume'
import ResumeEditor from './components/ResumeEditor'
import { resume as defaultResume } from './data/resumeData'
import { saveResumeToSession } from './utils/parseResumeData'

const isExportMode = () => new URLSearchParams(window.location.search).get('export') === '1'

const defaultJson = JSON.stringify(defaultResume, null, 2)

function App() {
  const exportMode = isExportMode()
  const [resume, setResume] = useState(defaultResume)

  const initialJson = useMemo(() => defaultJson, [])

  function handleGenerate(data) {
    saveResumeToSession(data)
    setResume(data)
  }

  if (exportMode) {
    return (
      <main className="export-mode min-h-screen bg-white">
        <Resume />
      </main>
    )
  }

  return (
    <main className="flex h-screen overflow-hidden bg-neutral-100">
      <aside className="flex w-[min(100%,420px)] shrink-0 flex-col border-r border-neutral-200 bg-white p-5">
        <ResumeEditor
          initialJson={initialJson}
          onGenerate={handleGenerate}
          resume={resume}
        />
      </aside>

      <section className="flex min-w-0 flex-1 flex-col overflow-y-auto bg-neutral-200 py-8">
        <div className="mx-auto flex justify-center px-4">
          <Resume resume={resume} />
        </div>
      </section>
    </main>
  )
}

export default App
