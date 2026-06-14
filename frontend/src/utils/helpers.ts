/**
 * Safely parse JSON string.
 */
export function parseJson<T>(str: string): T | null {
  try {
    return JSON.parse(str)
  } catch {
    return null
  }
}

/**
 * Format JSON string with indentation.
 */
export function formatJson(str: string, indent = 2): string {
  const parsed = parseJson(str)
  if (parsed === null) return str
  return JSON.stringify(parsed, null, indent)
}

/**
 * Copy text to clipboard.
 */
export async function copyToClipboard(text: string): Promise<boolean> {
  try {
    await navigator.clipboard.writeText(text)
    return true
  } catch {
    return false
  }
}

/**
 * Format milliseconds to a human-readable string.
 */
export function formatLatency(ms: number): string {
  if (ms < 1000) return `${ms.toFixed(0)}ms`
  return `${(ms / 1000).toFixed(2)}s`
}
