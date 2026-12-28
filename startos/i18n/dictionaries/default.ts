export const DEFAULT_LANG = 'en_US'
const dict = {
  'Web UI': 0,
  'Built on Prusa Connect by Prusa Research a.s.': 1,
  'Printer connection': 2,
  'Private xBuddy listener. Use the assigned LAN TCP port.': 3,
  'Prusa Connect readiness': 4,
  Ready: 5,
  'Core readiness probe failed. Check the service logs.': 6,
} as const
export type I18nKey = keyof typeof dict
export type LangDict = Record<(typeof dict)[I18nKey], string>
export default dict
