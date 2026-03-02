import React, { useEffect, useState } from 'react'
import { useNavigate, useSearchParams } from 'react-router-dom'
import cn from 'classnames'
import { StarRating, Spinner, Buttons } from '@/components'
import BackgroundProfile from '@assets/images/background-profile.webp'
import Checkmark from '@assets/icons/checkmark.svg?react'
import ArrowLeftIcon from '@assets/icons/arrow-left-white.svg?react'
import Box from '../Profile/components/Box'
import Pill from '../Profile/components/Pill'
import YearsOfExperiencePill from '../Profile/components/YearsOfExperiencePill'
import PublicRightbarMetricsProfile from './components/PublicRightbarMetricsProfile'
import { capitalize } from '@/utils/textUtils'
import useMusicianPublicProfile from './hooks/useMusicianPublicProfile'
import useDashboardMetrics from '../Music/hooks/useDashboardMetrics'
import ServiceCard from '../Profile/components/ServiceCard'
import useServiceSummary from '../Profile/hooks/useServiceSummary'
import styles from '../Profile/styles' // Reuse the same styles
import { useInstrumentTranslation } from '../Instruments/constants/instrumentConstants'
import GalleryCarousel from '../Profile/components/GalleryCarousel'
import { useTranslation } from 'react-i18next'
import { useStepsContext } from '@/contexts/ProviderMenuEvent'
import Stepper from "@/components/Steps";
import { toast } from 'react-hot-toast'
import { api } from '@/services/apiService'
import { isSuccessStatusCode } from '@/utils/apiUtils'
import ConfirmModal from '@/components/Modals/ConfirmModal' // Ajusta la ruta si es necesario
import { useAuthStore } from '@/store/authStore'
import { AccountTypes } from '@/enums/accountTypes.enum'

// Lightbox Modal Component
const ImageLightbox: React.FC<{
  imageUrl: string
  onClose: () => void
  closeLabel: string
}> = ({ imageUrl, onClose, closeLabel }) => {
  useEffect(() => {
    // Prevent body scroll when modal is open
    document.body.style.overflow = 'hidden'

    // Handle escape key
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', handleEscape)

    return () => {
      document.body.style.overflow = 'unset'
      window.removeEventListener('keydown', handleEscape)
    }
  }, [onClose])

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-90 p-4"
      onClick={onClose}
    >
      {/* Close button */}
      <button
        onClick={onClose}
        className="absolute top-4 right-4 text-white hover:text-gray-300 transition-colors z-10"
        aria-label={closeLabel}
      >
        <svg
          className="w-8 h-8"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M6 18L18 6M6 6l12 12"
          />
        </svg>
      </button>

      {/* Image */}
      <div
        className="max-w-7xl max-h-full"
        onClick={(e) => e.stopPropagation()}
      >
        <img
          src={imageUrl}
          alt="Gallery image"
          className="max-w-full max-h-[90vh] object-contain rounded-lg"
        />
      </div>
    </div>
  )
}

const MusicianPublicProfile: React.FC = () => {
  const navigate = useNavigate()
  const [searchParams] = useSearchParams()
  const { t } = useTranslation('common');
  const { setChildCompleted } = useStepsContext()

  const { profileData, isLoading, error, musicProjectId } = useMusicianPublicProfile()
  const { metrics } = useDashboardMetrics()
  const { services: topServices, isLoading: servicesLoading } = useServiceSummary(musicProjectId ? parseInt(musicProjectId) : null)
  const translateInstrument = useInstrumentTranslation()
  const [lightboxImage, setLightboxImage] = useState<string | null>(null);
  const [hireLoading, setHireLoading] = useState(false);
  const [isHired, setIsHired] = useState(false);
  const [showConfirmModal, setShowConfirmModal] = useState(false)

  const orderId = searchParams.get('id')
  const categoryId = searchParams.get('category_id')
  const authUser = useAuthStore((state) => state.user)
  const isTalentHunter = authUser?.accountType === AccountTypes.TALENT_HUNTER

  // Extrae nombre 
  const musicianName = profileData?.name || ''

  const onHire = async () => {
    if (!orderId || !musicProjectId) {
      toast.error(t('common:errors.default'))
      return
    }

    try {
      setHireLoading(true)
      const body: any = {
        music_project_ids: [Number(musicProjectId)]
      }

      // Agregar category_id si existe en la URL
      if (categoryId) {
        body.category_id = Number(categoryId)
      }

      const response = await api.put(`/api/orders/${encodeURIComponent(orderId)}/music-projects/`, body)

      if (isSuccessStatusCode(response.status)) {
        setIsHired(true)
        toast.success(t('common:notificacions.musicHired', { musicianName }))
        setChildCompleted('scouting_talent_recommended', true)
        setChildCompleted('scouting_availability_confirmed', true)
        // Redirección manteniendo parámetros
        navigate(`/order?${searchParams.toString()}`)
      } else {
        toast.error(t('common:errors.default'))
      }
    } catch (err: any) {
      const message = err?.response?.data?.detail || err?.message || t('common:errors.default')
      toast.error(message)
    } finally {
      setHireLoading(false)
    }
  }

  // Botón de contratar ahora solo muestra el modal
  const onHireClick = () => setShowConfirmModal(true)

  if (isLoading) {
    return (
      <div className={cn(styles)}>
        <div className="container-profile">
          {orderId && <Stepper className="sticky top-0 z-10 bg-white py-4 w-full" currentStep="scouting" />}

          <div
            className="relative h-48 w-full bg-cover bg-no-repeat bg-center rounded-b-2xl flex justify-center"
            style={{ backgroundImage: `url(${BackgroundProfile})` }}
          >
            <div className='absolute top-4 left-4'>
              <Buttons.DefaultButton
                className="!bg-transparent"
                onClick={() => navigate(-1)}
              >
                <ArrowLeftIcon className="icon" />
                <span className="text-white">Regresar</span>
              </Buttons.DefaultButton>
            </div>
            <div className="image-profile opacity-50">
              <div className="w-full h-full bg-gray-200 rounded-full animate-pulse" />
            </div>
          </div>
          <div className="description-profile">
            <div className="flex flex-col items-center justify-center min-h-[200px] space-y-4">
              <Spinner size="lg" />
              <div className="text-center space-y-2">
                <h2 className="text-xl font-semibold text-gray-700">
                  {t('profile.loadingMusician')}
                </h2>
                <p className="text-gray-500 text-sm">
                  {t('profile.loadingMessage')}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    )
  }

  if (error) {
    return (
      <div className={cn(styles)}>
        <div className="container-profile">
          <div
            className="relative h-48 w-full bg-cover bg-no-repeat bg-center rounded-b-2xl flex justify-center"
            style={{ backgroundImage: `url(${BackgroundProfile})` }}
          >
            <div className='absolute top-4 left-4'>
              <Buttons.DefaultButton
                className="!bg-transparent"
                onClick={() => navigate(-1)}
              >
                <ArrowLeftIcon className="icon" />
                <span className="text-white">Regresar</span>
              </Buttons.DefaultButton>
            </div>
            <div className="image-profile opacity-30">
              <div className="w-full h-full bg-gray-300 rounded-full flex items-center justify-center">
                <span className="text-4xl text-gray-500">⚠️</span>
              </div>
            </div>
          </div>
          <div className="description-profile">
            <div className="flex flex-col items-center justify-center min-h-[200px] space-y-4">
              <div className="text-center space-y-3">
                <h2 className="text-2xl font-semibold text-red-600">{t('profile.error.title')}</h2>
                <p className="text-gray-600 max-w-md">
                  {error}
                </p>
                <button
                  onClick={() => window.location.reload()}
                  className="mt-4 px-6 py-2 bg-main-500 text-white rounded-lg hover:bg-main-600 transition-colors"
                >
                  {t('profile.error.retry')}
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    )
  }

  if (!profileData) {
    return (
      <div className={cn(styles)}>
        <div className="container-profile">
          <div
            className="relative h-48 w-full bg-cover bg-no-repeat bg-center rounded-b-2xl flex justify-center"
            style={{ backgroundImage: `url(${BackgroundProfile})` }}
          >
            <div className='absolute top-4 left-4'>
              <Buttons.DefaultButton
                className="!bg-transparent"
                onClick={() => navigate(-1)}
              >
                <ArrowLeftIcon className="icon" />
                <span className="text-white">Regresar</span>
              </Buttons.DefaultButton>
            </div>
            <div className="image-profile opacity-30">
              <div className="w-full h-full bg-gray-300 rounded-full flex items-center justify-center">
                <span className="text-4xl text-gray-500">👤</span>
              </div>
            </div>
          </div>
          <div className="description-profile">
            <div className="flex flex-col items-center justify-center min-h-[200px] space-y-4">
              <div className="text-center space-y-3">
                <h2 className="text-2xl font-semibold text-gray-600">{t('profile.notFound.title')}</h2>
                <p className="text-gray-500 max-w-md">
                  {t('profile.notFound.message')}
                </p>
                <button
                  onClick={() => window.history.back()}
                  className="mt-4 px-6 py-2 bg-gray-500 text-white rounded-lg hover:bg-gray-600 transition-colors"
                >
                  {t('profile.notFound.goBack')}
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    )
  }

  // Extract data from profileData
  const displayName = profileData.name
  const ratingValue = profileData?.score ?? 0
  const biographyText = profileData.biography
  const finishedEvents = metrics?.finished_events ?? 0
  const activeServices = profileData.services?.length ?? 0
  const suggestedPrice = Number(profileData?.suggested_price?.price || 0) ?? 0
  const yearsExperience = profileData.years_of_experience ?? 0
  const genres = profileData.music_genre_tags?.map((g) => g?.name)?.filter(Boolean) ?? []
  const gallery = (profileData.gallery ?? []) as any[]
  const instruments = profileData.instruments?.map((i) =>
    translateInstrument(i.instrument.description)
  )?.filter(Boolean) ?? []
  const languages = profileData.languages?.map((lang) => lang?.name) ?? []
  const country = profileData.country?.name ?? ''

  return (
    <div className={cn(styles)}>
      <div className="container-profile">
        {orderId && <Stepper className="sticky top-0 z-10 bg-white py-4 w-full" currentStep="scouting" />}

        <div
          className="relative h-48 w-full bg-cover bg-no-repeat bg-center rounded-b-2xl flex justify-center"
          style={{
            backgroundImage: profileData.cover_image
              ? `url(${profileData.cover_image})`
              : 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)'
          }}
        >
          <div className='absolute top-4 left-4'>
            <Buttons.DefaultButton
              className="!bg-transparent"
              onClick={() => navigate(-1)}
            >
              <ArrowLeftIcon className="icon" />
              <span className="text-white">Regresar</span>
            </Buttons.DefaultButton>
          </div>
          <div
            className="image-profile"
            style={{
              backgroundImage: profileData.profile_image
                ? `url(${profileData.profile_image})`
                : 'none',
              backgroundColor: profileData.profile_image ? 'transparent' : '#e5e7eb'
            }}
          >
            {!profileData.profile_image && (
              <svg
                className="w-16 h-16 text-gray-400 absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={1.5}
                  d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"
                />
              </svg>
            )}
            <Checkmark className="checkmark" />
          </div>
        </div>
        <div className="description-profile">
          <h1 className="font-bold text-3xl">{displayName}</h1>
          <div>
            {country && (
              <div className="flex justify-center align-center gap-2 my-2">
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24"
                  fill="purple" viewBox="0 0 24 24" >
                  <path d="M16 10c0-2.21-1.79-4-4-4s-4 1.79-4 4 1.79 4 4 4 4-1.79 4-4m-6 0c0-1.1.9-2 2-2s2 .9 2 2-.9 2-2 2-2-.9-2-2"></path><path d="M11.42 21.81c.17.12.38.19.58.19s.41-.06.58-.19c.3-.22 7.45-5.37 7.42-11.82 0-4.41-3.59-8-8-8s-8 3.59-8 8c-.03 6.44 7.12 11.6 7.42 11.82M12 4c3.31 0 6 2.69 6 6 .02 4.44-4.39 8.43-6 9.74-1.61-1.31-6.02-5.29-6-9.74 0-3.31 2.69-6 6-6"></path>
                </svg>
                <p className="text-gray-500">
                  {country}
                </p>
              </div>
            )}
          </div>
          <StarRating rating={ratingValue} />
          <p className="px-0 md:px-[10%] lg:px-[20%] mt-4 text-[#4E535C]">
            {biographyText}
          </p>
          <div className="flex flex-col md:flex-row justify-center items-center gap-3 md:gap-5 mt-5 px-4">
            <div className="flex-1 md:flex-none md:w-24 text-center md:border-r-2 border-gray-300 my-2 pl-2 pr-4">
              <p className="font-semibold">{finishedEvents}</p>
              <p className="font-light text-sm leading-tight">{t('profile.stats.finishedEvents')}</p>
            </div>
            <div className="flex-1 md:flex-none md:w-24 text-center md:border-r-2 border-gray-300 my-2 px-2 md:pl-2 md:pr-4">
              <p className="font-semibold">{activeServices}</p>
              <p className="font-light text-sm leading-tight">{t('profile.stats.activeServices')}</p>
            </div>
            {/* <div className="flex-1 md:flex-none md:w-24 text-center md:border-r-2 border-gray-300 my-2 px-2 md:pl-2 md:pr-4">
              <p className="font-semibold">{yearsExperience}</p>
              <p className="font-light text-sm leading-tight">{t('profile.stats.yearsExperience')}</p>
            </div> */}
            <div className={`flex-1 md:flex-none md:w-24 text-center ${orderId && isTalentHunter ? 'md:border-r-2' : ''} border-gray-300 my-2 px-2 md:pl-2 md:pr-4`}>
              <p className="font-semibold">${suggestedPrice}</p>
              <p className="font-light text-sm leading-tight">Precio</p>
            </div>
            {orderId && isTalentHunter &&
              <div className="flex justify-center my-auto w-full md:w-auto">
                <Buttons.DefaultButton
                  className="!bg-[#36DCDC] !px-6 md:!px-8 !py-3 w-full md:w-[120px]"
                  onClick={onHireClick}
                  isLoading={hireLoading}
                  disabled={isHired}
                >
                  <span className="text-[#023939] font-semibold">{
                    isHired
                      ? t('buttons.hired')
                      : t('buttons.hire')
                  }</span>
                </Buttons.DefaultButton>
              </div>
            }
          </div>
        </div>
        <div className="body-profile">
          <Box>
            <div className="flex flex-col md:flex-row">
              <div className="w-full md:w-8/12 lg:w-9/12">
                <p className="text-[#18243E] font-inter mb-2 font-semibold text-xl">
                  {t('profile.sections.aboutMe')}
                </p>
                <p className="text-[#4E535C]">{biographyText}</p>
                <div className="mt-5 mb-2">
                  <p className="font-medium text-[#8B93A0]">
                    {t('profile.sections.musicGenres')}
                  </p>
                  <div className="flex flex-wrap gap-2 mt-2">
                    {genres?.length > 0 ? (
                      genres.map((genre: string) => (
                        <Pill key={genre} name={capitalize(genre)} />
                      ))
                    ) : (
                      <p className="text-gray-400 italic text-sm">
                        {t('profile.empty.noGenres')}
                      </p>
                    )}
                  </div>
                </div>
                <div className="mt-5 mb-2">
                  <p className="font-medium text-[#8B93A0]">{t('profile.sections.experience')}</p>
                  <div className="flex flex-wrap gap-2 mt-2">
                    <YearsOfExperiencePill yearsOfExperience={yearsExperience} />
                  </div>
                  <div>
                    <p className="text-[#18243E] font-inter mb-2 font-semibold text-xl">
                      {t('profile.sections.gallery')}
                    </p>
                    <GalleryCarousel
                      gallery={gallery}
                      onImageClick={setLightboxImage}
                    />
                  </div>
                </div>
                <div className="mt-5 pb-5 mb-5 border-b-[1px] border-gray-200">
                  <p className="font-medium text-[#8B93A0]">{t('profile.sections.instruments')}</p>
                  <div className="flex flex-wrap gap-2 mt-2">
                    {instruments?.length > 0 ? (
                      instruments.slice(0, 5).map((instrument: string) => (
                        <Pill key={instrument} name={instrument} />
                      ))
                    ) : (
                      <p className="text-gray-400 italic text-sm">
                        {t('profile.empty.noInstruments')}
                      </p>
                    )}
                  </div>
                </div>
                <div className="mt-5 pb-5 mb-5 border-b-[1px] border-gray-200">
                  <p className="font-medium text-[#8B93A0]">{t('profile.sections.languages')}</p>
                  <div className="flex flex-wrap gap-2 mt-2">
                    {languages?.length > 0 ? (
                      languages.map((language: string) => (
                        <Pill key={language} name={language} />
                      ))
                    ) : (
                      <p className="text-gray-400 italic text-sm">
                        {t('profile.empty.noLanguages')}
                      </p>
                    )}
                  </div>
                </div>
                <div className="mt-5 pb-5 mb-5 border-b-[1px] border-gray-200">
                  <div className="flex items-center justify-between mb-2">
                    <p className="text-[#18243E] font-inter font-semibold text-xl">
                      {t('profile.sections.mainServices')}
                    </p>
                    {topServices.length > 0 && musicProjectId && (
                      <button
                        onClick={() => navigate(`/services/display/${musicProjectId}`)}
                        className="px-4 py-2 bg-violet-600 text-white text-sm font-medium rounded-lg hover:bg-violet-700 transition-colors"
                      >
                        {t('profile.actions.viewAllServices')}
                      </button>
                    )}
                  </div>
                  {servicesLoading ? (
                    <div className="flex items-center justify-center py-8">
                      <div className="animate-spin rounded-full h-6 w-6 border-b-2 border-violet-600"></div>
                      <span className="ml-2 text-gray-500 text-sm">{t('profile.empty.loadingServices')}</span>
                    </div>
                  ) : topServices.length > 0 ? (
                    <div className="flex flex-col gap-3 mt-3">
                      {topServices.map((service) => (
                        <ServiceCard key={service.id} service={service} />
                      ))}
                    </div>
                  ) : (
                    <div className="flex items-center justify-center py-8 bg-gray-50 rounded-lg border-2 border-dashed border-gray-200">
                      <div className="text-center">
                        <span className="text-4xl text-gray-300 mb-2 block">🎵</span>
                        <p className="text-gray-400 text-sm">
                          {t('profile.empty.noServicesAvailable')}
                        </p>
                      </div>
                    </div>
                  )}
                </div>
              </div>
              <div className="w-full md:w-4/12 lg:w-3/12 p-4">
                <div className="">
                  <PublicRightbarMetricsProfile musicProjectId={musicProjectId!} />
                </div>
              </div>
            </div>
          </Box>
        </div>
      </div>

      {/* Lightbox Modal */}
      {lightboxImage && (
        <ImageLightbox
          imageUrl={lightboxImage}
          onClose={() => setLightboxImage(null)}
          closeLabel={t('profile.actions.close')}
        />
      )}

      {/* Modal de confirmación */}
      <ConfirmModal
        open={showConfirmModal}
        title={t('profile.hireConfirmTitle', 'Confirmar contratación')}
        description={t('profile.hireConfirmDescription', { name: musicianName, amount: suggestedPrice })}
        confirmText={t('buttons.hire', 'Contratar')}
        cancelText={t('buttons.cancel', 'Cancelar')}
        onConfirm={() => {
          setShowConfirmModal(false)
          onHire()
        }}
        onCancel={() => setShowConfirmModal(false)}
        loading={hireLoading}
      />
    </div>
  )
}

export default MusicianPublicProfile