export function getResumeBlockClassName(block) {
  if (block.type === 'job-header' && block.data.spacingBefore) {
    return 'resume-block resume-job-gap'
  }
  return 'resume-block'
}
