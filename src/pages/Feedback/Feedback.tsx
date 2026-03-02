import React, { useState, useCallback, useEffect } from 'react'
import cn from 'classnames'
import styles from './styles'
import Stepper from "@/components/Steps"
import { useNavigate, useSearchParams, Link } from 'react-router-dom'
import toast from 'react-hot-toast'
import { DefaultButton } from '@/components/Buttons'
import FeedbackApi, { SurveyAnswerItem } from '@/services/feedbackService'
import {
    FeedbackStepper,
    OverallRating,
    OpenComment,
    OperationalEvaluation,
    AudienceReaction,
    IncidentReport,
    FutureRecommendation
} from './components'
import {
    FeedbackData,
    FeedbackStep,
    FEEDBACK_STEPS,
    initialFeedbackData,
    ProviderInfo
} from './types'

const BackgroundProfile = '/images/bg-profile.png'

// Labels para la vista de resumen
const operationalLabels = [
    'Servicio según lo acordado',
    'Puntualidad',
    'Calidad musical',
    'Actitud profesional',
    'Manejo de equipo'
]

const audienceLabels: Record<number, string> = {
    1: 'Mala',
    2: 'Neutral',
    3: 'Buena',
    4: 'Excelente'
}

const recommendLabels: Record<number, string> = {
    0: 'No',
    1: 'Tal vez',
    2: 'Sí'
}

const StarRatingDisplay = ({ rating }: { rating: number }) => (
    <div className="flex gap-1">
        {[1, 2, 3, 4, 5].map((star) => (
            <svg key={star} className={`w-5 h-5 ${star <= rating ? 'text-yellow-400' : 'text-gray-300'}`}
                fill="currentColor" viewBox="0 0 20 20">
                <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
            </svg>
        ))}
    </div>
)

// Vista de solo lectura del feedback enviado
const FeedbackSummary = ({ answers, orderNumber }: { answers: SurveyAnswerItem[], orderNumber: string }) => {
    // Los answers vienen en orden: rating, comment, service, public, incidents, recommend
    const rating = answers[0]
    const comment = answers[1]
    const operational = answers[2]
    const audience = answers[3]
    const incidents = answers[4]
    const recommend = answers[5]

    return (
        <div className="space-y-6">
            <div className="text-center mb-6">
                <div className="w-14 h-14 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-3">
                    <svg className="w-7 h-7 text-green-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                </div>
                <h2 className="text-lg font-semibold text-gray-800">Feedback enviado</h2>
                <p className="text-sm text-gray-500 mt-1">Gracias por tu evaluación. Aquí tienes un resumen.</p>
            </div>

            <div className="space-y-5">
                {/* Rating general */}
                {rating && (
                    <div>
                        <p className="text-sm font-medium text-gray-700 mb-1">Calificación general</p>
                        <StarRatingDisplay rating={Number(rating.value)} />
                    </div>
                )}

                {/* Comentario */}
                {comment && comment.value && (
                    <div>
                        <p className="text-sm font-medium text-gray-700 mb-1">Comentario</p>
                        <p className="text-sm bg-gray-50 p-3 rounded-lg italic text-gray-600">
                            "{String(comment.value)}"
                        </p>
                    </div>
                )}

                {/* Evaluación operativa */}
                {operational && Array.isArray(operational.value) && (
                    <div>
                        <p className="text-sm font-medium text-gray-700 mb-2">Evaluación operativa</p>
                        <div className="space-y-1.5">
                            {(operational.value as (string | number)[]).map((val, idx) => (
                                <div key={idx} className="flex items-center gap-2">
                                    <span className={`w-5 h-5 rounded-full flex items-center justify-center text-xs flex-shrink-0 ${
                                        String(val) === '1' ? 'bg-green-100 text-green-600' : 'bg-red-100 text-red-500'
                                    }`}>
                                        {String(val) === '1' ? '✓' : '✗'}
                                    </span>
                                    <span className="text-sm text-gray-700">{operationalLabels[idx]}</span>
                                </div>
                            ))}
                        </div>
                    </div>
                )}

                {/* Reacción del público */}
                {audience && (
                    <div>
                        <p className="text-sm font-medium text-gray-700 mb-1">Reacción del público</p>
                        <span className="inline-block px-3 py-1 rounded-full text-xs font-medium bg-purple-100 text-purple-700 border border-purple-300">
                            {audienceLabels[Number(audience.value)] || audience.value}
                        </span>
                    </div>
                )}

                {/* Incidentes */}
                {incidents && (
                    <div>
                        <p className="text-sm font-medium text-gray-700 mb-1">Incidentes reportados</p>
                        <span className={`inline-block px-3 py-1 rounded-full text-xs font-medium border ${
                            String(incidents.value) === '1'
                                ? 'bg-red-100 text-red-700 border-red-300'
                                : 'bg-green-100 text-green-700 border-green-300'
                        }`}>
                            {String(incidents.value) === '1' ? 'Sí' : 'No'}
                        </span>
                        {incidents.comment && (
                            <p className="text-sm mt-1 text-gray-600">{incidents.comment}</p>
                        )}
                    </div>
                )}

                {/* Recomendación */}
                {recommend && (
                    <div>
                        <p className="text-sm font-medium text-gray-700 mb-1">¿Volvería a contratar?</p>
                        <span className={`inline-block px-3 py-1 rounded-full text-xs font-medium border ${
                            Number(recommend.value) === 2
                                ? 'bg-green-100 text-green-700 border-green-300'
                                : Number(recommend.value) === 1
                                    ? 'bg-yellow-100 text-yellow-700 border-yellow-300'
                                    : 'bg-red-100 text-red-700 border-red-300'
                        }`}>
                            {recommendLabels[Number(recommend.value)] || recommend.value}
                        </span>
                    </div>
                )}
            </div>

            <div className="pt-4 border-t flex w-full max-w-md mx-auto">
                <Link to={`/order?id=${orderNumber}`} className="flex-1" style={{ textDecoration: 'none' }}>
                    <DefaultButton
                        className="!bg-[#36DCDC] hover:!bg-[#2bc4c4] text-white !text-sm font-semibold py-3 rounded-full transition w-full"
                    >
                        Volver a la orden
                    </DefaultButton>
                </Link>
            </div>
        </div>
    )
}

const Feedback: React.FC = () => {
    // Hooks de navegación
    const navigate = useNavigate()
    const [searchParams] = useSearchParams()
    const orderNumber = searchParams.get('id') || ''

    // Estado del paso actual
    const [currentStep, setCurrentStep] = useState<FeedbackStep>('overall_rating')
    const [completedSteps, setCompletedSteps] = useState<FeedbackStep[]>([])
    const [isSubmitting, setIsSubmitting] = useState(false)
    const [orderSurveyId, setOrderSurveyId] = useState<number | null>(null)
    const [isLoadingSurvey, setIsLoadingSurvey] = useState(true)

    // Estado para respuestas ya enviadas
    const [submittedAnswers, setSubmittedAnswers] = useState<SurveyAnswerItem[]>([])

    // Estado del formulario de feedback
    const [feedbackData, setFeedbackData] = useState<FeedbackData>(initialFeedbackData)

    // Obtener order_survey_id y verificar si ya se envió feedback
    useEffect(() => {
        const fetchSurvey = async () => {
            if (!orderNumber) {
                toast.error('No se encontró el número de orden')
                setIsLoadingSurvey(false)
                return
            }

            try {
                setIsLoadingSurvey(true)

                // Primero intentar obtener respuestas ya enviadas
                try {
                    const answersResponse = await FeedbackApi.getAnswers(orderNumber)
                    if (answersResponse.success && answersResponse.data.length > 0) {
                        setSubmittedAnswers(answersResponse.data)
                        setIsLoadingSurvey(false)
                        return
                    }
                } catch {
                    // No hay respuestas previas, continuar con el formulario
                }

                // Si no hay respuestas, cargar la encuesta para llenarla
                const response = await FeedbackApi.getSurvey(orderNumber)

                if (response.success && response.data) {
                    setOrderSurveyId(response.data.order_survey_id)
                } else {
                    toast.error('No se pudo cargar la encuesta')
                }
            } catch (error) {
                console.error('Error loading survey:', error)
                toast.error('Error al cargar la encuesta')
            } finally {
                setIsLoadingSurvey(false)
            }
        }

        fetchSurvey()
    }, [orderNumber])

    // Función para actualizar datos del feedback
    const handleUpdateFeedback = useCallback((updates: Partial<FeedbackData>) => {
        setFeedbackData(prev => ({
            ...prev,
            ...updates
        }))
    }, [])

    // Función para construir el payload según el formato del backend
    const buildSurveyPayload = useCallback(() => {
        if (!orderSurveyId) {
            throw new Error('No se ha cargado el ID de la encuesta')
        }

        // Convertir operational_scores a array de 5 valores (0 o 1)
        const operationalScoresArray = [
            feedbackData.operational_scores.service_as_agreed ? '1' : '0',
            feedbackData.operational_scores.on_time ? '1' : '0',
            feedbackData.operational_scores.musical_quality ? '1' : '0',
            feedbackData.operational_scores.professional_attitude ? '1' : '0',
            feedbackData.operational_scores.equipment_handling ? '1' : '0'
        ]

        // Mapear audience_reaction a número (1-4)
        const audienceReactionMap = {
            'bad': '1',
            'neutral': '2',
            'good': '3',
            'excellent': '4'
        }

        // Mapear would_rehire a número (0-2)
        const wouldRehireMap = {
            'no': '0',
            'maybe': '1',
            'yes': '2'
        }

        return {
            answers: [
                {
                    order_survey: orderSurveyId,
                    slug: 'rating',
                    value: String(feedbackData.overall_rating)
                },
                {
                    order_survey: orderSurveyId,
                    slug: 'comment',
                    value: feedbackData.comment
                },
                {
                    order_survey: orderSurveyId,
                    slug: 'service',
                    value: operationalScoresArray
                },
                {
                    order_survey: orderSurveyId,
                    slug: 'public',
                    value: audienceReactionMap[feedbackData.audience_reaction || 'neutral']
                },
                {
                    order_survey: orderSurveyId,
                    slug: 'incidents',
                    value: feedbackData.incident_reported ? '1' : '0',
                    comment: feedbackData.incident_reported ? feedbackData.incident_description : ''
                },
                {
                    order_survey: orderSurveyId,
                    slug: 'recommend',
                    value: wouldRehireMap[feedbackData.would_rehire || 'no']
                }
            ]
        }
    }, [feedbackData, orderSurveyId])

    // Función principal de submit
    const handleSubmitFeedback = useCallback(async () => {
        if (!orderNumber) {
            toast.error('No se encontró el número de orden')
            return
        }

        if (isSubmitting) return

        try {
            setIsSubmitting(true)
            
            // Construir el payload
            const payload = buildSurveyPayload()
            
            // Enviar al servidor
            const response = await FeedbackApi.submitSurveyAnswers(orderNumber, payload)

            if (response.success) {
                // Alertas según reglas de negocio
                toast.success('¡Feedback enviado correctamente!')
                
                // Redirigir a la página de orden
                setTimeout(() => {
                    navigate(`/order?id=${orderNumber}`)
                }, 1500)
            } else {
                toast.error('Error al enviar el feedback. Por favor, intenta nuevamente.')
            }
        } catch (error) {
            console.error('Error submitting feedback:', error)
            toast.error('Ocurrió un error al enviar el feedback. Por favor, intenta nuevamente.')
        } finally {
            setIsSubmitting(false)
        }
    }, [orderNumber, feedbackData, buildSurveyPayload, navigate, isSubmitting])

    // Función para ir al siguiente paso
    const handleNext = useCallback(() => {
        const currentIndex = FEEDBACK_STEPS.indexOf(currentStep)
        
        // Marcar paso actual como completado
        if (!completedSteps.includes(currentStep)) {
            setCompletedSteps(prev => [...prev, currentStep])
        }

        // Si es el último paso, enviar feedback
        if (currentIndex === FEEDBACK_STEPS.length - 1) {
            handleSubmitFeedback()
            return
        }

        // Ir al siguiente paso
        const nextStep = FEEDBACK_STEPS[currentIndex + 1]
        setCurrentStep(nextStep)
    }, [currentStep, completedSteps, handleSubmitFeedback])

    // Función para ir al paso anterior
    const handleBack = useCallback(() => {
        const currentIndex = FEEDBACK_STEPS.indexOf(currentStep)
        if (currentIndex > 0) {
            setCurrentStep(FEEDBACK_STEPS[currentIndex - 1])
        }
    }, [currentStep])

    // Función para navegar a un paso específico
    const handleStepClick = useCallback((step: FeedbackStep) => {
        const stepIndex = FEEDBACK_STEPS.indexOf(step)
        const currentIndex = FEEDBACK_STEPS.indexOf(currentStep)
        
        // Solo permitir navegar a pasos completados o anteriores
        if (stepIndex <= currentIndex || completedSteps.includes(step)) {
            setCurrentStep(step)
        }
    }, [currentStep, completedSteps])

    // Renderizar el paso actual
    const renderCurrentStep = () => {
        const stepProps = {
            data: feedbackData,
            provider: {} as ProviderInfo,
            onUpdate: handleUpdateFeedback,
            onNext: handleNext,
            onBack: currentStep !== 'overall_rating' ? handleBack : undefined
        }

        switch (currentStep) {
            case 'overall_rating':
                return <OverallRating {...stepProps} />
            case 'comment':
                return <OpenComment {...stepProps} />
            case 'operational':
                return <OperationalEvaluation {...stepProps} />
            case 'audience':
                return <AudienceReaction {...stepProps} />
            case 'incidents':
                return <IncidentReport {...stepProps} />
            case 'recommendation':
                return <FutureRecommendation {...stepProps} isLastStep isSubmitting={isSubmitting} />
            default:
                return null
        }
    }

    return (
        <div className={cn(styles)}>
            <div className="container-profile px-2 md:px-0 !pt-0 md:pt-[2rem] overflow-x-hidden">
                <Stepper className="mb-5 sticky top-0 pt-4 -mx-2 px-2 pb-2 z-20 bg-white md:py-4" currentStep="event_completed" />
                <div
                    className="relative w-full bg-cover text-white p-3 sm:p-5 bg-no-repeat bg-center rounded-2xl"
                    style={{ backgroundImage: `url(${BackgroundProfile})` }}
                >
                    {/* Contenedor del formulario de feedback */}
                    <div className="rounded-2xl p-3 sm:p-6 w-full max-w-lg mx-auto text-gray-900 bg-white shadow-md overflow-hidden">
                        {isLoadingSurvey ? (
                            <div className="flex flex-col items-center justify-center py-12">
                                <svg className="animate-spin h-10 w-10 text-purple-600 mb-4" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                                </svg>
                                <p className="text-gray-500 text-sm">Cargando encuesta...</p>
                            </div>
                        ) : submittedAnswers.length > 0 ? (
                            <FeedbackSummary answers={submittedAnswers} orderNumber={orderNumber} />
                        ) : (
                            <>
                                {/* Stepper de feedback */}
                                <FeedbackStepper
                                    currentStep={currentStep}
                                    completedSteps={completedSteps}
                                    onStepClick={handleStepClick}
                                />

                                {/* Paso actual */}
                                {renderCurrentStep()}
                            </>
                        )}
                    </div>
                </div>
            </div>
        </div>
    )
}

export default Feedback