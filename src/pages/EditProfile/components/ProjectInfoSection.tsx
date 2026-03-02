import React, { useState, useEffect } from 'react'
import { useTranslation } from 'react-i18next'
import { Inputs } from '@/components'
import { DefaultButton } from '@/components/Buttons'
import UploadImage from './UploadImage'
import { LanguageTag } from '@/types/musicProject.model'
import { SelectOption } from '@/types'
import { api } from '@/services/apiService'

interface ProjectInfoValues {
  biography?: string
  name?: string
  years_of_experience?: number | string
  gallery?: string[]
  profile_image?: string
  cover_image?: string
  languages?: LanguageTag[]
}

interface ProjectInfoSectionProps {
  values: ProjectInfoValues
  onChange: (field: keyof ProjectInfoValues, value: any) => void
  isLoading: boolean
  onSubmit: () => void
}

const ProjectInfoSection: React.FC<ProjectInfoSectionProps> = ({ values, isLoading, onSubmit, onChange }) => {
  const { t } = useTranslation('common')
  const [availableLanguages, setAvailableLanguages] = useState<LanguageTag[]>([])

  useEffect(() => {
    const fetchLanguages = async () => {
      try {
        const response = await api.get<{ results: LanguageTag[] }>('/languages/')
        setAvailableLanguages(response.data.results)
      } catch (error) {
        console.error('Error fetching languages:', error)
        setAvailableLanguages([])
      }
    }
    fetchLanguages()
  }, [])

  // Compute selectedLanguages based on availableLanguages and values.languages
  const selectedLanguages: SelectOption[] = (values.languages || [])
    .map(lang => {
      // Handle both LanguageTag objects and plain IDs
      const langId = typeof lang === 'number' ? lang : lang.id
      const langData = availableLanguages.find(l => l.id === langId)
      return langData ? { value: langData.id, label: langData.name } : null
    })
    .filter(Boolean) as SelectOption[]
  

  return (
    <div className="grid md:grid-cols-7 gap-6">
      <div className="col-span-3 p-4">
        <p className="text-sm mb-2 font-medium">{t('profile.editProfile.projectSection.projectInfo.title')}</p>
        <p className="text-sm text-gray-500 mb-2">{t('profile.editProfile.projectSection.projectInfo.description')}</p>
      </div>

      <div className="flex flex-col md:grid-cols-2 gap-4 col-span-4 p-4">
        <UploadImage 
          type="profile"
          currentImageUrl={values.profile_image}
          onImageUpdate={(url) => onChange('profile_image', url)}
        />
        <UploadImage 
          type="cover"
          currentImageUrl={values.cover_image}
          onImageUpdate={(url) => onChange('cover_image', url)}
        />
        <Inputs.TextArea 
          label={t('profile.editProfile.projectSection.projectInfo.biography')}
          value={values.biography || ''}
          onValueChange={(v) => onChange('biography', v)}
          characterLimit={500}
        />
        <div className="flex flex-row gap-4">
          <Inputs.Text 
            label={t('profile.editProfile.projectSection.projectInfo.bandName')}
            value={values.name || ''}
            onChange={(v: React.ChangeEvent<HTMLInputElement>) => onChange('name', v.target.value)}
          />
          <Inputs.Text 
            label={t('profile.editProfile.projectSection.projectInfo.yearsOfExperience')}
            value={String(values.years_of_experience ?? '')}
            onChange={(v: React.ChangeEvent<HTMLInputElement>) => onChange('years_of_experience', v.target.value)}
          />
        </div>
        <Inputs.MultiSelect
          label={t('profile.editProfile.projectSection.projectInfo.languages')}
          selectedValues={selectedLanguages}
          onSelectChange={(selected) => {
            // Convert selected options to LanguageTag objects
            const selectedLanguageTags = selected
              .map(opt => availableLanguages.find(lang => lang.id === opt.value))
              .filter(Boolean) as LanguageTag[]
            onChange('languages', selectedLanguageTags)
          }}
          options={availableLanguages.map(lang => ({ value: lang.id, label: lang.name }))}
          searchPlaceholder={t('profile.editProfile.projectSection.projectInfo.searchLanguages')}
        />
      </div>

      <div className="col-start-6 col-span-2 flex justify-end align-center mr-4">
        <DefaultButton style={{ border: "1px solid gray" }} className="self-end " isLoading={isLoading} onClick={onSubmit}>{t('profile.editProfile.projectSection.projectInfo.update')}</DefaultButton>
      </div>

    </div>
  )
}

export default ProjectInfoSection
