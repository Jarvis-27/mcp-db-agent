'use client'

import { useSyncExternalStore } from 'react'

function subscribe() {
  return () => {}
}

/** The browser's IANA timezone, or '' if unavailable. Client-only. */
export function detectTimezone(): string {
  try {
    return Intl.DateTimeFormat().resolvedOptions().timeZone || ''
  } catch {
    return ''
  }
}

function getServerSnapshot(): string {
  return ''
}

export function useDetectedTimezone(): string {
  return useSyncExternalStore(subscribe, detectTimezone, getServerSnapshot)
}
