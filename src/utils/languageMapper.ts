/**
 * Language code mapping utilities
 * Converts between i18n format (lowercase: 'en', 'es') and backend format (uppercase: 'EN', 'ES')
 */

/**
 * Map i18n language codes to backend language codes
 * i18n uses lowercase 2-letter codes, backend expects uppercase
 */
export const LANGUAGE_MAP = {
  'en': 'EN',
  'es': 'ES',
  'ja': 'JP', // i18n uses 'ja' for Japanese
  'zh': 'ZH',
  'hi': 'HI',
  'ar': 'AR',
  'fr': 'FR',
  'bn': 'BN',
  'pt': 'PT',
  'ru': 'RU',
  'ur': 'UR',
  'id': 'ID',
  'de': 'DE',
  'ko': 'KO',
  'tr': 'TR',
  'vi': 'VI',
  'it': 'IT',
} as const

/**
 * Reverse mapping: backend codes to i18n codes
 */
export const REVERSE_LANGUAGE_MAP = Object.fromEntries(
  Object.entries(LANGUAGE_MAP).map(([key, value]) => [value, key])
) as Record<string, string>

/**
 * Convert i18n language code to backend format
 * @param i18nCode - i18n language code (e.g., 'en', 'es', 'en-US')
 * @returns Backend language code (e.g., 'EN', 'ES')
 * @example i18nToBackendLanguage('en') => 'EN'
 * @example i18nToBackendLanguage('en-US') => 'EN'
 */
export const i18nToBackendLanguage = (i18nCode: string): string => {
  // Handle locale codes like 'en-US' by extracting the language part
  const cleanCode = i18nCode.split('-')[0].toLowerCase()
  return LANGUAGE_MAP[cleanCode as keyof typeof LANGUAGE_MAP] || 'EN'
}

/**
 * Convert backend language code to i18n format
 * @param backendCode - Backend language code (e.g., 'EN', 'ES')
 * @returns i18n language code (e.g., 'en', 'es')
 * @example backendToI18nLanguage('EN') => 'en'
 * @example backendToI18nLanguage('ES') => 'es'
 */
export const backendToI18nLanguage = (backendCode: string): string => {
  return REVERSE_LANGUAGE_MAP[backendCode.toUpperCase()] || 'en'
}

/**
 * Get backend language code from browser language
 * @returns Backend language code based on browser settings
 * @example getBrowserLanguageCode() => 'EN' (if browser is in English)
 */
export const getBrowserLanguageCode = (): string => {
  const browserLang = navigator.language || navigator.languages?.[0] || 'en'
  return i18nToBackendLanguage(browserLang)
}

/**
 * Get registration language code with EN/ES fallback only
 * Used during registration to ensure users receive emails in supported languages
 * @returns 'EN' or 'ES' only - fallback to 'EN' for unsupported languages
 * @example getRegistrationLanguageCode() => 'EN' or 'ES'
 */
export const getRegistrationLanguageCode = (): string => {
  const browserLang = navigator.language || navigator.languages?.[0] || 'en'
  const backendCode = i18nToBackendLanguage(browserLang)
  
  // Only support EN and ES for registration emails
  return backendCode === 'ES' ? 'ES' : 'EN'
}
