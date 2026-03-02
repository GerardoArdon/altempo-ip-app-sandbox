// ============================================================================
// CHEAT SHEET: Common Translation Namespaces
// ============================================================================

/*
AVAILABLE NAMESPACES IN business.json:

1. business:clientTypes
   - MUSICIAN, TALENT_HUNTER, VENUE_OWNER, EVENT_ORGANIZER, STUDENT, etc.

2. business:accountTypes
   - PERSONAL, BUSINESS

3. business:serviceCategories
   - LIVE_PERFORMANCE, STUDIO_RECORDING, MUSIC_PRODUCTION, TEACHING, etc.

4. business:instruments
   - GUITAR, PIANO, DRUMS, VIOLIN, BASS, SAXOPHONE, TRUMPET, VOICE

5. business:statuses
   - PENDING, APPROVED, REJECTED, IN_PROCESS, COMPLETED, CANCELLED, ACTIVE, INACTIVE

6. business:genres
   - ROCK, POP, JAZZ, CLASSICAL, ELECTRONIC, LATIN, REGGAETON, etc.

USAGE:
const translated = translateApiValue(t, 'business:NAMESPACE', apiValue, fallback)
*/

import { TFunction } from 'i18next'

/**
 * Translates API values using i18next translation keys
 * @param t - Translation function from useTranslation hook
 * @param namespace - Translation namespace (e.g., 'business:clientTypes')
 * @param value - API value to translate (e.g., 'MUSICIAN')
 * @param fallback - Optional fallback text if translation not found
 * @returns Translated string or fallback
 */
export const translateApiValue = (
  t: TFunction,
  namespace: string,
  value: string | undefined | null,
  fallback?: string
): string => {
  if (!value) return fallback || ''

  const translationKey = `${namespace}.${value}`
  const translated = t(translationKey)

  // If translation key not found, return fallback or original value
  return translated === translationKey ? (fallback || value) : translated
}

/**
 * Translates an array of API objects by mapping a specific field
 * @param t - Translation function from useTranslation hook
 * @param namespace - Translation namespace
 * @param items - Array of API objects
 * @param valueField - Field name to use for translation key
 * @param fallbackField - Optional field to use as fallback
 * @returns Array with translated display names
 */
export const translateApiArray = <T extends Record<string, any>>(
  t: TFunction,
  namespace: string,
  items: T[],
  valueField: keyof T,
  fallbackField?: keyof T
): (T & { translatedName: string })[] => {
  return items.map((item) => ({
    ...item,
    translatedName: translateApiValue(
      t,
      namespace,
      item[valueField] as string,
      fallbackField ? (item[fallbackField] as string) : undefined
    )
  }))
}

/**
 * Creates a translation mapper function for a specific namespace
 * Useful for consistent translation patterns across components
 * @param t - Translation function from useTranslation hook
 * @param namespace - Translation namespace
 * @returns Function that translates values in that namespace
 */
export const createTranslationMapper = (t: TFunction, namespace: string) => {
  return (value: string | undefined | null, fallback?: string) =>
    translateApiValue(t, namespace, value, fallback)
}
