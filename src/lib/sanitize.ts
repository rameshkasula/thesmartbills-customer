import axios from "axios"

const HTML_TAGS_RE = /[<>]/g

function stripControlChars(value: string): string {
  return Array.from(value)
    .filter((ch) => {
      const code = ch.charCodeAt(0)
      return code >= 32 && code !== 127
    })
    .join("")
}

/**
 * Sanitizes plain user-supplied text to prevent HTML/script injection
 * when submitted to APIs or displayed in UI.
 */
export function sanitizeText(value: string, maxLength = 200): string {
  return stripControlChars(value)
    .replace(HTML_TAGS_RE, "")
    .trim()
    .slice(0, maxLength)
}

/**
 * Validates that a post-auth redirect target is strictly an internal
 * single-slash path, preventing open-redirect and javascript: URI attacks.
 */
export function sanitizeRedirectPath(raw: unknown, fallback = "/"): string {
  if (typeof raw !== "string") {
    return fallback
  }

  const trimmed = raw.trim()
  if (
    !trimmed.startsWith("/") ||
    trimmed.startsWith("//") ||
    trimmed.startsWith("/\\") ||
    trimmed === "/auth"
  ) {
    return fallback
  }

  return trimmed
}

/**
 * Ensures a URL uses only safe protocols (http:, https:, or relative path).
 */
export function sanitizeUrl(url?: string): string {
  if (!url) return ""
  const trimmed = url.trim()
  if (trimmed.startsWith("/") && !trimmed.startsWith("//")) {
    return trimmed
  }
  try {
    const parsed = new URL(trimmed)
    if (parsed.protocol === "http:" || parsed.protocol === "https:") {
      return parsed.toString()
    }
  } catch {
    return ""
  }
  return ""
}

/**
 * Safely extracts a sanitized error message from unknown API errors.
 */
export function getApiErrorMessage(err: unknown, fallback: string): string {
  if (axios.isAxiosError<{ message?: string }>(err)) {
    const message = err.response?.data?.message
    if (typeof message === "string" && message.trim()) {
      return sanitizeText(message, 300)
    }
  }
  if (err instanceof Error && err.message.trim()) {
    return sanitizeText(err.message, 300)
  }
  return fallback
}
