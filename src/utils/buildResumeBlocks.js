export function normalizeBullet(bullet) {
  if (typeof bullet === 'string') return bullet
  if (Array.isArray(bullet)) return bullet.map((part) => part.text ?? '').join('')
  return String(bullet)
}

export function buildResumeBlocks(resume) {
  const blocks = []
  let n = 0
  const add = (type, data) => {
    blocks.push({ id: `block-${n++}`, type, data })
  }

  add('header', {
    name: resume.name,
    title: resume.title,
    contact: resume.contact,
  })
  add('section-title', { text: 'Professional Summary' })
  add('summary', { text: resume.summary })
  add('section-title', { text: 'Skills' })
  resume.skills.forEach((skill) => add('skill', skill))
  add('section-title', { text: 'Work History' })

  resume.experience.forEach((job, index) => {
    add('job-header', { job, spacingBefore: index > 0 })
    job.bullets.forEach((bullet) => add('job-bullet', { text: normalizeBullet(bullet) }))
    if (job.technologies) add('job-tech', { text: job.technologies })
  })

  add('section-title', { text: 'Education' })
  resume.education.forEach((edu) => add('education', { edu }))

  return blocks
}

export function paginateByHeights(heights, maxHeight, blockTypes = []) {
  const pages = []
  let current = []
  let currentHeight = 0

  const isSectionTitle = (index) => blockTypes[index] === 'section-title'

  const flushCurrent = () => {
    if (current.length === 0) return
    pages.push(current)
    current = []
    currentHeight = 0
  }

  heights.forEach((height, index) => {
    if (currentHeight + height > maxHeight && current.length > 0) {
      // Keep section titles with the content that follows them
      if (isSectionTitle(current[current.length - 1])) {
        const titleIndex = current.pop()
        currentHeight -= heights[titleIndex]
        flushCurrent()
        current = [titleIndex]
        currentHeight = heights[titleIndex]
      } else {
        flushCurrent()
      }
    }
    current.push(index)
    currentHeight += height
  })

  flushCurrent()

  return pages
}
