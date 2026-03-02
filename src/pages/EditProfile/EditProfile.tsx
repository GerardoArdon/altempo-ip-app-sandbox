import { useState, useMemo, useEffect, useRef } from 'react'
import { useTranslation } from 'react-i18next'
import cn from 'classnames'
import { Buttons, Inputs, Modals, OptimizedImage, Pill, StarRating } from '@/components'
import { CommonPageProps } from '@/types'
import Checked from '@assets/images/check-circles.png'
import Lock from '@assets/icons/square-lock.svg?react'
import Box from '../../components/Box/Box'
import styles from './styles'
// import Services from './components/Services'
import MusicianAccountType from '@assets/images/musician-account.webp'
import WeeklyTimePicker from './components/WeeklyTimePicker'
import ProfileTabs from './components/ProfileTabs'
import EditProfileTabContent from './components/EditProfileTabContent'
import StatsHeader from './components/StatsHeader'
import { useAuthStore } from '@/store/authStore'
import ImageProfile from '@assets/images/image-profile.webp'
import SeparatorLine from '@/components/Separator/SeparatorLine'
import { api } from '@/services/apiService'
import { useDiscographyStore } from './store/useDiscographyStore'
import { useTalentHunterCatalogsStore } from './store/useTalentHunterCatalogsStore'
import AvailabilityToggle from '@/components/AvailabilityToggle'
import { toast, Toaster } from 'sonner'
import { useOnboardingNavigation, useAuth } from '@/hooks'
import { useEffect as useReactEffect, useState as useReactState } from 'react'
import { GenericObject, toLabelValue } from '@/utils/convertObjects'
import { SelectOption } from '@/types'

export type TabKey = 'account' | 'project' | 'company'

const EditProfile: React.FC<CommonPageProps> = () => {
  const { t } = useTranslation('common')
  const [visibleModalDetailService, setVisibleModalDetailService] =
    useState(false)
  const [visibleModalInscription, setVisibleModalInscription] = useState(false)
  const [
    visibleModalInscriptionCompleted,
    setVisibleModalInscriptionCompleted
  ] = useState(false)

  const { user, musicProjectId } = useAuthStore()
  const { refreshProfile } = useAuth()
  const { completeCurrentStep } = useOnboardingNavigation()
  const { albums, singles, fetchAlbums, fetchSingles, hasFetchedProject, clearProjectData } = useDiscographyStore()
  const {
    catalogs: thCatalogs,
    loading: loadingCatalogs,
    fetchCatalogs: fetchTHCatalogs,
    departmentTypes,
    fetchDepartmentTypes
  } = useTalentHunterCatalogsStore()

  // Helper function to validate profile completion requirements
  const validateProfileCompletion = (): { isValid: boolean; missingFields: string[] } => {
    const missingFields: string[] = []
    
    if (!musicProjectId || !user) {
      return { isValid: false, missingFields: [t('profile.editProfile.toast.missingProject')] }
    }

    const musicProject = user.music_project?.find((mp: any) => mp.id === musicProjectId)
    if (!musicProject) {
      return { isValid: false, missingFields: [t('profile.editProfile.toast.missingProject')] }
    }

    // 1. Check for at least one musical genre
    if (!musicProject.music_genre_tags || musicProject.music_genre_tags.length === 0) {
      missingFields.push(t('profile.editProfile.toast.missingGenre'))
    }

    // 2. Check for at least one Album, EP, or Single
    const hasDiscography = (albums && albums.length > 0) || (singles && singles.length > 0)
    if (!hasDiscography) {
      missingFields.push(t('profile.editProfile.toast.missingDiscography'))
    }

    // 3. Check for profile image
    if (!musicProject.profile_image || musicProject.profile_image === '') {
      missingFields.push(t('profile.editProfile.toast.missingProfileImage'))
    }

    // 4. Check for cover image
    if (!musicProject.cover_image || musicProject.cover_image === '') {
      missingFields.push(t('profile.editProfile.toast.missingCoverImage'))
    }

    // 5. Check for biography
    if (!musicProject.biography || musicProject.biography.trim() === '') {
      missingFields.push(t('profile.editProfile.toast.missingBiography'))
    }

    return {
      isValid: missingFields.length === 0,
      missingFields
    }
  }

  const individualProject = useMemo(() => {
    return user?.music_project?.find((mp: any) => mp?.id === musicProjectId)
  }, [user, musicProjectId])

  const [genders, setGenders] = useReactState<SelectOption[]>([])
  const [availableLanguages, setAvailableLanguages] = useReactState<SelectOption[]>([])

  // Fetch profile on mount to ensure fresh data
  useReactEffect(() => {
    refreshProfile()
  }, [])

  // Fetch catalogs for Talent Hunters (shared between account & company tabs)
  useReactEffect(() => {
    if (user?.accountType === 'TALENT_HUNTER') {
      fetchTHCatalogs()
      fetchDepartmentTypes()
      // Fetch available languages for spoken_languages select
      api.get<{ results: { id: number; code: string; name: string }[] }>('/languages/')
        .then((res) => {
          setAvailableLanguages(res.data.results.map(l => ({ value: l.id, label: l.name })))
        })
        .catch(err => console.error('Error fetching languages:', err))
    }
  }, [user?.accountType, fetchTHCatalogs, fetchDepartmentTypes])
  
  useReactEffect(() => {
    if (user?.accountType === 'TALENT_HUNTER') {
      // Use genders from TH catalogs
      if (thCatalogs?.genders) {
        setGenders(thCatalogs.genders.map(g => {
          const numValue = Number(g.value)
          return { value: isNaN(numValue) ? (g.value || g.code || '') : numValue, label: g.label }
        }))
      }
      return
    }
    
    // Fetch genders catalog for musicians
    api.get<GenericObject[]>('/genders/')
      .then((res) => {
        const genderOptions = toLabelValue(res.data)
        setGenders(genderOptions)
      })
      .catch(err => console.error('Error fetching genders:', err))
  }, [user?.accountType, thCatalogs])

  type PersonalValues = {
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

  const [personalValues, setPersonalValues] = useState<PersonalValues>({
    name: user?.name || '',
    country: user?.country || 0,
    birth_date: user?.birthdate?.substring(0, 10) || '',
    phone_number: user?.phone || '',
    language: user?.language || 0,
    city: user?.city,
    address: user?.address,
    gender: typeof (user as any)?._gender?.id === 'number'
      ? (user as any)._gender.id
      : typeof user?.gender === 'number'
        ? user.gender
        : null,
    department_type_id: (user as any)?.department_type_id ?? null,
    position: (user as any)?.position_in_company || '',
    company: (user as any)?.company_name || '',
    languages: (user as any)?.languages || []
  })
  const [isLoadingPersonalValues, setIsLoadingPersonalValues] = useState(false)

  const handleChangePersonalValues = (field: string, value: number | string | null) => {
    if (field === "language") {
      // code
    }


    setPersonalValues((prev) => ({ ...prev, [field]: value }))
  }

  const onSubmitPersonalValues = () => {
    setIsLoadingPersonalValues(true)
    api.put(`/api/auth/profile/`, personalValues)
      .then(async () => {
        await refreshProfile()
        toast.success(t('profile.editProfile.toast.personalInfoUpdated'))
        
        // Complete onboarding step if all requirements are met
        const validation = validateProfileCompletion()
        if (validation.isValid) {
          await completeCurrentStep({
            showContinuePrompt: true,
            autoRedirect: false
          })
        }
      })
      .catch((error) => {
        console.error('Error updating personal values:', error)

        if (error?.response?.status === 500) {
          toast.error(t('profile.editProfile.toast.serverError'))
        } else if (error?.response?.status === 400) {
          toast.error(t('profile.editProfile.toast.invalidData'))
        } else if (error?.response?.status === 401 || error?.response?.status === 403) {
          toast.error(t('profile.editProfile.toast.noPermission'))
        } else if (error?.response?.data?.message) {
          toast.error(error.response.data.message)
        } else {
          toast.error(t('profile.editProfile.toast.updateError'))
        }
      })
      .finally(() => {
        setIsLoadingPersonalValues(false)
      })
  }

  const registerValues = {
    email: user?.email,
    password: '',
    username: user?.username || ''
  }

  const [projectValues, setProjectValues] = useState({
    biography: individualProject?.biography || '',
    name: individualProject?.name || user?.name || '',
    years_of_experience: individualProject?.years_of_experience ?? '',
    gallery: (individualProject?.gallery || []).map((g: any) => g?.image).filter(Boolean),
    profile_image: individualProject?.profile_image || '',
    cover_image: individualProject?.cover_image || '',
    languages: individualProject?.languages || []
  })

  const handleChangeProjectValues = (field: string, value: any) => {
    setProjectValues((prev) => ({ ...prev, [field]: value }))
  }

  const [isLoadingProjectValues, setIsLoadingProjectValues] = useState(false)

  const handleSubmitProjectValues = () => {
    setIsLoadingProjectValues(true)
    
    // Extract language IDs from LanguageTag objects
    const languageIds = projectValues.languages.map((lang: any) => 
      typeof lang === 'number' ? lang : lang.id
    )
    
    api.patch(`/api/musician/projects/${musicProjectId}/`, {
      // ignore cover_image, profile_image, and gallery here as they are handled separately
      biography: projectValues.biography,
      name: projectValues.name,
      years_of_experience: projectValues.years_of_experience,
      languages: languageIds
    })
      .then(async () => {
        await refreshProfile()
        toast.success(t('profile.editProfile.toast.projectInfoUpdated'))
        
        // Complete onboarding step if all requirements are met
        const validation = validateProfileCompletion()
        if (validation.isValid) {
          await completeCurrentStep({
            showContinuePrompt: true,
            autoRedirect: false
          })
        } else {
          // Show helpful message about missing fields
          toast.info(t('profile.editProfile.toast.profileCompleteInfo', { fields: validation.missingFields.join(', ') }))
        }
      })
      .catch((error) => {
        console.error('Error updating project values:', error)

        // Handle different error status codes
        if (error?.response?.status === 500) {
          toast.error(t('profile.editProfile.toast.serverError'))
        } else if (error?.response?.status === 400) {
          toast.error(t('profile.editProfile.toast.invalidData'))
        } else if (error?.response?.status === 401 || error?.response?.status === 403) {
          toast.error(t('profile.editProfile.toast.noPermission'))
        } else if (error?.response?.data?.message) {
          toast.error(error.response.data.message)
        } else {
          toast.error(t('profile.editProfile.toast.updateError'))
        }
      })
      .finally(() => {
        setIsLoadingProjectValues(false)
      })
  }

  const [activeTab, setActiveTab] = useState<TabKey>('project')
  const previousProjectId = useRef<number | null>(null)

  // Update projectValues when individualProject changes
  useEffect(() => {
    if (individualProject) {
      setProjectValues({
        biography: individualProject?.biography || '',
        name: individualProject?.name || user?.name || '',
        years_of_experience: individualProject?.years_of_experience ?? '',
        gallery: (individualProject?.gallery || []).map((g: any) => g?.image).filter(Boolean),
        profile_image: individualProject?.profile_image || '',
        cover_image: individualProject?.cover_image || '',
        languages: individualProject?.languages || []
      })
    }
  }, [individualProject, user?.name])

  // Clear data when switching to a different project
  useEffect(() => {
    if (previousProjectId.current !== null &&
      previousProjectId.current !== musicProjectId &&
      previousProjectId.current !== undefined) {
      clearProjectData(previousProjectId.current)
    }
    previousProjectId.current = musicProjectId || null
  }, [musicProjectId, clearProjectData])

  // verificando si el usuario es un talent hunter
  useEffect(() => {
    if (user?.accountType === 'TALENT_HUNTER') {
      setActiveTab('account')
    }
  }, [user])


  useEffect(() => {
    if (!musicProjectId || hasFetchedProject(musicProjectId)) return
    const fetchInitialAlbums = async () => {
      await fetchAlbums(musicProjectId)
    }
    fetchInitialAlbums()
  }, [musicProjectId, fetchAlbums, hasFetchedProject])

  useEffect(() => {
    if (!musicProjectId || hasFetchedProject(musicProjectId)) return
    const fetchInitialSingles = async () => {
      await fetchSingles(musicProjectId)
    }
    fetchInitialSingles()
  }, [musicProjectId, fetchSingles, hasFetchedProject])



  return (
    <div className={cn(styles)}>
      <div className="container-profile">
        {
          user?.accountType !== "TALENT_HUNTER" && (
            <AvailabilityToggle />
          )
        }
        <div>
          <h1 className="md:text-4xl text-2xl font-bold">{t('profile.editProfile.title')}</h1>
          <br />
          <p className="text-gray-500">{t('profile.editProfile.description')}</p>
        </div>
        <SeparatorLine />
        {
          user?.accountType !== "TALENT_HUNTER" && (
            <StatsHeader servicesCount={individualProject?.number_courses || 0} rating={individualProject?.score || 0} timeOnPlatform={t('profile.editProfile.timeOnPlatform.month', { count: 1 })} />
          )
        }
        <ProfileTabs
          active={activeTab}
          onChange={setActiveTab}
          isTalentHunter={user?.accountType === 'TALENT_HUNTER'}
        />
        <div className="body-profile">
          <Box>
            <div className="w-full">
              <EditProfileTabContent
                activeTab={activeTab}
                user={user}
                personalValues={personalValues}
                handleChangePersonalValues={handleChangePersonalValues}
                onSubmitPersonalValues={onSubmitPersonalValues}
                isLoadingPersonalValues={isLoadingPersonalValues}
                genders={genders}
                registerValues={registerValues}
                projectValues={projectValues}
                handleChangeProjectValues={handleChangeProjectValues}
                isLoadingProjectValues={isLoadingProjectValues}
                handleSubmitProjectValues={handleSubmitProjectValues}
                individualProject={individualProject}
                musicProjectId={musicProjectId}
                albums={albums}
                singles={singles}
                thCatalogs={thCatalogs}
                loadingCatalogs={loadingCatalogs}
                departmentTypes={departmentTypes}
                availableLanguages={availableLanguages}
              />
            </div>
          </Box>
        </div>
      </div>
      {visibleModalDetailService && (
        <Modals.InfoModal
          title="Detalle de servicio"
          isOpen={visibleModalDetailService}
          onClose={() => setVisibleModalDetailService(false)}
        >
          <div className="overflow-y-auto h-[75vh] w-[103%] pr-5">
            <OptimizedImage
              className="card-image rounded-xl h-52 w-full object-cover mb-5"
              src={MusicianAccountType}
              priority={true}
              blur={true}
              loading="lazy"
            />
            <div className="info-modal mb-5">
              <p className="text-4xl font-semibold mb-5">
                Grabación de mensaje radial
              </p>
              <div className="flex justify-between">
                <StarRating rating={4.5} />
                <p className="text-main-500 font-bold">$20.00</p>
              </div>
            </div>
            <div className="flex gap-5 mb-5">
              <Buttons.DefaultButton
                className="!bg-[#36DCDC] !px-5 !py-2 !w-full"
                type="button"
                onClick={() => {
                  setVisibleModalDetailService(false)
                  setVisibleModalInscription(true)
                }}
              >
                <span className="text-[#023939]">Contratar</span>
              </Buttons.DefaultButton>
              <Buttons.DefaultButton
                className="!border-2 !border-gray-300 !px-5 !py-2 !w-full"
                type="button"
                onClick={() => {
                  setVisibleModalDetailService(false)
                  setVisibleModalInscription(true)
                }}
              >
                <span className="text-[#023939]">Enviar correo</span>
              </Buttons.DefaultButton>
            </div>
            <p className="font-normal text-sm text-[#4E535C] mb-3">
              This is a sample of biography. This includes detailed account of a
              person's life, written by another person.
            </p>
            <p className="font-normal text-sm text-[#4E535C] mb-5">Incluye</p>
            <ul className="list-disc ml-5 text-sm">
              <li>Guión para comercial</li>
              <li>Prueba de sonido</li>
              <li>Melodia principal</li>
              <li>Composición de anuncio</li>
            </ul>

            <div>
              <p className="text-md font-semibold my-5">Disponibilidad</p>
              <WeeklyTimePicker />
            </div>
          </div>
        </Modals.InfoModal>
      )}
      {visibleModalInscription && (
        <Modals.InfoModal
          title="Inscripción del curso"
          isOpen={visibleModalInscription}
          onClose={() => setVisibleModalInscription(false)}
          style="!max-w-[90%] md:!max-w-[85vw]"
        >
          <div className="md:flex overflow-y-auto">
            <div className="md:w-6/12">
              <div className="max-h-[75vh]">
                <div className="md:border-r-2 md:border-r-gray-200">
                  <div className="purchase-details">
                    <p className="text-xl font-semibold mb-5">
                      Detalles de la compra
                    </p>
                    <div className="bg-gray-50 p-4 border-t-2 border-t-gray-200">
                      <div className="mb-4">
                        <p className="text-sm text-gray-400 mb-2">
                          Acerca del curso
                        </p>
                        <Box>
                          <div className="flex gap-5 items-center mb-2">
                            <p className="text-xl font-medium">
                              Grabación de mensaje radial
                            </p>
                            <div className="bg-secondary-200 rounded-xl px-3 py-1">
                              <span className="text-xs text-secondary-500">
                                Intermedio
                              </span>
                            </div>
                          </div>
                          <p className="text-xs">
                            Clases completas para aprender a tocar piano en el
                            menor tiempo posible
                          </p>
                        </Box>
                      </div>
                      <div className="mb-4">
                        <p className="text-sm text-gray-400 mb-2">
                          Detalles seleccionados
                        </p>
                        <Box>
                          <div className="flex gap-5 items-center mb-2">
                            <p className="font-medium">Grupo 1</p>
                          </div>
                          <p className="text-xs">Miércoles | 8:00 - 9:00 am</p>
                        </Box>
                      </div>
                      <div className="mb-4">
                        <p className="text-sm text-gray-400 mb-2">
                          Acerca del maestro
                        </p>
                        <Box>
                          <div className="description-profile">
                            <div className="flex">
                              <OptimizedImage
                                src={ImageProfile}
                                className="h-[55px] w-[55px] object-cover rounded-full"
                              />
                              <div className="ml-2">
                                <h1 className="font-bold text-xl">
                                  {individualProject?.name || user?.name}
                                </h1>
                                <StarRating rating={4.5} />
                              </div>
                            </div>
                            <p className="mt-1 text-md text-[#4E535C]">
                              {individualProject?.biography}
                            </p>
                          </div>
                        </Box>
                      </div>
                    </div>
                  </div>
                  <div className="mt-5 pb-5 border-b-2 border-b-gray-200 pr-5">
                    <p className="text-xl font-semibold mb-5">
                      Resumen de la orden
                    </p>

                    <table className="w-full mr-2">
                      <tr>
                        <td className="py-1">item</td>
                        <td className="py-1 text-end pr-4">$0.00</td>
                      </tr>
                      <tr>
                        <td className="py-1">Subtotal</td>
                        <td className="py-1 text-end pr-4">$0.00</td>
                      </tr>
                      <tr>
                        <td className="py-1 text-main-500">Descuento</td>
                        <td className="py-1 text-main-500 text-end pr-4">
                          -$0.00
                        </td>
                      </tr>
                      <tr className="border-none">
                        <td className="py-1 text-white bg-main-500 p-4 rounded-s-xl">
                          <span>Total</span>
                        </td>
                        <td className="py-1 text-white bg-main-500 text-end pr-4 rounded-e-xl">
                          $0.00
                        </td>
                      </tr>
                    </table>
                  </div>
                  <div className="mt-5 pb-5 border-b-2 border-b-gray-200 pr-5">
                    <p className="text-xl font-semibold mt-5">
                      Resumen de la orden
                    </p>
                    <p>
                      Si posees un cupón de descuento, puedes ingresarlo aquí
                      para validarlo.
                    </p>
                    <Inputs.Text
                      label="Código de descuento"
                      name="name"
                      onChange={() => null}
                      className="mt-2"
                    />
                  </div>
                  <div className="mt-5 pb-5 border-b-2 border-b-gray-200 pr-5">
                    <p className="text-xl font-semibold mt-5">
                      Equipo de sonido
                    </p>
                    <p>
                      Si no cuentas con equipo de sonido o de iluminación te
                      podemos ayudar a conseguirlo.
                    </p>
                    <Inputs.Text
                      label="Depósito para equipo"
                      name="name"
                      onChange={() => null}
                      className="mt-2"
                    />
                    <p className="text-main-500 text-xs mt-2 italic">
                      El costo final puede variar dependiendo de disponibilidad.
                      Este costo es un depósito inicial para poder buscar el
                      equipo necesario.
                    </p>
                  </div>
                  <div className="mt-5 pb-5 pr-5">
                    <p className="text-xl font-semibold mt-5">Tipo de pago</p>

                    <div className="border-[1px] border-main-500 p-3 rounded-xl mt-2 relative">
                      <Buttons.Checkbox
                        checked={true}
                        label="Pago unico"
                        onChange={() => null}
                      />
                      <p className="absolute right-5 top-2 font-bold text-secondary-400">
                        $33.99
                      </p>
                      <p className="text-xs pl-7 text-gray-400 pt-1">
                        Realiza una única compra de este músico, si quieres un
                        nuevo servicio, lo compraras individual de nuevo.
                      </p>
                    </div>

                    <div className="p-3 rounded-xl mt-2 relative">
                      <Buttons.Checkbox
                        checked={false}
                        label="Pago unico"
                        onChange={() => null}
                      />
                      <p className="absolute right-5 top-2 font-bold text-secondary-400">
                        $59.99
                      </p>
                      <p className="text-xs pl-7 text-gray-400 pt-1">
                        Realiza una única compra de este músico, si quieres un
                        nuevo servicio, lo compraras individual de nuevo.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className="md:w-6/12 px-5">
              <div className="pb-5">
                <p className="text-xl font-semibold mb-5">Método de pago</p>
                <Inputs.Text
                  label="Correo electrónico"
                  name="email"
                  className="mb-3"
                  onChange={() => null}
                />
                <Inputs.Text
                  label="Número de tarjeta"
                  name="email"
                  className="mb-3"
                  onChange={() => null}
                />
                <Inputs.Text
                  label="Nombre de tarjeta"
                  name="email"
                  className="mb-3"
                  onChange={() => null}
                />
                <div className="flex gap-5">
                  <Inputs.Text
                    label="Exp"
                    name="email"
                    className="mb-3"
                    onChange={() => null}
                  />

                  <Inputs.Text
                    label="CVV"
                    name="email"
                    className="mb-3"
                    onChange={() => null}
                  />
                </div>
                <Buttons.RadioButton
                  label="Guardar tarjeta para siguientes cobros"
                  checked={true}
                  onChange={() => null}
                />

                <div className="my-5 py-5 border-y-[1px] border-y-gray-300">
                  <Buttons.DefaultButton
                    className="!bg-[#36DCDC] !py-3 !w-full"
                    type="button"
                    onClick={() => {
                      setVisibleModalInscription(false)
                      setTimeout(() => {
                        setVisibleModalInscriptionCompleted(true)
                      }, 200)
                    }}
                  >
                    <span className="text-[#023939]">Completar compra</span>
                  </Buttons.DefaultButton>
                </div>

                <div>
                  <div className="flex gap-1">
                    <Lock />
                    <p>Compra segura</p>
                  </div>
                  <p className="text-xs font-light text-gray-400">
                    Cada transacción que realices en nuestra plataforma esta
                    protegida por lineamientos internacionales.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </Modals.InfoModal>
      )}
      {visibleModalInscriptionCompleted && (
        <Modals.InfoModal
          title=""
          isOpen={visibleModalInscriptionCompleted}
          style="!max-w-[90%] md:!max-w-[55vw]"
          onClose={() => setVisibleModalInscriptionCompleted(false)}
        >
          <div className="overflow-y-auto max-h-[85vh] w-full pr-5">
            <OptimizedImage
              className="card-image block mx-auto"
              src={Checked}
              priority={true}
              blur={true}
              loading="lazy"
            />
            <div className="info-modal mb-5">
              <p className="text-4xl font-semibold mb-5 text-center">
                Servicio adquirido
              </p>
              <p className="text-center text-gray-400 font-light mb-5 text-sm">
                Gracias por contratar los servicios de Joh Doe, sabemos que
                brindara todo lo que necesitas.
              </p>

              <Box>
                <p className="text-gray-400 mb-5 text-md">
                  Servicio contratado
                </p>

                <Box>
                  <p className="text-sm">Grabación de mensaje radial</p>
                  <div className="flex flex-wrap gap-2 mt-3">
                    <Pill name="Country" />
                    <Pill name="Punk" />
                    <Pill name="Soundtracks" />
                  </div>
                </Box>

                <p className="text-gray-400 mt-5 text-md">Músico contratado</p>

                <Box>
                  <p>Ralph Edwards</p>
                  <p className="text-gray-400 font-light mt-2 text-sm">
                    This is a sample of biography. This includes detailed
                    account of a person's life, written by another person. It
                    typically covers the individual's life history,
                    achievements, experiences, and significant events.
                  </p>
                </Box>

                <p className="text-gray-400 mt-5 text-md">
                  Detalles seleccionados
                </p>

                <Box>
                  <p className="text-gray-400">
                    Miércoles Agosto 25, 2024 | 8:00 - 9:00 am
                  </p>
                </Box>
              </Box>
            </div>
          </div>
        </Modals.InfoModal>
      )}

      {/* Toast notifications */}
      <Toaster position="bottom-right" richColors />
    </div>
  )
}

export default EditProfile
