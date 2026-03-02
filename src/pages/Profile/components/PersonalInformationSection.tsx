import React from 'react'
import { useTranslation } from 'react-i18next'
import { UserProfile } from '@/types'
import { COUNTRIES } from '@/utils/countries'
import { LANGUAGES } from '@/types/musicProject.model'
import Pill from './Pill'

interface PersonalInformationSectionProps {
  user: UserProfile
}

const PersonalInformationSection: React.FC<PersonalInformationSectionProps> = ({ user }) => {
  const { t, i18n } = useTranslation('common')
  
  // Helper function to get gender display name
  const genderDisplay = (gender: string) => {
    switch (gender) {
      case 'male':
        return t('profile.personalInformation.gender.male')
      case 'female':
        return t('profile.personalInformation.gender.female')
      case 'other':
        return t('profile.personalInformation.gender.other')
      default:
        return t('profile.personalInformation.gender.notSpecified')
    }
  }
  
  // Helper function to format date
  const formatDate = (dateString: string) => {
    try {
      const date = new Date(dateString)
      const locale = i18n.language === 'es' ? 'es-ES' : 'en-US'
      return date.toLocaleDateString(locale, {
        year: 'numeric',
        month: 'long',
        day: 'numeric'
      })
    } catch {
      return dateString
    }
  }

  // Helper function to get country name
  const getCountryName = (countryId: number) => {
    const country = COUNTRIES.find(c => c.id === countryId)
    return country?.name || t('profile.personalInformation.notSpecified')
  }

  // Helper function to get language name
  const getLanguageName = (languageId: number) => {
    const language = LANGUAGES.find(l => l.id === languageId)
    return language?.name || t('profile.personalInformation.notSpecified')
  }

  // Helper function to calculate age
  const calculateAge = (birthdate: string) => {
    try {
      const birth = new Date(birthdate)
      const today = new Date()
      let age = today.getFullYear() - birth.getFullYear()
      const monthDiff = today.getMonth() - birth.getMonth()
      
      if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < birth.getDate())) {
        age--
      }
      
      return age
    } catch {
      return null
    }
  }

  const age = calculateAge(user.birthdate)

  return (
    <div className="mb-8">
      <p className="text-[#18243E] font-inter mb-4 font-semibold text-xl">
        {t('profile.personalInformation.title')}
      </p>
      
      <div className="rounded-lg p-6 space-y-4">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <p className="font-medium text-[#8B93A0] text-sm mb-1">{t('profile.personalInformation.fullName')}</p>
            <p className="text-[#4E535C]">{user.name || t('profile.personalInformation.notSpecified')}</p>
          </div>
          <div>
            <p className="font-medium text-[#8B93A0] text-sm mb-1">{t('profile.personalInformation.age')}</p>
            <p className="text-[#4E535C]">
              {age !== null ? `${age} ${t('profile.personalInformation.years')}` : t('profile.personalInformation.notSpecified')}
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <p className="font-medium text-[#8B93A0] text-sm mb-1">{t('profile.personalInformation.countryOfResidence')}</p>
            <p className="text-[#4E535C]">{getCountryName(user.country)}</p>
          </div>
          <div>
            <p className="font-medium text-[#8B93A0] text-sm mb-1">{t('profile.personalInformation.language')}</p>
            <div className="flex flex-wrap gap-2 mt-1">
              <Pill name={getLanguageName(user.language)} />
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <p className="font-medium text-[#8B93A0] text-sm mb-1">{t('profile.personalInformation.birthdate')}</p>
            <p className="text-[#4E535C]">{formatDate(user.birthdate)}</p>
          </div>
          <div>
            <p className="font-medium text-[#8B93A0] text-sm mb-1">{t('profile.personalInformation.phone')}</p>
            <p className="text-[#4E535C]">
              {user.phone || t('profile.personalInformation.notSpecified')}
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <p className="font-medium text-[#8B93A0] text-sm mb-1">{t('profile.personalInformation.email')}</p>
            <p className="text-[#4E535C]">{user.email}</p>
          </div>
          {user.gender && (
            <div>
              <p className="font-medium text-[#8B93A0] text-sm mb-1">{t('profile.personalInformation.gender.label')}</p>
              <p className="text-[#4E535C]">{genderDisplay(String(user.gender))}</p>
            </div>
          )}
        </div>

        <div className="pt-4 border-t border-gray-200">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <p className="font-medium text-[#8B93A0] text-sm mb-1">{t('profile.personalInformation.memberSince')}</p>
              <p className="text-[#4E535C]">{formatDate(user.createdAt)}</p>
            </div>
            <div>
              <p className="font-medium text-[#8B93A0] text-sm mb-1">{t('profile.personalInformation.emailStatus')}</p>
              <div className="flex items-center gap-2">
                <span className={`inline-block w-2 h-2 rounded-full ${user.verified ? 'bg-green-500' : 'bg-yellow-500'}`}></span>
                <p className="text-[#4E535C]">
                  {user.verified ? t('profile.personalInformation.verified') : t('profile.personalInformation.pendingVerification')}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default PersonalInformationSection
