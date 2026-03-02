import { useTranslation } from 'react-i18next'
import PersonalInfoSection from './PersonalInfoSection'
import ProjectInfoSection from './ProjectInfoSection'
import SignInInformationSection from './SignInInformationSection'
import TalentHunterPersonalInfoSection from './TalentHunterPersonalInfoSection'
import CompanyProfileSection from './CompanyProfileSection'
import GallerySection from './GallerySection'
import MusicalGenresSection from './MusicalGenresSection'
import MusicCatalogueSection from './MusicCatalogueSection'
import SocialSection from './SocialSection'
import PaymentDataSection from './PaymentDataSection'
import SeparatorLine from '@/components/Separator/SeparatorLine'
import { TabKey } from '../EditProfile'
import { SelectOption } from '@/types'
import { TalentHunterCatalogs, DepartmentType } from '../store/useTalentHunterCatalogsStore'

interface EditProfileTabContentProps {
  activeTab: TabKey
  user: any
  personalValues: {
    name: string
    country: number
    birth_date: string
    phone_number: string
    language: number
    city?: string
    address?: string
    gender: number | null
    department_type_id?: number | null
    position?: string
    company?: string
    languages?: number[]
  }
  handleChangePersonalValues: (field: string, value: number | string | null) => void
  onSubmitPersonalValues: () => void
  isLoadingPersonalValues: boolean
  genders: SelectOption[]
  registerValues: {
    email: string | undefined
    password: string
    username: string
  }
  projectValues: {
    biography: string
    name: string
    years_of_experience: number | string
    gallery: string[]
    profile_image: string
    cover_image: string
    languages: any[]
  }
  handleChangeProjectValues: (field: string, value: any) => void
  isLoadingProjectValues: boolean
  handleSubmitProjectValues: () => void
  individualProject: any
  musicProjectId: number | null
  albums: any[]
  singles: any[]
  thCatalogs: TalentHunterCatalogs | null
  loadingCatalogs: boolean
  departmentTypes: DepartmentType[]
  availableLanguages: SelectOption[]
}

const EditProfileTabContent: React.FC<EditProfileTabContentProps> = ({
  activeTab,
  user,
  personalValues,
  handleChangePersonalValues,
  onSubmitPersonalValues,
  isLoadingPersonalValues,
  genders,
  registerValues,
  projectValues,
  handleChangeProjectValues,
  isLoadingProjectValues,
  handleSubmitProjectValues,
  individualProject,
  musicProjectId,
  albums,
  singles,
  thCatalogs,
  loadingCatalogs,
  departmentTypes,
  availableLanguages
}) => {
  const { t } = useTranslation('common')

  // Account tab - different content for Talent Hunters vs Musicians
  if (activeTab === 'account') {
    return (
      <div className="space-y-8 w-full">
        {user?.accountType === 'TALENT_HUNTER' ? (
          <TalentHunterPersonalInfoSection
            values={{
              name: personalValues.name,
              country: personalValues.country,
              birth_date: personalValues.birth_date,
              phone_number: personalValues.phone_number,
              language: personalValues.language,
              city: personalValues.city,
              address: personalValues.address,
              gender: personalValues.gender,
              department_type_id: personalValues.department_type_id ?? null,
              position: personalValues.position || '',
              company: personalValues.company || '',
              languages: personalValues.languages || []
            }}
            onChange={handleChangePersonalValues}
            onSubmit={onSubmitPersonalValues}
            isLoading={isLoadingPersonalValues}
            genders={genders}
            departmentTypes={departmentTypes}
            positionOptions={thCatalogs?.position_in_company || []}
            availableLanguages={availableLanguages}
          />
        ) : (
          <PersonalInfoSection
            values={personalValues}
            onChange={handleChangePersonalValues}
            onSubmit={onSubmitPersonalValues}
            isLoading={isLoadingPersonalValues}
            genders={genders}
          />
        )}
        <div className="h-[0.5px] w-full bg-gray-200 my-4 rounded-full" />
        <SignInInformationSection
          values={registerValues}
          onChange={() => { }}
        />
        <div className="h-[0.5px] w-full bg-gray-200 my-4 rounded-full" />
        <SocialSection
          mockSocial={{ email: 'test@gmail.com', google: 'test@gmail.com', apple: 'test@gmail.com' }}
        />
        <div className="h-[0.5px] w-full bg-gray-200 my-4 rounded-full" />
        <PaymentDataSection />
      </div>
    )
  }

  // Project tab - only for musicians
  if (activeTab === 'project') {
    if (user?.accountType === 'TALENT_HUNTER') {
      return (
        <div className="flex items-center justify-center py-12">
          <p className="text-gray-500">{t('profile.editProfile.notConfigured') || 'No configurado'}</p>
        </div>
      )
    }
    return (
      <>
        <ProjectInfoSection
          values={projectValues}
          onChange={handleChangeProjectValues}
          isLoading={isLoadingProjectValues}
          onSubmit={handleSubmitProjectValues}
        />
        <SeparatorLine />
        <GallerySection gallery={individualProject?.gallery ?? []} />
        <SeparatorLine />
        <MusicalGenresSection values={{
          music_genres: user?.music_project?.find((mp: any) => mp.id === musicProjectId)?.music_genre_tags || []
        }}
          onChange={() => { }}
        />
        <SeparatorLine />
        <MusicCatalogueSection values={{
          music_catalogue: albums,
          singles: singles
        }} onChange={() => { }} />
      </>
    )
  }

  // Company tab - only for talent hunters
  if (activeTab === 'company') {
    if (user?.accountType !== 'TALENT_HUNTER') {
      return (
        <div className="flex items-center justify-center py-12">
          <p className="text-gray-500">{t('profile.editProfile.notConfigured') || 'No configurado'}</p>
        </div>
      )
    }
    return <CompanyProfileSection user={user} catalogs={thCatalogs} loadingCatalogs={loadingCatalogs} />
  }

  // Invalid tab
  return (
    <div className="flex items-center justify-center py-12">
      <p className="text-gray-500">{t('profile.editProfile.notConfigured') || 'No configurado'}</p>
    </div>
  )
}

export default EditProfileTabContent
