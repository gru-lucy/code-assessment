import { normalizeBullet } from './buildResumeBlocks'

const REQUIRED_KEYS = [
  'targetCompany',
  'applyJobTitle',
  'name',
  'title',
  'contact',
  'summary',
  'skills',
  'experience',
  'education',
]

function normalizeResumeData(data) {
  const targetCompany = data.targetCompany ?? data['Target Company'] ?? ''
  const applyJobTitle = data.applyJobTitle ?? data['Apply Job Title'] ?? ''

  return {
    ...data,
    targetCompany: String(targetCompany).trim(),
    applyJobTitle: String(applyJobTitle).trim(),
    experience: data.experience.map((job) => ({
      ...job,
      bullets: job.bullets?.map(normalizeBullet) ?? [],
    })),
  }
}

export function parseResumeJson(text) {
  let data
  try {
    data = JSON.parse(text)
  } catch {
    throw new Error('Invalid JSON syntax')
  }

  if (!data || typeof data !== 'object' || Array.isArray(data)) {
    throw new Error('Resume data must be a JSON object')
  }

  const hasTargetCompany = 'targetCompany' in data || 'Target Company' in data
  const hasApplyJobTitle = 'applyJobTitle' in data || 'Apply Job Title' in data

  if (!hasTargetCompany) {
    throw new Error('Missing required field: "targetCompany" (Target Company)')
  }
  if (!hasApplyJobTitle) {
    throw new Error('Missing required field: "applyJobTitle" (Apply Job Title)')
  }

  for (const key of REQUIRED_KEYS) {
    if (key === 'targetCompany' || key === 'applyJobTitle') continue
    if (!(key in data)) {
      throw new Error(`Missing required field: "${key}"`)
    }
  }

  if (!Array.isArray(data.skills)) throw new Error('"skills" must be an array')
  if (!Array.isArray(data.experience)) throw new Error('"experience" must be an array')
  if (!Array.isArray(data.education)) throw new Error('"education" must be an array')

  const normalized = normalizeResumeData(data)

  if (!normalized.targetCompany) {
    throw new Error('"targetCompany" must be a non-empty string')
  }
  if (!normalized.applyJobTitle) {
    throw new Error('"applyJobTitle" must be a non-empty string')
  }

  return normalized
}

export function loadResumeFromSession() {
  try {
    const raw = sessionStorage.getItem('resume-data')
    return raw ? JSON.parse(raw) : null
  } catch {
    return null
  }
}

export function saveResumeToSession(resume) {
  sessionStorage.setItem('resume-data', JSON.stringify(resume))
}
