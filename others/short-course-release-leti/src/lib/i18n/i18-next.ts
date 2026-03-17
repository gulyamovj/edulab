import i18n from 'i18next'
import { initReactI18next } from 'react-i18next'
import en from '@assets/locales/en/basic/en.json'
import uz from '@assets/locales/uz/basic/uz.json'
import ru from '@assets/locales/ru/basic/ru.json'
import { getLanguage, setLanguage } from '@helpers/storageLanguage'
import { userApi } from '@src/modules/User/api'
import { LOCALE } from '@constants/locales'
import { getToken } from '@helpers/storageToken'

i18n
  .use(initReactI18next) // passes i18n down to react-i18next
  .init({
    resources: {
      en: { translation: en },
      ru: { translation: ru },
      uz: { translation: uz },
    },
    lng: getLanguage(), // language to use, more information here: https://www.i18next.com/overview/configuration-options#languages-namespaces-resources
    // you can use the i18n.changeLanguage function to change the language manually: https://www.i18next.com/overview/api#changelanguage
    // if you're using a language detector, do not define the lng option
    interpolation: {
      escapeValue: false, // react already safes from xss
    },
  })
i18n.on('languageChanged', (locale: LOCALE) => {
  setLanguage(locale)
  try {
    const token = getToken()
    if (token) {
      userApi('settings/', 'post', {
        data: { locale },
      })
    }
  } catch (error) {
    console.log(error)
  }
})
i18n.on('failedLoading', (error) => {
  console.log('failedLoading', error)
})

export default i18n
