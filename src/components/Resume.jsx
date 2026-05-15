import { useMemo } from 'react'
import { resume as defaultResume } from '../data/resumeData'
import { loadResumeFromSession } from '../utils/parseResumeData'
import { buildResumeBlocks } from '../utils/buildResumeBlocks'
import { useResumePagination } from '../hooks/useResumePagination'
import ResumeBlock from './ResumeBlock'
import { getResumeBlockClassName } from '../utils/resumeBlockClass'
import '../styles/resume.css'

function MeasureLayer({ blocks }) {
  return (
    <div id="resume-measure-root" className="resume-measure" aria-hidden="true">
      {blocks.map((block) => (
        <div key={block.id} data-block-id={block.id} className={getResumeBlockClassName(block)}>
          <ResumeBlock block={block} />
        </div>
      ))}
    </div>
  )
}

export default function Resume({ resume: resumeProp }) {
  const resume = resumeProp ?? loadResumeFromSession() ?? defaultResume
  const blocks = useMemo(() => buildResumeBlocks(resume), [resume])
  const pages = useResumePagination(blocks)

  return (
    <div
      className="resume-document"
      data-resume-ready={pages ? 'true' : undefined}
    >
      <MeasureLayer blocks={blocks} />

      {pages?.map((pageBlocks, pageIndex) => (
        <div key={pageIndex} className="resume-page shadow-lg print:shadow-none">
          <div className="resume-page-content">
            {pageBlocks.map((block) => (
              <div key={block.id} className={getResumeBlockClassName(block)}>
                <ResumeBlock block={block} />
              </div>
            ))}
          </div>
        </div>
      ))}
    </div>
  )
}
