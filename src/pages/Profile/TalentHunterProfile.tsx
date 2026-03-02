/* eslint-disable max-len */
import cn from 'classnames'
import { Buttons } from '@/components'
import { IKeyDatesProfile, IListDemografyProfile, TYPES_CONTRACTING_MODALY, TYPES_FRECUENCY_CHOICES, UserProfile } from '@/types'
import BackgroundProfile from '@assets/images/background-profile.webp'
import ImageProfile from '@assets/images/image-profile.webp'
import Checkmark from '@assets/icons/checkmark.svg?react'
import Box from './components/Box'
import Pill from './components/Pill'
import styles from './styles'
import { useEffect, useRef, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAuthStore } from '@/store/authStore'
import { api } from '@/services/apiService'
import { isSuccessStatusCode } from '@/utils/apiUtils'
import { getPermissionsByAccountType, isGroupMusicProject } from '@/utils/profileUtils'
import PersonalInformationSection from './components/PersonalInformationSection'
import { COUNTRIES } from '@/utils/countries'
import ArrowLeftIcon from '@assets/icons/arrow-left-white.svg?react'

const TalentHunterProfile = () => {
    const navigate = useNavigate()
    const { user, setUser, musicProjectId } = useAuthStore()
    const [isLoading, setIsLoading] = useState<boolean>(true)
    const [demografies, setDemografies] = useState<IListDemografyProfile[]>([])
    const [keyDates, setKeyDates] = useState<IKeyDatesProfile[]>([])
    const isFetching = useRef<boolean>(false)

    useEffect(() => {
        const init = async () => {
            if (user) {
                setIsLoading(false)
                return
            }
            if (isFetching.current) return
            isFetching.current = true
            setIsLoading(true)
            try {
                const response = await api.get<UserProfile>('/auth/profile/')

                if (response && isSuccessStatusCode(response.status)) {
                    const data = response.data as UserProfile
                    const currentProjectId = musicProjectId || data?.music_project?.[0]?.id || 0
                    const permissions =
                        (data as any)?.permissions ||
                        getPermissionsByAccountType(
                            (data as any)?.accountType,
                            false,
                            isGroupMusicProject(data, currentProjectId)
                        )
                    setUser({ ...(data as UserProfile), permissions } as UserProfile)
                } else {
                    console.error(response?.message || 'Error fetching profile')
                }
            } catch (err) {
                // apiService already handles 401 by logging out and redirecting
                console.error('Failed to load profile', err)
            } finally {
                setIsLoading(false)
                isFetching.current = false
            }
        }
        init()
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [])

    const handleDemografies = async () => {
        try {
            const response = await api.get<{ results: IListDemografyProfile[] }>(`/list-demografy-profile/`)
            setDemografies(response.data.results)
        } catch (error) {
            console.error(error)
        }
    }

    const handleKeyDates = async () => {
        try {
            const response = await api.get<{ results: IKeyDatesProfile[] }>(`/list-keydates-profile/`)
            setKeyDates(response.data.results)
        } catch (error) {
            console.error(error)
        }
    }

    useEffect(() => {
        handleDemografies()
        handleKeyDates()
    }, [])

    if (isLoading) {
        return (
            <div className={cn(styles, 'flex items-center justify-center min-h-[50vh]')}>Cargando perfil…</div>
        )
    }
    // UI-only convenience: some fields displayed here may not be part of the strict UserProfile type yet
    const profile = user

    const individualProject = profile?.music_project?.find((p) => p.id === musicProjectId)

    // Check if current project is INDIVIDUAL type
    const isIndividualProject = individualProject?.project_type?.name === 'INDIVIDUAL'

    const displayName: string | undefined = individualProject?.name || profile?.name
    const biographyText = individualProject?.biography
    return (
        <div className={cn(styles)}>
            <div className="container-profile mb-8">
                <div
                    className="relative h-48 w-full bg-cover bg-no-repeat bg-center rounded-b-2xl flex justify-center"
                    style={{ backgroundImage: `url(${individualProject?.cover_image || BackgroundProfile})` }}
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
                        style={{ backgroundImage: `url(${individualProject?.profile_image || ImageProfile})` }}
                    >
                        <Checkmark className="checkmark" />
                    </div>
                </div>
                <div className="description-profile">
                    <h1 className="font-bold text-3xl">{displayName}</h1>
                    {/* <StarRating rating={ratingValue} /> */}
                    <p className="px-0 md:px-[10%] lg:px-[20%] mt-4 text-[#4E535C]">
                        {biographyText}
                    </p>

                    <div className="flex justify-center items-center gap-5 mt-5">
                        <div>
                            <Buttons.OutlineButton
                                className="cancel-button"
                                type="button"
                                onClick={() => navigate('/edit-profile')}
                                disabled={isLoading}
                            >
                                <span className="paragraph-base">Editar perfil</span>
                            </Buttons.OutlineButton>
                        </div>
                    </div>
                </div>
                <div className="body-profile">
                    <Box>
                        <div className="flex flex-col md:flex-row">
                            <div className="w-full">
                                {/* Personal Information Section - Only for INDIVIDUAL projects */}
                                {isIndividualProject && user && (
                                    <PersonalInformationSection user={user} />
                                )}

                                <div className='grid grid-cols-1 md:grid-cols-2 border-b border-gray-200 mb-4 md:mb-8'>
                                    <p className="text-[#18243E] font-inter mb-2 font-semibold text-xl">
                                        Acerca de mí
                                    </p>
                                    <div className="mt-5 mb-2">
                                        <p className="font-medium text-[#8B93A0]">
                                            Cargo
                                        </p>
                                        <div className="flex flex-wrap gap-2 mt-2">
                                            {profile?.role_company}
                                        </div>
                                    </div>

                                    <div className="mt-5 mb-2">
                                        <p className="font-medium text-[#8B93A0]">Industria</p>
                                        <div className="flex flex-wrap gap-2 mt-2">
                                            Hotelero
                                        </div>
                                    </div>
                                    <div className="mt-5 pb-5 mb-5 ">
                                        <p className="font-medium text-[#8B93A0]">Verticales</p>
                                        <div className="flex flex-wrap gap-2 mt-2">
                                            {profile?.category ? (
                                                <Pill name={profile.category?.display_name} />
                                            ) : (
                                                <p className="text-gray-400 italic text-sm">
                                                    No se han especificado instrumentos
                                                </p>
                                            )}
                                        </div>
                                    </div>


                                    <div className="mt-5 pb-5">
                                        <p className="font-medium text-[#8B93A0]">Area de trabajo</p>
                                        <div className="flex flex-wrap gap-2 mt-2">
                                            {(profile?.subcategories && profile?.subcategories?.length > 0) ? (
                                                profile?.subcategories.map((item) => (
                                                    <Pill key={item.id} name={item.display_name} />
                                                ))
                                            ) : (
                                                <p className="text-gray-400 italic text-sm">
                                                    No se han especificado idiomas
                                                </p>
                                            )}
                                        </div>
                                    </div>
                                </div>

                                <div className='grid grid-cols-1 md:grid-cols-2 border-b border-gray-200 mb-4 md:mb-8'>
                                    <p className="text-[#18243E] font-inter mb-2 font-semibold text-xl">
                                        Presupuesto y condiciones
                                    </p>
                                    <div className="mt-5 mb-2">
                                        <p className="font-medium text-[#8B93A0]">Modalidad de contratacion</p>
                                        <div className="flex flex-wrap gap-2 mt-2">
                                            {TYPES_CONTRACTING_MODALY.find(item => item.value === profile?.contracting_modalty)?.label}
                                        </div>
                                    </div>
                                    <div className="mt-5 pb-5 mb-5">
                                        <p className="font-medium text-[#8B93A0]">Demografìa principal</p>
                                        <div className="flex flex-wrap gap-2 mt-2">
                                            {demografies?.length > 0 ? (
                                                demografies.map((item) => (
                                                    <Pill key={item.id} name={item.is_other ? item.other_name : item.demografy.name} />
                                                ))
                                            ) : (
                                                <p className="text-gray-400 italic text-sm">
                                                    No se han especificado instrumentos
                                                </p>
                                            )}
                                        </div>
                                    </div>
                                </div>

                                <div className='grid grid-cols-1 md:grid-cols-2 md:mb-4'>
                                    <div>
                                        <p className="text-[#18243E] font-inter mb-2 font-semibold text-xl">
                                            Localidad y logistica
                                        </p>
                                        <div className="mt-5 mb-2">
                                            <p className="font-medium text-[#8B93A0]">
                                                Dirección
                                            </p>
                                            <div className="flex flex-wrap gap-2 mt-2">
                                                {profile?.address}
                                            </div>
                                        </div>
                                        <div className="mt-5 mb-2">
                                            <p className="font-medium text-[#8B93A0]">
                                                Ciudad
                                            </p>
                                            <div className="flex flex-wrap gap-2 mt-2">
                                                {profile?.city}
                                            </div>
                                        </div>
                                        <div className="mt-5 mb-2">
                                            <p className="font-medium text-[#8B93A0]">
                                                País
                                            </p>
                                            <div className="flex flex-wrap gap-2 mt-2">
                                                {COUNTRIES.find(item => item.id == profile?.country)?.name}
                                            </div>
                                        </div>
                                    </div>
                                    <div>
                                        <p className="text-[#18243E] font-inter mb-2 font-semibold text-xl">
                                            Frecuencia y Agenda
                                        </p>
                                        <div className="mt-5 mb-2">
                                            <p className="font-medium text-[#8B93A0]">
                                                Frecuencia estimada de agenda
                                            </p>
                                            <div className="flex flex-wrap gap-2 mt-2">
                                                {TYPES_FRECUENCY_CHOICES.find(item => item.value === profile?.frecuency)?.label}
                                                {profile?.frecuency}
                                            </div>
                                        </div>
                                        <div className="mt-5 pb-5 mb-5">
                                            <p className="font-medium text-[#8B93A0]">
                                                Fechas claves o temporadas relevantes
                                            </p>
                                            <div className="flex flex-wrap gap-2 mt-2">
                                                {keyDates?.length > 0 ? (
                                                    keyDates.map((item) => (
                                                        <Pill key={item.id} name={item.is_other ? item.other_name : item.key_dates.name} />
                                                    ))
                                                ) : (
                                                    <p className="text-gray-400 italic text-sm">
                                                        No se han especificado instrumentos
                                                    </p>
                                                )}
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </Box>
                </div>
            </div>
        </div>
    )
}

export default TalentHunterProfile
