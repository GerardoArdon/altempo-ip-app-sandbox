import React from 'react'
import { useTranslation } from 'react-i18next'
import { Inputs } from '@/components'
import { DefaultButton } from '@/components/Buttons'
import { CountryInformation, LANGUAGES } from '@/types/musicProject.model'
import { COUNTRIES } from '@/utils/countries'
import { UserProfile, SelectOption } from '@/types'

interface PersonalInfoSectionProps {
  values: {
    name?: string
    country?: CountryInformation['id']
    birth_date?: string
    phone_number?: string
    language: number
    city?: string
    address?: string
    gender?: number | null
  }
  user?: UserProfile | null
  onChange: (field: string, value: any) => void
  onSubmit: () => void
  isLoading: boolean
  genders?: SelectOption[]
}

const PersonalInfoSection: React.FC<PersonalInfoSectionProps> = ({ values, onChange, onSubmit, isLoading, genders = [] }) => {
  const { t } = useTranslation('common')
  
  return (
    <div className="grid md:grid-cols-7 gap-6">
      <div className="col-span-3 p-4">
        <p className="text-sm mb-2 font-medium">{t('profile.editProfile.accountSection.personalInfo.title')}</p>
        <p className="text-sm text-gray-500 mb-2">{t('profile.editProfile.accountSection.personalInfo.description')}</p>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 col-span-4 p-4">
        <Inputs.Text label={t('profile.editProfile.accountSection.personalInfo.fullName')} name="name" value={values.name || ''} onChange={(e) => onChange('name', (e as React.ChangeEvent<HTMLInputElement>).currentTarget.value)} />
        <Inputs.Select
          label={t('profile.editProfile.accountSection.personalInfo.countryOfResidence')}
          name="country"
          selectedValue={{ value: values.country || 0, label: COUNTRIES.find(country => country.id === values.country)?.name || '' }}
          onSelectChange={(e) => onChange('country', e?.value)}
          options={COUNTRIES.map(country => ({ value: country.id, label: country.name }))}
        />
        <Inputs.Text label={t('profile.editProfile.accountSection.personalInfo.city')} name="city" value={values.city || ''} onChange={(e) => onChange('city', (e as React.ChangeEvent<HTMLInputElement>).currentTarget.value)} />
        <Inputs.Text label={t('profile.editProfile.accountSection.personalInfo.address')} name="name" value={values.address || ''} onChange={(e) => onChange('address', (e as React.ChangeEvent<HTMLInputElement>).currentTarget.value)} />
        <Inputs.Date
          label={t('profile.editProfile.accountSection.personalInfo.birthdate')}
          value={
            values.birth_date ? new Date(values.birth_date) : undefined
          }
          onChange={
            (value) => {
              onChange('birth_date', value ? value.toISOString().substring(0, 10) : '')
            }
          }
          error={
            values.birth_date ? undefined : t('profile.editProfile.accountSection.personalInfo.birthdateRequired')
          }
          lockFutureDates
        />
        <Inputs.Select
          label={t('profile.editProfile.accountSection.personalInfo.gender')}
          name="gender"
          selectedValue={genders.find(g => g.value === values.gender) || undefined}
          onSelectChange={(option) => onChange('gender', option?.value ?? null)}
          options={genders}
        />
        <Inputs.Text label={t('profile.editProfile.accountSection.personalInfo.phone')} name="phone" value={values.phone_number || ''} onChange={(e) => onChange('phone_number', (e as React.ChangeEvent<HTMLInputElement>).currentTarget.value)} />
        <Inputs.Select
          label={t('profile.editProfile.accountSection.personalInfo.language')}
          name="language"
          selectedValue={{ value: values.language, label: LANGUAGES.find(lang => lang.id === values.language)?.name || '' }}
          onSelectChange={(option) => onChange('language', option?.value)}
          options={LANGUAGES.map(lang => ({ value: lang.id, label: lang.name }))}
        />

      </div>

      <div className="col-start-6 col-span-2 flex justify-end align-center mr-4">
        <DefaultButton style={{ border: "1px solid gray" }} className="self-end " isLoading={isLoading} onClick={onSubmit}>{isLoading ? t('profile.editProfile.accountSection.personalInfo.updating') : t('profile.editProfile.accountSection.personalInfo.update')}</DefaultButton>
      </div>

    </div>
  )
}

export default PersonalInfoSection
