import i18n from 'i18next'
import { initReactI18next } from 'react-i18next'
import LanguageDetector from 'i18next-browser-languagedetector'

import commonES from './es/common.json'
import availabilityES from './es/availability.json'
import functionalityES from './es/functionality.json'
import authES from './es/auth.json'
import businessES from './es/business.json'
import notificationsES from './es/notifications.json'
import instrumentsES from './es/instruments.json'
import servicesES from './es/services.json'
import onboardingES from './es/onboarding.json'
import paymentES from './es/payment.json'
import constES from './es/const.json'
import feedbackES from './es/feedback.json'

import commonEN from './en/common.json'
import availabilityEN from './en/availability.json'
import functionalityEN from './en/functionality.json'
import authEN from './en/auth.json'
import businessEN from './en/business.json'
import notificationsEN from './en/notifications.json'
import instrumentsEN from './en/instruments.json'
import servicesEN from './en/services.json'
import onboardingEN from './en/onboarding.json'
import paymentEN from './en/payment.json'
import constEN from './en/const.json'
import feedbackEN from './en/feedback.json'

const resources = {
  es: {
    common: commonES,
    availability: availabilityES,
    functionality: functionalityES,
    auth: authES,
    business: businessES,
    notifications: notificationsES,
    instruments: instrumentsES,
    services: servicesES,
    onboarding: onboardingES,
    payment: paymentES,
    const: constES,
    feedback: feedbackES,
  },
  en: {
    common: commonEN,
    availability: availabilityEN,
    functionality: functionalityEN,
    auth: authEN,
    business: businessEN,
    notifications: notificationsEN,
    instruments: instrumentsEN,
    services: servicesEN,
    onboarding: onboardingEN,
    payment: paymentEN,
    const: constEN,
    feedback: feedbackEN,
  },
} as const

i18n
  .use(LanguageDetector)
  .use(initReactI18next)
  .init({
    resources,
    fallbackLng: 'es',  // spanish default
    defaultNS: 'common',
    ns: ['common', 'availability', 'functionality', 'auth', 'business', 'notifications', 'instruments', 'services', 'onboarding', 'feedback'],
      interpolation: {
      escapeValue: false,
    },

    detection: {
      order: ['localStorage', 'navigator'],
      caches: ['localStorage'],
      lookupLocalStorage: 'i18nextLng',
    },

    // show debug info in console (disable in production)
    debug: process.env.NODE_ENV === 'development',
  })


export default i18n
