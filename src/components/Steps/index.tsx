import { FC, useState, useRef, useEffect, useCallback } from 'react'
import { Link, useLocation } from 'react-router-dom'
import CheckIcon from '@assets/icons/checkmark.svg?react';
import { useTranslation } from 'react-i18next'
import { useSearchParams } from 'react-router-dom'
import { executeStepAction, getStepAction } from './stepActions'
import { useStepsContext } from '@/contexts/ProviderMenuEvent'
import { useAuthStore } from '@/store/authStore'
import { AccountTypes } from '@/enums/accountTypes.enum'


interface StepperProps {
    className?: string;
    currentStep?: 'conceptualization' | 'scouting' | 'execution' | 'event_completed';
}

interface Step {
    id: string;
    name: string;
    href: string;
    key: 'conceptualization' | 'scouting' | 'execution' | 'event_completed';
    status: 'complete' | 'current' | 'upcoming';
    info: string;
    children: Array<{
        slug: string;
        name: string;
        info: string;
    }>;
}

const Stepper: FC<StepperProps> = ({ className, currentStep = 'conceptualization' }) => {
    const location = useLocation()
    const { t } = useTranslation(['functionality'])
    const [searchParams] = useSearchParams()
    const orderId = searchParams.get('id')
    const user = useAuthStore((state) => state.user)
    const isTalentHunter = user?.accountType === AccountTypes.TALENT_HUNTER

    if (!isTalentHunter) return null
    const [hoveredStep, setHoveredStep] = useState<string | null>(null)
    const [activeDropdown, setActiveDropdown] = useState<string | null>(null) // Para mobile touch
    const [isExpanded, setIsExpanded] = useState(false) // Para collapse en mobile
    const hoverTimeoutRef = useRef<NodeJS.Timeout | null>(null)
    const [pasos, setPasos] = useState<Step[]>([]);

    const stepsCtx = useStepsContext();

    // Cleanup timeout on unmount
    useEffect(() => {
        return () => {
            if (hoverTimeoutRef.current) {
                clearTimeout(hoverTimeoutRef.current)
            }
        }
    }, [])

    const handleMouseEnter = (stepKey: string) => {
        if (hoverTimeoutRef.current) {
            clearTimeout(hoverTimeoutRef.current)
        }
        setHoveredStep(stepKey)
    }

    const handleMouseLeave = () => {
        hoverTimeoutRef.current = setTimeout(() => {
            setHoveredStep(null)
        }, 200)
    }

    // Handler para touch en mobile - solo para dispositivos touch
    const handleStepClick = (e: React.MouseEvent, stepKey: string) => {
        // En desktop, el hover maneja el dropdown, no necesitamos el click
        // En mobile (touch), usamos el click para toggle
        const isTouchDevice = 'ontouchstart' in window || navigator.maxTouchPoints > 0

        if (isTouchDevice) {
            e.preventDefault()
            e.stopPropagation()
            setActiveDropdown(prev => prev === stepKey ? null : stepKey)
        }
    }

    // Cerrar dropdown al hacer click fuera
    useEffect(() => {
        const handleClickOutside = (e: MouseEvent | TouchEvent) => {
            const target = e.target as HTMLElement
            // Solo cerrar si el click fue fuera de cualquier step-item
            if (!target.closest('.step-item') && !target.closest('.step-dropdown')) {
                setActiveDropdown(null)
                setHoveredStep(null)
            }
        }

        // Usar un pequeño delay para evitar que el evento se dispare inmediatamente
        const handleClickOutsideDelayed = (e: MouseEvent | TouchEvent) => {
            setTimeout(() => handleClickOutside(e), 10)
        }

        document.addEventListener('mousedown', handleClickOutsideDelayed)
        document.addEventListener('touchstart', handleClickOutsideDelayed)
        return () => {
            document.removeEventListener('mousedown', handleClickOutsideDelayed)
            document.removeEventListener('touchstart', handleClickOutsideDelayed)
        }
    }, [])

    // Construir query string con los parámetros actuales
    const queryString = searchParams.toString()
    const queryPart = queryString ? `?${queryString}` : ''

    // Verificar si todos los children de un step están completados
    const areAllChildrenCompleted = (children: string[]): boolean => {
        if (!stepsCtx) {
            // Fallback a stepActions si no hay contexto
            // @ts-ignore
            return children.every(slug => stepActions[slug]?.completed || false)
        }
        return children.every(slug => stepsCtx.isChildCompleted(slug))
    }

    // Determinar el status basado en si todos los children están completados
    const getStatus = (step: 'conceptualization' | 'scouting' | 'execution' | 'event_completed', children: string[]): 'complete' | 'current' | 'upcoming' => {
        // Si todos los children están completados, el step está completo
        if (areAllChildrenCompleted(children)) {
            return 'complete'
        }

        // Si es el step actual, marcarlo como current
        if (step === currentStep) {
            return 'current'
        }

        // De lo contrario, es upcoming
        return 'upcoming'
    }

    // Obtener children desde el contexto (STEPS_DEFINITION)
    const getChildrenForStep = (stepKey: 'conceptualization' | 'scouting' | 'execution' | 'event_completed'): string[] => {
        if (!stepsCtx) return []
        const stepDef = stepsCtx.steps.find(s => s.key === stepKey)
        return stepDef?.children || []
    }



    // Construir steps cuando cambia la orden o el estado del contexto
    const buildSteps = useCallback(() => {
        const steps: Step[] = [
            {
                id: '01',
                key: 'conceptualization',
                name: t('functionality:stepper.conceptualization.name'),
                info: t('functionality:stepper.conceptualization.info'),
                href: `/order${queryPart}`,
                status: getStatus('conceptualization', getChildrenForStep('conceptualization')),
                children: t('functionality:stepper.conceptualization.child', { returnObjects: true }) as any[]
            },
            {
                id: '02',
                key: 'scouting',
                name: t('functionality:stepper.scouting.name'),
                info: t('functionality:stepper.scouting.info'),
                href: `/musics${queryPart}`,
                status: getStatus('scouting', getChildrenForStep('scouting')),
                children: t('functionality:stepper.scouting.child', { returnObjects: true }) as any[]
            },
            {
                id: '03',
                key: 'execution',
                name: t('functionality:stepper.execution.name'),
                info: t('functionality:stepper.execution.info'),
                href: `/payment${queryPart}`,
                status: getStatus('execution', getChildrenForStep('execution')),
                children: t('functionality:stepper.execution.child', { returnObjects: true }) as any[]
            },
            {
                id: '04',
                key: 'event_completed',
                name: t('functionality:stepper.event_completed.name'),
                info: t('functionality:stepper.event_completed.info'),
                href: `/feedback${queryPart}`,
                status: getStatus('event_completed', getChildrenForStep('event_completed')),
                children: t('functionality:stepper.event_completed.child', { returnObjects: true }) as any[]
            },
        ]
        return steps
    }, [t, queryPart, stepsCtx, currentStep])

    useEffect(() => {
        const steps = buildSteps()
        setPasos(steps)
    }, [buildSteps, orderId, stepsCtx?.orderData, location.pathname])


    // Encontrar el paso actual para la vista colapsada
    const activeStep = pasos.find(s => s.status === 'current') || pasos[0];
    const activeStepIndex = pasos.findIndex(s => s.status === 'current');

    return (
        <nav className={className} aria-label="Progress">
            {/* Vista colapsada para mobile */}
            <div className="md:hidden">
                <button
                    onClick={() => setIsExpanded(!isExpanded)}
                    className="w-full rounded-xl border border-gray-300 bg-gray-800/50 dark:bg-gray-100/50 p-3 flex items-center justify-between"
                >
                    <div className="flex items-center gap-3">
                        {/* Indicador del paso actual */}
                        <span className="flex size-8 shrink-0 items-center justify-center rounded-full border-2 border-indigo-400 bg-indigo-50 dark:border-indigo-600 dark:bg-indigo-900/20">
                            <span className="text-sm text-indigo-400 dark:text-indigo-600 font-semibold">
                                {activeStep?.id || 1}
                            </span>
                        </span>
                        <div className="text-left">
                            <p className="text-xs text-gray-400 dark:text-gray-500">
                                Paso {activeStepIndex + 1} de {pasos.length}
                            </p>
                            <p className="text-sm font-medium text-white dark:text-gray-900 truncate max-w-[180px]">
                                {activeStep?.name}
                            </p>
                        </div>
                    </div>
                    <div className="flex items-center gap-2">
                        {/* Dots de progreso */}
                        <div className="flex gap-1">
                            {pasos.map((step, idx) => (
                                <span
                                    key={idx}
                                    className={`w-2 h-2 rounded-full transition-colors ${
                                        step?.status === 'complete' 
                                            ? 'bg-green-500' 
                                            : step?.status === 'current' 
                                                ? 'bg-indigo-400' 
                                                : 'bg-gray-400'
                                    }`}
                                />
                            ))}
                        </div>
                        {/* Icono expandir/colapsar */}
                        <svg
                            className={`w-5 h-5 text-gray-400 transition-transform ${isExpanded ? 'rotate-180' : ''}`}
                            fill="none"
                            viewBox="0 0 24 24"
                            stroke="currentColor"
                        >
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                        </svg>
                    </div>
                </button>

                {/* Lista expandida de pasos en mobile */}
                {isExpanded && (
                    <ol
                        role="list"
                        className="mt-2 divide-y divide-gray-300 rounded-xl border border-gray-300"
                    >
                        {pasos.map((step) => (
                            <li
                                key={step?.name}
                                className="step-item relative"
                                onClick={(e) => handleStepClick(e, step?.key)}
                            >
                                {step?.status === 'complete' ? (
                                    <div className="group flex w-full items-center cursor-pointer">
                                        <span className="flex items-center px-3 py-2 text-sm font-medium">
                                            <span className="flex size-7 shrink-0 items-center justify-center rounded-full bg-main group-hover:bg-main-dark dark:bg-main-dark transition-colors">
                                                <CheckIcon aria-hidden="true" className="size-4 text-white" />
                                            </span>
                                            <span className="ml-2 text-xs font-medium text-white dark:text-gray-900">{step?.name}</span>
                                        </span>
                                    </div>
                                ) : step?.status === 'current' ? (
                                    <div aria-current="step" className="flex items-center px-3 py-2 text-sm font-medium cursor-pointer bg-indigo-900/10 dark:bg-indigo-50">
                                        <span className="flex size-7 shrink-0 items-center justify-center rounded-full border-2 border-indigo-400 bg-indigo-50 dark:border-indigo-600 dark:bg-indigo-900/20">
                                            <span className="text-xs text-indigo-400 dark:text-indigo-600 font-semibold">{step?.id}</span>
                                        </span>
                                        <span className="ml-2 text-xs font-medium text-indigo-400 dark:text-indigo-600">{step?.name}</span>
                                    </div>
                                ) : (
                                    <div className="group flex items-center cursor-pointer">
                                        <span className="flex items-center px-3 py-2 text-sm font-medium">
                                            <span className="flex size-7 shrink-0 items-center justify-center rounded-full border-2 border-gray-300 group-hover:border-gray-400 transition-colors">
                                                <span className="text-xs text-gray-400 group-hover:text-gray-300 dark:text-gray-500">
                                                    {step?.id}
                                                </span>
                                            </span>
                                            <span className="ml-2 text-xs font-medium text-gray-400 group-hover:text-gray-300 dark:text-gray-500 transition-colors">
                                                {step?.name}
                                            </span>
                                        </span>
                                    </div>
                                )}

                                {/* Dropdown en mobile expandido */}
                                {activeDropdown === step?.key && stepsCtx && (() => {
                                    const stepDef = stepsCtx.steps.find(s => s.key === step?.key);
                                    if (!stepDef) return null;
                                    return (
                                        <div
                                            className="step-dropdown absolute top-full left-0 right-0 z-50 mt-1 w-full rounded-lg bg-white shadow-2xl border border-gray-200 max-h-[50vh] overflow-y-auto"
                                            onClick={(e) => e.stopPropagation()}
                                        >
                                            <div className="p-3">
                                                <h3 className="text-sm font-semibold text-gray-700 mb-3 flex items-center justify-between">
                                                    <span>{step?.info}</span>
                                                    <button
                                                        className="p-1 hover:bg-gray-100 rounded-full"
                                                        onClick={() => setActiveDropdown(null)}
                                                    >
                                                        <svg className="w-4 h-4 text-gray-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                                                        </svg>
                                                    </button>
                                                </h3>
                                                <ul className="space-y-2">
                                                    {stepDef.children.map((slug, idx) => {
                                                        const child = step?.children[idx] || { name: slug, info: '' };
                                                        const isCompleted = stepsCtx.isChildCompleted(slug);
                                                        const isDisabled = stepsCtx.isChildDisabled(slug);
                                                        const stepAction = getStepAction(slug);
                                                        const isLink = stepAction?.type === 'link';

                                                        const content = (
                                                            <div className="flex items-start">
                                                                <span className={`flex-shrink-0 inline-flex items-center justify-center w-6 h-6 rounded-full text-xs font-semibold mr-3 mt-0.5 ${isCompleted ? 'bg-green-100 text-green-700' : isDisabled ? 'bg-gray-200 text-gray-400' : 'bg-indigo-100 border border-indigo-200 text-indigo-700'}`}>
                                                                    {isCompleted ? <CheckIcon className="w-3 h-3" /> : idx + 1}
                                                                </span>
                                                                <div className="flex-1 min-w-0">
                                                                    <p className={`text-sm font-medium ${isCompleted ? 'text-gray-500 line-through' : isDisabled ? 'text-gray-400' : 'text-gray-900'}`}>
                                                                        {child.name}
                                                                    </p>
                                                                    <p className={`text-xs mt-0.5 leading-tight ${isCompleted ? 'text-gray-400 line-through' : isDisabled ? 'text-gray-300' : 'text-gray-500'}`}>
                                                                        {child.info}
                                                                    </p>
                                                                </div>
                                                            </div>
                                                        );

                                                        return (
                                                            <li key={slug}>
                                                                {isLink && stepAction ? (
                                                                    <Link
                                                                        to={stepAction.action as string}
                                                                        className={`${!(isDisabled || isCompleted) && "bg-indigo-50 ring-1 ring-indigo-100"} block w-full text-left p-2.5 rounded-lg transition-all ${isDisabled ? 'pointer-events-none bg-gray-50 opacity-60' : isCompleted ? 'bg-gray-50' : 'hover:bg-indigo-100 active:scale-[0.98]'}`}
                                                                        onClick={() => { setActiveDropdown(null); setIsExpanded(false); }}
                                                                    >
                                                                        {content}
                                                                    </Link>
                                                                ) : (
                                                                    <button
                                                                        onClick={(e) => {
                                                                            e.preventDefault();
                                                                            e.stopPropagation();
                                                                            if (!isDisabled) {
                                                                                executeStepAction(slug);
                                                                                setActiveDropdown(null);
                                                                                setIsExpanded(false);
                                                                            }
                                                                        }}
                                                                        className={`w-full text-left p-2.5 rounded-lg transition-all ${isDisabled ? 'pointer-events-none bg-gray-50 opacity-60' : isCompleted ? 'bg-gray-50' : 'hover:bg-indigo-100 active:scale-[0.98]'}`}
                                                                        disabled={isDisabled}
                                                                    >
                                                                        {content}
                                                                    </button>
                                                                )}
                                                            </li>
                                                        );
                                                    })}
                                                </ul>
                                            </div>
                                        </div>
                                    );
                                })()}
                            </li>
                        ))}
                    </ol>
                )}
            </div>

            {/* Vista desktop - sin cambios */}
            <ol
                role="list"
                className="hidden md:flex divide-y !divide-gray-300 rounded-xl !border !border-gray-300 md:divide-y-0 dark:divide-gray-300 dark:border-gray-300"
            >
                {pasos.map((step, stepIdx) => (
                    <li
                        key={step?.name}
                        className="step-item relative md:flex md:flex-1 [&>a]:w-full"
                        onMouseEnter={() => handleMouseEnter(step?.key)}
                        onMouseLeave={handleMouseLeave}
                        onClick={(e) => handleStepClick(e, step?.key)}
                    >
                        {step?.status === 'complete' ? (
                            <div className="group flex w-full items-center cursor-pointer">
                                <span className="flex items-center px-3 sm:px-4 md:px-6 py-2 md:py-4 text-sm font-medium">
                                    <span className="flex size-7 sm:size-8 md:size-10 shrink-0 items-center justify-center rounded-full bg-main group-hover:bg-main-dark dark:bg-main-dark dark:group-hover:bg-main transition-colors">
                                        <CheckIcon aria-hidden="true" className="size-4 sm:size-5 md:size-6 text-white" />
                                    </span>
                                    <span className="ml-2 sm:ml-3 md:ml-4 text-xs sm:text-sm font-medium text-white dark:text-gray-900 truncate max-w-[100px] sm:max-w-none">{step?.name}</span>
                                </span>
                            </div>
                        ) : step?.status === 'current' ? (
                            <div aria-current="step" className="flex items-center px-3 sm:px-4 md:px-6 py-2 md:py-4 text-sm font-medium cursor-pointer">
                                <span className="flex size-7 sm:size-8 md:size-10 shrink-0 items-center justify-center rounded-full border-2 border-indigo-400 dark:border-indigo-600 bg-indigo-50 dark:bg-indigo-900/20">
                                    <span className="text-xs sm:text-sm md:text-base text-indigo-400 dark:text-indigo-600 font-semibold">{step?.id}</span>
                                </span>
                                <span className="ml-2 sm:ml-3 md:ml-4 text-xs sm:text-sm font-medium text-indigo-400 dark:text-indigo-600 truncate max-w-[100px] sm:max-w-none">{step?.name}</span>
                            </div>
                        ) : (
                            <div className="group flex items-center cursor-pointer">
                                <span className="flex items-center px-3 sm:px-4 md:px-6 py-2 md:py-4 text-sm font-medium">
                                    <span className="flex size-7 sm:size-8 md:size-10 shrink-0 items-center justify-center rounded-full border-2 border-gray-300 group-hover:border-white/25 dark:border-gray-300 dark:group-hover:border-gray-400 transition-colors">
                                        <span className="text-xs sm:text-sm md:text-base text-gray-400 group-hover:text-white dark:text-gray-500 dark:group-hover:text-gray-900">
                                            {step?.id}
                                        </span>
                                    </span>
                                    <span className="ml-2 sm:ml-3 md:ml-4 text-xs sm:text-sm font-medium text-gray-400 group-hover:text-white dark:text-gray-500 dark:group-hover:text-gray-900 truncate max-w-[100px] sm:max-w-none transition-colors">
                                        {step?.name}
                                    </span>
                                </span>
                            </div>
                        )}

                        {/* Dropdown al hacer hover (desktop) */}
                        {(hoveredStep === step?.key) && stepsCtx && (() => {
                            const stepDef = stepsCtx.steps.find(s => s.key === step?.key);
                            if (!stepDef) return null;
                            return (
                                <div
                                    className="step-dropdown absolute top-full left-0 z-50 mt-2 w-72 lg:w-80 rounded-lg bg-white shadow-2xl border border-gray-200 max-h-[60vh] overflow-y-auto"
                                    onMouseEnter={() => handleMouseEnter(step?.key)}
                                    onMouseLeave={handleMouseLeave}
                                    onClick={(e) => e.stopPropagation()}
                                >
                                    <div className="p-4">
                                        <h3 className="text-sm font-semibold text-gray-700 mb-3">
                                            {step?.info}
                                        </h3>
                                        <ul className="space-y-2">
                                            {stepDef.children.map((slug, idx) => {
                                                const child = step?.children[idx] || { name: slug, info: '' };
                                                const isCompleted = stepsCtx.isChildCompleted(slug);
                                                const isDisabled = stepsCtx.isChildDisabled(slug);
                                                const stepAction = getStepAction(slug);
                                                const isLink = stepAction?.type === 'link';

                                                const content = (
                                                    <div className="flex items-start">
                                                        <span className={`flex-shrink-0 inline-flex items-center justify-center w-6 h-6 rounded-full text-xs font-semibold mr-3 mt-0.5 ${isCompleted ? 'bg-green-100 text-green-700' : isDisabled ? 'bg-gray-200 text-gray-400' : 'bg-indigo-100 border border-indigo-200 text-indigo-700'}`}>
                                                            {isCompleted ? <CheckIcon className="w-3 h-3" /> : idx + 1}
                                                        </span>
                                                        <div className="flex-1 min-w-0">
                                                            <p className={`text-sm font-medium ${isCompleted ? 'text-gray-500 line-through' : isDisabled ? 'text-gray-400' : 'text-gray-900'}`}>
                                                                {child.name}
                                                            </p>
                                                            <p className={`text-xs mt-0.5 leading-tight ${isCompleted ? 'text-gray-400 line-through' : isDisabled ? 'text-gray-300' : 'text-gray-500'}`}>
                                                                {child.info}
                                                            </p>
                                                        </div>
                                                    </div>
                                                );

                                                return (
                                                    <li key={slug}>
                                                        {isLink && stepAction ? (
                                                            <Link
                                                                to={stepAction.action as string}
                                                                className={`${!(isDisabled || isCompleted) && "bg-indigo-50 ring-1 ring-indigo-100"} block w-full text-left p-3 rounded-lg transition-all ${isDisabled ? 'pointer-events-none bg-gray-50 opacity-60' : isCompleted ? 'bg-gray-50' : 'hover:bg-indigo-100 hover:ring-indigo-200 active:scale-[0.98]'}`}
                                                                tabIndex={isDisabled ? -1 : 0}
                                                            >
                                                                {content}
                                                            </Link>
                                                        ) : (
                                                            <button
                                                                onClick={(e) => {
                                                                    e.preventDefault();
                                                                    e.stopPropagation();
                                                                    if (!isDisabled) executeStepAction(slug);
                                                                }}
                                                                className={`w-full text-left p-3 rounded-lg transition-all ${isDisabled ? 'pointer-events-none bg-gray-50 opacity-60' : isCompleted ? 'bg-gray-50' : 'hover:bg-indigo-100 active:scale-[0.98]'}`}
                                                                disabled={isDisabled}
                                                                tabIndex={isDisabled ? -1 : 0}
                                                            >
                                                                {content}
                                                            </button>
                                                        )}
                                                    </li>
                                                );
                                            })}
                                        </ul>
                                    </div>
                                </div>
                            );
                        })()}

                        {stepIdx !== pasos.length - 1 ? (
                            <>
                                {/* Arrow separator for lg screens and up */}
                                <div aria-hidden="true" className="absolute right-0 top-0 hidden h-full w-5 md:block">
                                    <svg
                                        fill="none"
                                        viewBox="0 0 22 80"
                                        preserveAspectRatio="none"
                                        className="size-full text-gray-300 dark:text-gray-300"
                                    >
                                        <path
                                            d="M0 -2L20 40L0 82"
                                            stroke="currentcolor"
                                            vectorEffect="non-scaling-stroke"
                                            strokeLinejoin="round"
                                        />
                                    </svg>
                                </div>
                            </>
                        ) : null}
                    </li>
                ))}
            </ol>
        </nav>
    )
}

export default Stepper;
