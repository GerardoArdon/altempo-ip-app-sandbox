import { useNavigate, useSearchParams } from 'react-router-dom'
import cn from 'classnames'
import { Buttons, Footer, Navbar, Inputs, Loader } from '@/components'
import { ContentLayouts } from '@/Layouts'
import useMusicianProfileType from './hooks/useMusicianProfileType'
import styles from './styles'
import { useState, useEffect } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { api } from '@/services/apiService'
import { PropsApiResponse, ResultsApiResponse } from '@/types'
import { isSuccessStatusCode } from '@/utils/apiUtils'
import { useAuthStore } from '@/store/authStore'

import IndividualMusicianImg from '@assets/images/signup-carousel-img-1.webp'
import MusicGroupImg from '@assets/images/signup-carousel-img-2.webp'
import InvitationSelector from './components/InvitationSelector'

type MusicianAccountTypeLocal = {
    id: number
    display_name: string
    image: string
}

const musicianAccountTypes: MusicianAccountTypeLocal[] = [
    {
        id: 1,
        display_name: 'Músico Individual',
        image: IndividualMusicianImg
    },
    {
        id: 2,
        display_name: 'Grupo Musical',
        image: MusicGroupImg
    }
]

const MusicianProfileType = () => {
    const navigate = useNavigate()
    const [searchParams] = useSearchParams()
    const { isLoading, isDone, createdProject, handleProfileTypeSelection } = useMusicianProfileType()
    const { selectedServices } = useAuthStore()
    
    // Check if this is for creating a new project (existing user) or initial signup
    const isCreatingNewProject = searchParams.get('mode') === 'create'
    
    // State for the three-step flow when creating new projects: type → name → services
    const [selectedProfileType, setSelectedProfileType] = useState<number | null>(null)
    const [projectName, setProjectName] = useState('')
    const [currentStep, setCurrentStep] = useState<'type' | 'name' | 'services'>('type')
    // Initialize with persisted selected services for new user onboarding, empty for new project creation
    const [selectedServiceIds, setSelectedServiceIds] = useState<number[]>(
        isCreatingNewProject ? [] : selectedServices || []
    )
    
    // Services data
    const [loadingServices, setLoadingServices] = useState(false)
    const [services, setServices] = useState<ResultsApiResponse[]>([])

    // Fetch services when component mounts
    useEffect(() => {
        const fetchServices = async () => {
            try {
                setLoadingServices(true)
                const response = await api.get<PropsApiResponse>('/categories/')
                if (isSuccessStatusCode(response?.status)) {
                    setServices(response.data.results)
                }
            } catch (error) {
                console.error('Error fetching services:', error)
            } finally {
                setLoadingServices(false)
            }
        }
        
        if (isCreatingNewProject) {
            fetchServices()
        }
    }, [isCreatingNewProject])

    // Sync with persisted selected services from auth store (for new user onboarding)
    useEffect(() => {
        if (!isCreatingNewProject && selectedServices) {
            setSelectedServiceIds(selectedServices)
        }
    }, [selectedServices, isCreatingNewProject])

    const handleTypeSelection = (profileTypeId: number) => {
        if (isCreatingNewProject) {
            // For existing users creating new projects, go to name step
            setSelectedProfileType(profileTypeId)
            setCurrentStep('name')
        } else {
            // For new user signup, proceed directly
            handleProfileTypeSelection(profileTypeId)
        }
    }

    const handleNameContinue = () => {
        if (projectName.trim()) {
            setCurrentStep('services')
        }
    }

    const handleServiceToggle = (serviceId: number) => {
        setSelectedServiceIds(prev => {
            if (prev.includes(serviceId)) {
                return prev.filter(id => id !== serviceId)
            } else {
                return [...prev, serviceId]
            }
        })
    }

    const handleCreateProject = () => {
        if (selectedProfileType && projectName.trim()) {
            // Pass selected services directly to the hook instead of setting in store first
            handleProfileTypeSelection(selectedProfileType, projectName.trim(), selectedServiceIds)
        }
    }

    const handleBackFromName = () => {
        setCurrentStep('type')
        setSelectedProfileType(null)
        setProjectName('')
    }

    const handleBackFromServices = () => {
        setCurrentStep('name')
        // Only reset selected services for new project creation, not for new user onboarding
        if (isCreatingNewProject) {
            setSelectedServiceIds([])
        }
    }

    // Step indicator component
    const StepIndicator = () => {
        const steps = ['Tipo', 'Nombre', 'Servicios']
        const currentStepIndex = steps.indexOf(
            currentStep === 'type' ? 'Tipo' : 
            currentStep === 'name' ? 'Nombre' : 'Servicios'
        )

        return (
            <div className="flex justify-center mb-8">
                <div className="flex items-center space-x-4">
                    {steps.map((step, index) => (
                        <div key={step} className="flex items-center">
                            <div className={`
                                w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium
                                ${index <= currentStepIndex 
                                    ? 'bg-violet-600 text-white' 
                                    : 'bg-gray-200 text-gray-500'
                                }
                            `}>
                                {index + 1}
                            </div>
                            <span className={`ml-2 text-sm font-medium ${
                                index <= currentStepIndex ? 'text-violet-600' : 'text-gray-500'
                            }`}>
                                {step}
                            </span>
                            {index < steps.length - 1 && (
                                <div className={`w-8 h-0.5 ml-4 ${
                                    index < currentStepIndex ? 'bg-violet-600' : 'bg-gray-200'
                                }`} />
                            )}
                        </div>
                    ))}
                </div>
            </div>
        )
    }

    return (
        <>
            {
                isDone ? (
                    <ContentLayouts.StandardLayout
                        navbarContent={<Navbar backAction={() => navigate(-1)} />}
                        footerContent={<Footer />}
                        className="w-full max-w-4xl"
                    >
                        <div className="flex flex-col items-center justify-center h-full text-center p-8">
                            <svg
                                xmlns="http://www.w3.org/2000/svg"
                                className="h-24 w-24 text-green-500"
                                fill="none"
                                viewBox="0 0 24 24"
                                stroke="currentColor"
                            >
                                <path
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    strokeWidth={2}
                                    d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
                                />
                            </svg>
                            <h1 className="heading-3 mt-4">¡Listo!</h1>
                            <p className="paragraph-base mt-2">
                                Tu perfil ha sido registrado con éxito.
                            </p>
                            <Buttons.DefaultButton
                                onClick={() => {
                                    if (createdProject && isCreatingNewProject) {
                                        // If we just created a project, navigate to it
                                        navigate(`/music?projectId=${createdProject.id}`)
                                    } else {
                                        // Default navigation for new user signup
                                        navigate('/music')
                                    }
                                }}
                                className="mt-8"
                            >
                                {isCreatingNewProject ? 'Ir a mi proyecto' : 'Ir a mi música'}
                            </Buttons.DefaultButton>
                        </div>
                    </ContentLayouts.StandardLayout>
                ) : (
                    <ContentLayouts.StandardLayout
                        navbarContent={<Navbar backAction={() => navigate(-1)} />}
                        footerContent={<Footer />}
                    >
                        <div className={cn(styles)}>
                            {/* Step Indicator - only show for new project creation */}
                            {isCreatingNewProject && <StepIndicator />}
                            
                            {/* Step 1: Profile Type Selection */}
                            {currentStep === 'type' ? (
                                <>
                                    <div className="header mb-6">
                                        <h1 className="heading-3">
                                            {isCreatingNewProject 
                                                ? '¿Qué tipo de proyecto quieres crear?' 
                                                : '¿Cómo te gustaría registrar tu perfil?'}
                                        </h1>
                                        <p className="paragraph-base">
                                            Selecciona la opción que más te parezca para poder continuar.
                                        </p>
                                    </div>

                                    {/* Musician type options: Individual or Band */}
                                    <div className="flex gap-4 max-h-80">
                                        {musicianAccountTypes.map((account) => (
                                            <Buttons.CustomCardButton
                                                key={account.id}
                                                onClick={() => handleTypeSelection(account.id)}
                                                imageSrc={account.image ?? ''}
                                                imageAlt={account.display_name}
                                                title={account.display_name}
                                                isLoading={isLoading}
                                            />
                                        ))}
                                    </div>

                                    {/* Only show invitation selector for new user signup */}
                                    {!isCreatingNewProject && (
                                        <div className="flex justify-center items-center mt-8">
                                            <InvitationSelector />
                                        </div>
                                    )}
                                </>
                            ) : currentStep === 'name' ? (
                                /* Step 2: Project Name Input */
                                <>
                                    <div className="header mb-6">
                                        <button
                                            onClick={handleBackFromName}
                                            className="flex items-center gap-2 text-gray-600 hover:text-gray-800 mb-4 transition-colors"
                                        >
                                            <svg width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                                                <path d="M19 12H5m7-7-7 7 7 7" />
                                            </svg>
                                            Volver
                                        </button>
                                        <h1 className="heading-3">
                                            Nombra tu {selectedProfileType === 1 ? 'proyecto individual' : 'grupo musical'}
                                        </h1>
                                        <p className="paragraph-base">
                                            Elige un nombre que represente tu {selectedProfileType === 1 ? 'proyecto musical' : 'banda'}.
                                        </p>
                                    </div>

                                    <div className="max-w-md mx-auto">
                                        <Inputs.Text
                                            label="Nombre del proyecto"
                                            value={projectName}
                                            onChange={(e) => setProjectName((e as React.ChangeEvent<HTMLInputElement>).target.value)}
                                            placeholder={selectedProfileType === 1 ? "Mi Proyecto Musical" : "Nombre de la Banda"}
                                            className="mb-6"
                                        />
                                        
                                        <div className="flex gap-3">
                                            <button
                                                onClick={handleBackFromName}
                                                className="flex-1 px-6 py-3 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors"
                                                disabled={isLoading}
                                            >
                                                Cancelar
                                            </button>
                                            <button
                                                onClick={handleNameContinue}
                                                disabled={!projectName.trim() || isLoading}
                                                className="flex-1 px-6 py-3 bg-violet-600 text-white rounded-lg hover:bg-violet-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                                            >
                                                Continuar
                                            </button>
                                        </div>
                                    </div>
                                </>
                            ) : (
                                /* Step 3: Services Selection */
                                <>
                                    <div className="header mb-6">
                                        <button
                                            onClick={handleBackFromServices}
                                            className="flex items-center gap-2 text-gray-600 hover:text-gray-800 mb-4 transition-colors"
                                        >
                                            <svg width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                                                <path d="M19 12H5m7-7-7 7 7 7" />
                                            </svg>
                                            Volver
                                        </button>
                                        <h1 className="heading-3">
                                            ¿Qué servicios ofrecerá tu {selectedProfileType === 1 ? 'proyecto' : 'grupo'}?
                                        </h1>
                                        <p className="paragraph-base">
                                            Selecciona las categorías musicales que mejor representen los servicios que ofreces.
                                        </p>
                                    </div>

                                    {loadingServices ? (
                                        <div className="flex justify-center py-12">
                                            <Loader loading={loadingServices} />
                                        </div>
                                    ) : (
                                        <AnimatePresence mode="wait">
                                            <motion.div 
                                                initial={{ opacity: 0, y: 20 }}
                                                animate={{ opacity: 1, y: 0 }}
                                                exit={{ opacity: 0, y: -20 }}
                                                transition={{ duration: 0.3 }}
                                                className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 max-w-6xl mx-auto w-full px-4"
                                            >
                                                {services.map((service) => (
                                                    <Buttons.CardCheckbox
                                                        key={service.id}
                                                        id={service.id}
                                                        image={service.image ?? ''}
                                                        subtitle={service.display_name}
                                                        typeCheck={true}
                                                        checked={selectedServiceIds.includes(service.id)}
                                                        onChange={() => handleServiceToggle(service.id)}
                                                    />
                                                ))}
                                            </motion.div>
                                        </AnimatePresence>
                                    )}

                                    {/* Continue Button */}
                                    <div className="mt-12 flex justify-center px-4">
                                        <Buttons.DefaultButton
                                            className={`px-12 py-4 rounded-xl font-semibold text-lg transition-all duration-300 ${
                                                selectedServiceIds.length > 0
                                                    ? 'bg-[#33CCCC] hover:bg-[#2bb8b8] text-white shadow-lg'
                                                    : 'bg-gray-200 text-gray-400 cursor-not-allowed'
                                            }`}
                                            onClick={handleCreateProject}
                                            disabled={selectedServiceIds.length === 0 || isLoading}
                                        >
                                            {isLoading ? (
                                                <>
                                                    <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin mr-2"></div>
                                                    Creando...
                                                </>
                                            ) : selectedServiceIds.length > 0 ? (
                                                `Crear Proyecto (${selectedServiceIds.length} servicio${selectedServiceIds.length !== 1 ? 's' : ''})`
                                            ) : (
                                                'Selecciona al menos una categoría'
                                            )}
                                        </Buttons.DefaultButton>
                                    </div>
                                </>
                            )}
                        </div>
                    </ContentLayouts.StandardLayout>
                )
            }
        </>
    )
}

export default MusicianProfileType
