import Resources from './resources'
import en from '@assets/locales/en/basic/en.json'
import { defaultNS } from '../i18n'

declare module 'i18next' {
  interface CustomTypeOptions {
    defaultNS: 'basic'
    resources: {
      basic: typeof en
    }
  }
}
