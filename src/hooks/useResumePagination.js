import { useCallback, useEffect, useState } from 'react'
import { paginateByHeights } from '../utils/buildResumeBlocks'

function measureBlockHeight(element) {
  const style = getComputedStyle(element)
  const marginTop = parseFloat(style.marginTop) || 0
  const marginBottom = parseFloat(style.marginBottom) || 0
  return element.getBoundingClientRect().height + marginTop + marginBottom
}

function getContentAreaHeight() {
  const probe = document.createElement('div')
  probe.className = 'resume-page resume-page-probe'
  probe.innerHTML = '<div class="resume-page-content"></div>'
  probe.style.position = 'absolute'
  probe.style.visibility = 'hidden'
  probe.style.left = '-9999px'
  document.body.appendChild(probe)
  const height = probe.querySelector('.resume-page-content').clientHeight
  document.body.removeChild(probe)
  return height
}

export function useResumePagination(blocks) {
  const [pages, setPages] = useState(null)

  const measure = useCallback(() => {
    const measureRoot = document.getElementById('resume-measure-root')
    if (!measureRoot || blocks.length === 0) return

    const maxHeight = getContentAreaHeight()
    const elements = measureRoot.querySelectorAll('[data-block-id]')
    if (elements.length !== blocks.length) return

    const heights = Array.from(elements).map(measureBlockHeight)
    const blockTypes = blocks.map((block) => block.type)
    const pageIndices = paginateByHeights(heights, maxHeight, blockTypes)
    const pageBlocks = pageIndices.map((indices) => indices.map((i) => blocks[i]))
    setPages(pageBlocks)
  }, [blocks])

  useEffect(() => {
    measure()

    const observer = new ResizeObserver(() => measure())
    const measureRoot = document.getElementById('resume-measure-root')
    if (measureRoot) observer.observe(measureRoot)

    document.fonts?.ready.then(measure)
    window.addEventListener('resize', measure)

    return () => {
      observer.disconnect()
      window.removeEventListener('resize', measure)
    }
  }, [measure])

  return pages
}
