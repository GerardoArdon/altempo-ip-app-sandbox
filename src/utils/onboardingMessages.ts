import { OnboardingStep } from '@/store/onboardingStore'

/**
 * Predefined messages for different onboarding scenarios
 */
export const ONBOARDING_MESSAGES = {
  // Step completion messages
  PROFILE_COMPLETED: '¡Excelente! Tu perfil está completo.',
  INSTRUMENTS_COMPLETED: '¡Genial! Tus instrumentos han sido guardados.',
  SERVICES_COMPLETED: '¡Perfecto! Tus servicios están configurados.',
  AVAILABILITY_COMPLETED: '¡Listo! Tu disponibilidad ha sido establecida.',
  
  // Continuation prompts
  CONTINUE_TO_INSTRUMENTS: '¿Quieres continuar configurando tus instrumentos?',
  CONTINUE_TO_SERVICES: '¿Quieres continuar configurando tus servicios?',
  CONTINUE_TO_AVAILABILITY: '¿Quieres continuar configurando tu disponibilidad?',
  
  // Completion messages
  ONBOARDING_COMPLETE: '¡Felicidades! Has completado tu perfil al 100%.',
  PROFILE_READY: 'Tu perfil está listo para recibir ofertas de trabajo.',
  
  // Skip warnings
  SKIP_WARNING: 'Puedes completar tu perfil más tarde, pero esto puede limitar tus oportunidades.',
  INCOMPLETE_WARNING: 'Un perfil incompleto puede reducir tus posibilidades de ser contratado.',
  
  // Blocked route messages
  STEP_BLOCKED: 'Por favor, completa los pasos anteriores primero.',
  PROFILE_REQUIRED: 'Debes completar tu perfil antes de continuar.',
  
  // Progress messages
  ALMOST_THERE: '¡Casi terminas! Solo faltan {steps} pasos.',
  HALFWAY_DONE: '¡Vas por buen camino! Ya completaste el {percentage}% de tu perfil.'
} as const

/**
 * Get completion message for a specific step
 */
export const getStepCompletionMessage = (step: OnboardingStep): string => {
  switch (step) {
    case OnboardingStep.PROFILE:
      return ONBOARDING_MESSAGES.PROFILE_COMPLETED
    case OnboardingStep.INSTRUMENTS:
      return ONBOARDING_MESSAGES.INSTRUMENTS_COMPLETED
    case OnboardingStep.SERVICES:
      return ONBOARDING_MESSAGES.SERVICES_COMPLETED
    case OnboardingStep.AVAILABILITY:
      return ONBOARDING_MESSAGES.AVAILABILITY_COMPLETED
    default:
      return '¡Paso completado!'
  }
}

/**
 * Get continuation prompt for next step
 */
export const getContinuationPrompt = (currentStep: OnboardingStep, nextStep: OnboardingStep): string => {
  const currentStepName = getStepDisplayName(currentStep)
  const nextStepName = getStepDisplayName(nextStep)
  
  return `¡Excelente! Has completado "${currentStepName}". ¿Quieres continuar con "${nextStepName}"?`
}

/**
 * Get display name for a step
 */
export const getStepDisplayName = (step: OnboardingStep): string => {
  switch (step) {
    case OnboardingStep.PROFILE:
      return 'Perfil'
    case OnboardingStep.INSTRUMENTS:
      return 'Instrumentos'
    case OnboardingStep.SERVICES:
      return 'Servicios'
    case OnboardingStep.AVAILABILITY:
      return 'Disponibilidad'
    default:
      return 'Paso desconocido'
  }
}

/**
 * Get progress message based on completion percentage
 */
export const getProgressMessage = (percentage: number, remainingSteps: number): string => {
  if (percentage === 100) {
    return ONBOARDING_MESSAGES.ONBOARDING_COMPLETE
  }
  
  if (percentage >= 75) {
    return ONBOARDING_MESSAGES.ALMOST_THERE.replace('{steps}', remainingSteps.toString())
  }
  
  if (percentage >= 50) {
    return ONBOARDING_MESSAGES.HALFWAY_DONE.replace('{percentage}', percentage.toString())
  }
  
  return `Has completado el ${percentage}% de tu perfil. ¡Sigue así!`
}

/**
 * Get motivational message based on time of day
 */
export const getMotivationalMessage = (): string => {
  const hour = new Date().getHours()
  
  if (hour < 12) {
    return '¡Buenos días! ¿Listo para completar tu perfil?'
  } else if (hour < 18) {
    return '¡Buenas tardes! Aprovecha para completar tu perfil.'
  } else {
    return '¡Buenas noches! Unos minutos más y tendrás tu perfil completo.'
  }
}

/**
 * Get estimated time message
 */
export const getEstimatedTimeMessage = (minutes: number): string => {
  if (minutes <= 0) {
    return 'Ya casi terminas'
  }
  
  if (minutes === 1) {
    return 'Tiempo estimado: 1 minuto'
  }
  
  if (minutes < 5) {
    return `Tiempo estimado: ${minutes} minutos`
  }
  
  if (minutes < 10) {
    return `Tiempo estimado: menos de 10 minutos`
  }
  
  return `Tiempo estimado: aproximadamente ${minutes} minutos`
}

/**
 * Get blocked step message
 */
export const getBlockedStepMessage = (blockedStep: OnboardingStep, requiredSteps: OnboardingStep[]): string => {
  if (requiredSteps.length === 1) {
    const requiredStepName = getStepDisplayName(requiredSteps[0])
    return `Debes completar "${requiredStepName}" antes de acceder a "${getStepDisplayName(blockedStep)}".`
  }
  
  const stepNames = requiredSteps.map(getStepDisplayName).join(', ')
  return `Debes completar estos pasos primero: ${stepNames}.`
}

/**
 * Get skip confirmation message
 */
export const getSkipConfirmationMessage = (): string => {
  return '¿Estás seguro que deseas omitir el proceso de configuración? Podrás completarlo más tarde desde tu perfil.'
}

/**
 * Get resume onboarding message
 */
export const getResumeOnboardingMessage = (percentage: number): string => {
  return `Tienes tu perfil completado al ${percentage}%. ¿Te gustaría terminarlo ahora?`
}

/**
 * Format step number for display
 */
export const formatStepNumber = (order: number, total: number): string => {
  return `Paso ${order} de ${total}`
}

/**
 * Get celebration message based on milestone
 */
export const getCelebrationMessage = (percentage: number): string => {
  if (percentage === 100) {
    return '🎉 ¡Increíble! Tu perfil está 100% completo'
  }
  
  if (percentage === 75) {
    return '🌟 ¡Excelente! Solo te falta un 25%'
  }
  
  if (percentage === 50) {
    return '👏 ¡Muy bien! Ya vas a la mitad'
  }
  
  if (percentage === 25) {
    return '💪 ¡Buen inicio! Llevas el 25% completado'
  }
  
  return '✨ ¡Sigue así!'
}

/**
 * Get next step call-to-action
 */
export const getNextStepCTA = (step: OnboardingStep): string => {
  switch (step) {
    case OnboardingStep.PROFILE:
      return 'Comenzar con mi perfil'
    case OnboardingStep.INSTRUMENTS:
      return 'Agregar mis instrumentos'
    case OnboardingStep.SERVICES:
      return 'Configurar mis servicios'
    case OnboardingStep.AVAILABILITY:
      return 'Establecer mi disponibilidad'
    default:
      return 'Continuar'
  }
}

/**
 * Get benefits message for completing a step
 */
export const getStepBenefitsMessage = (step: OnboardingStep): string => {
  switch (step) {
    case OnboardingStep.PROFILE:
      return 'Un perfil completo aumenta tus posibilidades de ser contratado en un 70%.'
    case OnboardingStep.INSTRUMENTS:
      return 'Mostrar tus instrumentos te ayuda a recibir ofertas más específicas.'
    case OnboardingStep.SERVICES:
      return 'Definir tus servicios facilita que los clientes sepan qué ofreces.'
    case OnboardingStep.AVAILABILITY:
      return 'Tu disponibilidad permite que los clientes reserven en los horarios correctos.'
    default:
      return 'Completar este paso mejora tu visibilidad en la plataforma.'
  }
}
