import { OnboardingStep, StepStatus, StepConfig } from '@/store/onboardingStore'

/**
 * Onboarding Event Types
 * Events that can be triggered during the onboarding process
 */
export enum OnboardingEvent {
  STEP_STARTED = 'step_started',
  STEP_COMPLETED = 'step_completed',
  STEP_SKIPPED = 'step_skipped',
  ONBOARDING_COMPLETED = 'onboarding_completed',
  ONBOARDING_SKIPPED = 'onboarding_skipped',
  ONBOARDING_RESUMED = 'onboarding_resumed',
  WIDGET_DISMISSED = 'widget_dismissed',
  CONTINUE_PROMPT_SHOWN = 'continue_prompt_shown',
  CONTINUE_PROMPT_ACCEPTED = 'continue_prompt_accepted',
  CONTINUE_PROMPT_DECLINED = 'continue_prompt_declined'
}

/**
 * Onboarding Analytics Event
 * Used for tracking user interactions with the onboarding system
 */
export interface OnboardingAnalyticsEvent {
  event: OnboardingEvent
  step?: OnboardingStep
  timestamp: string
  metadata?: Record<string, any>
}

/**
 * Step Validation Result
 * Result of validating whether a step can be completed
 */
export interface StepValidationResult {
  isValid: boolean
  missingFields?: string[]
  errors?: string[]
  warnings?: string[]
  completionPercentage: number
}

/**
 * Onboarding Navigation Options
 * Options for navigating through the onboarding flow
 */
export interface OnboardingNavigationOptions {
  skipConfirmation?: boolean
  showContinuePrompt?: boolean
  redirectTo?: string
  autoAdvance?: boolean
}

/**
 * Widget Display Configuration
 * Configuration for the onboarding progress widget
 */
export interface OnboardingWidgetConfig {
  position: 'top-right' | 'top-left' | 'bottom-right' | 'bottom-left' | 'sidebar'
  size: 'compact' | 'normal' | 'expanded'
  theme: 'light' | 'dark' | 'auto'
  showEstimatedTime: boolean
  showProgressBar: boolean
  showStepList: boolean
  collapsible: boolean
  defaultCollapsed: boolean
}

/**
 * Continue Dialog Configuration
 * Configuration for the continue dialog prompt
 */
export interface ContinueDialogConfig {
  title: string
  message: string
  confirmText: string
  cancelText: string
  showSkipOption: boolean
  skipText?: string
  onConfirm: () => void
  onCancel: () => void
  onSkip?: () => void
}

/**
 * Route Protection Result
 * Result of checking if a user can access a protected route
 */
export interface RouteProtectionResult {
  canAccess: boolean
  reason?: string
  redirectTo?: string
  blockedBy?: OnboardingStep[]
  requiresCompletion: OnboardingStep[]
}

/**
 * Onboarding Completion Data
 * Data structure for step completion
 */
export interface StepCompletionData {
  step: OnboardingStep
  completedAt: string
  validationResult?: StepValidationResult
  data?: Record<string, any>
  timeTakenSeconds?: number
}

/**
 * Onboarding Summary
 * Summary of the entire onboarding progress
 */
export interface OnboardingSummary {
  totalSteps: number
  completedSteps: number
  inProgressSteps: number
  notStartedSteps: number
  skippedSteps: number
  overallProgress: number
  estimatedTimeRemaining: number
  currentStep: StepConfig | null
  nextStep: StepConfig | null
  isComplete: boolean
  completionDate?: string
}

/**
 * Re-export store types for convenience
 */
export type { StepConfig }
export { OnboardingStep, StepStatus }
