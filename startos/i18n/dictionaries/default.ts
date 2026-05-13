export const DEFAULT_LANG = 'en_US'

const dict = {
  // main.ts
  'Starting BitNet (keep-alive container)': 0,
  BitNet: 1,
  'Running — attach a shell to run inference': 2,
  'BitNet model file not found in the image': 3,
} as const

/**
 * Plumbing. DO NOT EDIT.
 */
export type I18nKey = keyof typeof dict
export type LangDict = Record<(typeof dict)[I18nKey], string>
export default dict
