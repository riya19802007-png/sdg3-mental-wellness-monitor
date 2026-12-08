const KEY = 'sdg3-wellness-entries'
const COUNSELLORS_KEY = 'sdg3-wellness-counsellors'

function loadList(key) {
  try {
    const raw = localStorage.getItem(key)
    const parsed = raw ? JSON.parse(raw) : []
    return Array.isArray(parsed) ? parsed : []
  } catch {
    return []
  }
}

function saveList(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value))
  } catch {
    /* storage unavailable: app still works for this session */
  }
}

export function loadEntries() {
  return loadList(KEY)
}

export function saveEntries(entries) {
  saveList(KEY, entries)
}

export function loadCounsellors() {
  return loadList(COUNSELLORS_KEY)
}

export function saveCounsellors(counsellors) {
  saveList(COUNSELLORS_KEY, counsellors)
}
