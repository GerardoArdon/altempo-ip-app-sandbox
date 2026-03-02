import React, { createContext, useContext, useMemo, useState, useCallback, useEffect, useRef } from 'react'
import { api } from '@/services/apiService'
import { OrderStatus } from '@/enums/orderStatus.enum'

// Helper para obtener parámetros de URL de forma segura
const getUrlParam = (paramName: string): string | null => {
    if (typeof window === 'undefined') return null
    const searchParams = new URLSearchParams(window.location.search)
    return searchParams.get(paramName)
}

export type StepKey = 'conceptualization' | 'scouting' | 'execution' | 'event_completed'

interface StepDefinition {
    key: StepKey
    route: string
    children: string[]
}

interface StepsContextValue {
    steps: StepDefinition[]
    currentStep: StepKey
    setCurrentStep: (key: StepKey) => void
    isStepCompleted: (key: StepKey) => boolean
    setStepCompleted: (key: StepKey, completed: boolean) => void
    isChildCompleted: (slug: string) => boolean
    setChildCompleted: (slug: string, completed: boolean) => void
    isChildDisabled: (slug: string) => boolean
    getStepStatus: (key: StepKey) => 'complete' | 'current' | 'upcoming'
    getNextPending: () => {
        step?: StepDefinition
        nextChildIndex?: number
        nextChildSlug?: string
    }
    orderData: any
    orderLoading: boolean
    orderError: string | null
    reload: () => void
}

const STEPS_DEFINITION: StepDefinition[] = [
    { key: 'conceptualization', route: '/order', children: ['conceptualization_brief_completed'] },
    { key: 'scouting', route: '/musics', children: ['scouting_talent_recommended', 'scouting_availability_confirmed', 'scouting_logistics_reviewed'] },
    { key: 'execution', route: '/payment', children: ['execution_payments_completed', 'execution_artist_checkin_completed'] },
    { key: 'event_completed', route: '/feedback', children: ['event_completed_success', 'event_completed_project_closed', 'event_completed_feedback_collected'] },
]

// Mapeo de status de orden a StepKey y child slug
export const ORDER_STATUS_TO_STEP: Record<string, { step: StepKey; childSlug?: string }> = {
    // Conceptualization
    [OrderStatus.CONCEPT_DEFINED]: { step: 'conceptualization', childSlug: 'conceptualization_brief_completed' },

    // Scouting - Talent
    [OrderStatus.MUSICIANS_SELECTED]: { step: 'scouting', childSlug: 'scouting_talent_recommended' },
    [OrderStatus.MUSICIANS_PARTIALLY_ACCEPTED]: { step: 'scouting', childSlug: 'scouting_talent_recommended' },
    [OrderStatus.MUSICIANS_ACCEPTED]: { step: 'scouting', childSlug: 'scouting_talent_recommended' },
    [OrderStatus.SCOUTING_INITIATED]: { step: 'scouting', childSlug: 'scouting_talent_recommended' },

    // Scouting - Availability/Logistics
    [OrderStatus.LOGISTICS_PROPOSAL_SENT]: { step: 'scouting', childSlug: 'scouting_availability_confirmed' },
    [OrderStatus.LOGISTICS_PROPOSAL_ACCEPTED]: { step: 'scouting', childSlug: 'scouting_logistics_reviewed' },
    [OrderStatus.LOGISTICS_PROPOSAL_REJECTED]: { step: 'scouting', childSlug: 'scouting_logistics_reviewed' },

    // Execution - Payments
    [OrderStatus.ORDER_CONFIRMED]: { step: 'execution', childSlug: 'execution_payments_completed' },
    [OrderStatus.PAYMENTS_PENDING]: { step: 'execution', childSlug: 'execution_payments_completed' },

    // Execution - Check-in
    [OrderStatus.EVENT_EXECUTING]: { step: 'execution', childSlug: 'execution_artist_checkin_completed' },
    [OrderStatus.CHECKLIST_IN_PROGRESS]: { step: 'execution', childSlug: 'execution_artist_checkin_completed' },

    // Event Completed - Success
    [OrderStatus.ORDER_COMPLETED]: { step: 'event_completed', childSlug: 'event_completed_success' },
    [OrderStatus.POST_EVENT_FEEDBACK_PENDING]: { step: 'event_completed', childSlug: 'event_completed_project_closed' },

    // Event Completed - Feedback
    [OrderStatus.POST_EVENT_FEEDBACK_RECEIVED]: { step: 'event_completed', childSlug: 'event_completed_feedback_collected' },

    // Event Completed - Closed
    [OrderStatus.ORDER_CLOSED]: { step: 'event_completed' },

    // Cancelled/Deleted
    [OrderStatus.ORDER_CANCELLED]: { step: 'conceptualization' },
    [OrderStatus.ORDER_DELETED]: { step: 'conceptualization' },
}

const StepsContext = createContext<StepsContextValue | undefined>(undefined)

export const StepsProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
    // Usar estado local para trackear el orderId desde la URL
    const [orderId, setOrderId] = useState<string | null>(() => getUrlParam('id'))
    const prevOrderIdRef = useRef<string | null>(null)

    const [currentStep, setCurrentStep] = useState<StepKey>('conceptualization')
    const [stepsCompleted, setStepsCompleted] = useState<Record<StepKey, boolean>>({
        conceptualization: false,
        scouting: false,
        execution: false,
        event_completed: false,
    })
    const [childrenCompleted, setChildrenCompleted] = useState<Record<string, boolean>>({})
    const [orderData, setOrderData] = useState<any>(null)
    const [orderLoading, setOrderLoading] = useState(false)
    const [orderError, setOrderError] = useState<string | null>(null);

    // Escuchar cambios en la URL (popstate para navegación del browser, y un custom event para pushState)
    useEffect(() => {
        const handleUrlChange = () => {
            const newOrderId = getUrlParam('id')
            setOrderId(newOrderId)
        }

        // Escuchar navegación del browser (back/forward)
        window.addEventListener('popstate', handleUrlChange)

        // Interceptar pushState y replaceState para detectar navegación SPA
        const originalPushState = history.pushState
        const originalReplaceState = history.replaceState

        history.pushState = function(...args) {
            originalPushState.apply(this, args)
            handleUrlChange()
        }

        history.replaceState = function(...args) {
            originalReplaceState.apply(this, args)
            handleUrlChange()
        }

        return () => {
            window.removeEventListener('popstate', handleUrlChange)
            history.pushState = originalPushState
            history.replaceState = originalReplaceState
        }
    }, [])

    // Función para resetear todo el estado
    const resetState = useCallback(() => {
        setCurrentStep('conceptualization')
        setStepsCompleted({
            conceptualization: false,
            scouting: false,
            execution: false,
            event_completed: false,
        })
        setChildrenCompleted({})
        setOrderData(null)
        setOrderError(null)
    }, [])

    const isStepCompleted = (key: StepKey) => !!stepsCompleted[key]
    const setStepCompleted = useCallback((key: StepKey, completed: boolean) => {
        setStepsCompleted(prev => ({ ...prev, [key]: completed }))
    }, [])

    const isChildCompleted = (slug: string) => !!childrenCompleted[slug]
    const setChildCompleted = useCallback((slug: string, completed: boolean) => {
        setChildrenCompleted(prev => ({ ...prev, [slug]: completed }))
    }, [])

    const reload = useCallback(() => {
        if (orderId && orderId.startsWith('ORD-')) {
            setOrderLoading(true)
            setOrderError(null)
            api.get(`/orders/${encodeURIComponent(orderId)}/status`)
                .then(response => {
                    setOrderData(response.data)
                })
                .catch((err: any) => {
                    console.error('Error fetching order data:', err)
                    setOrderError(err?.message || 'Error al cargar la orden')
                })
                .finally(() => {
                    setOrderLoading(false)
                })
        }
    }, [orderId])

    // Detectar cambio de orden y resetear estado
    useEffect(() => {
        if (orderId !== prevOrderIdRef.current) {
            // La orden cambió, resetear todo el estado
            resetState()
            prevOrderIdRef.current = orderId
            // Cargar los datos de la nueva orden
            if (orderId) {
                reload()
            }
        }
    }, [orderId, resetState, reload])

    // Mantener el reload inicial
    useEffect(() => {
        if (orderId && !orderData && !orderLoading) {
            reload()
        }
    }, [orderId, orderData, orderLoading, reload])

    useEffect(() => {
        if (orderData && orderData.status) {
            const mapping = ORDER_STATUS_TO_STEP[orderData.status]
            if (mapping) {
                const stepKeys: StepKey[] = ['conceptualization', 'scouting', 'execution', 'event_completed']
                const currentStepIndex = stepKeys.indexOf(mapping.step)

                // Marcar todos los pasos anteriores como completados
                for (let i = 0; i < currentStepIndex; i++) {
                    const stepKey = stepKeys[i]
                    setStepCompleted(stepKey, true)
                    // Marcar todos los subpasos del paso anterior como completados (tachados)
                    const stepDef = STEPS_DEFINITION.find(s => s.key === stepKey)
                    if (stepDef) {
                        stepDef.children.forEach(childSlug => {
                            setChildCompleted(childSlug, true)
                        })
                    }
                }

                // En el paso actual, marcar como completados todos los subpasos hasta el indicado (inclusive)
                if (mapping.childSlug) {
                    const currentStepDef = STEPS_DEFINITION.find(s => s.key === mapping.step)
                    if (currentStepDef) {
                        const childIndex = currentStepDef.children.indexOf(mapping.childSlug)
                        // Marcar todos los subpasos hasta el indicado (inclusive) como completados
                        for (let i = 0; i <= childIndex; i++) {
                            setChildCompleted(currentStepDef.children[i], true)
                        }
                        // El subpaso siguiente (childIndex + 1) será el activo (no marcado)
                        // Los subpasos posteriores quedarán deshabilitados (no marcados)
                    }
                }

                setCurrentStep(mapping.step)
                console.log(`Orden status: ${orderData.status} -> Step: ${mapping.step}, Child: ${mapping.childSlug || 'none'}`)
            }
        }
    }, [orderData, setChildCompleted, setStepCompleted])

    const getStepStatus = (key: StepKey): 'complete' | 'current' | 'upcoming' => {
        const keys: StepKey[] = ['conceptualization', 'scouting', 'execution', 'event_completed']
        const stepIndex = keys.indexOf(key)
        const currentIndex = keys.indexOf(currentStep)

        if (stepIndex < currentIndex) return 'complete'
        if (stepIndex === currentIndex) return 'current'
        return 'upcoming'
    }

    // Devuelve true si el subpaso está deshabilitado (índice > último completado + 1 en el step actual, o si es de un step futuro)
    function isChildDisabled(slug: string): boolean {
        const stepKeys: StepKey[] = ['conceptualization', 'scouting', 'execution', 'event_completed'];
        const stepDef = STEPS_DEFINITION.find(s => s.children.includes(slug));
        if (!stepDef) return false;
        const stepIndex = stepKeys.indexOf(stepDef.key);
        const mapping = (typeof orderData !== 'undefined' && orderData && orderData.status) ? ORDER_STATUS_TO_STEP[orderData.status] : undefined;
        if (!mapping) return true; // Si no hay mapping, deshabilitado por defecto
        const currentStepIndex = stepKeys.indexOf(mapping.step);
        const completedIndex = mapping.childSlug ? stepDef.children.indexOf(mapping.childSlug) : -1;
        const slugIndex = stepDef.children.indexOf(slug);

        // Completados nunca deshabilitados
        if (slugIndex <= completedIndex) return false;
        // Activo nunca deshabilitado
        if (slugIndex === completedIndex + 1 && stepIndex === currentStepIndex) return false;
        // Steps pasados, nunca deshabilitado
        if (stepIndex < currentStepIndex) return false;

        // --- NUEVA LÓGICA: Si todos los subpasos del step actual están completos,
        // el primer subpaso del siguiente step debe estar habilitado ---
        if (stepIndex === currentStepIndex + 1) {
            const currentStepDef = STEPS_DEFINITION[currentStepIndex];
            const allCurrentCompleted = currentStepDef.children.every(child => isChildCompleted(child));
            if (allCurrentCompleted && slugIndex === 0) return false;
            // Si no es el primero, sigue deshabilitado
            return true;
        }

        // Steps futuros, deshabilitado
        if (stepIndex > currentStepIndex) return true;
        // Step actual: solo los subpasos posteriores al activo
        if (stepIndex === currentStepIndex && slugIndex > completedIndex + 1) return true;

        return false;
    }

    const value = useMemo<StepsContextValue>(() => ({
        steps: STEPS_DEFINITION,
        currentStep,
        setCurrentStep,
        isStepCompleted,
        setStepCompleted,
        isChildCompleted,
        setChildCompleted,
        isChildDisabled,
        getStepStatus,
        orderData,
        orderLoading,
        orderError,
        reload,
        getNextPending: () => {
            for (const step of STEPS_DEFINITION) {
                const childrenDone = step?.children.every(slug => isChildCompleted(slug))
                const stepDone = isStepCompleted(step?.key) || childrenDone
                if (!stepDone) {
                    const idx = step?.children.findIndex(slug => !isChildCompleted(slug))
                    return {
                        step,
                        nextChildIndex: idx >= 0 ? idx : undefined,
                        nextChildSlug: idx >= 0 ? step?.children[idx] : undefined,
                    }
                }
            }
            return {}
        },
    }), [currentStep, stepsCompleted, childrenCompleted, orderData, orderLoading, orderError, reload])

    return (
        <StepsContext.Provider value={value}>
            {children}
        </StepsContext.Provider>
    )
}

export const useStepsContext = () => {
    const ctx = useContext(StepsContext)
    if (!ctx) throw new Error('useStepsContext must be used within StepsProvider')
    return ctx
}

export { STEPS_DEFINITION }
