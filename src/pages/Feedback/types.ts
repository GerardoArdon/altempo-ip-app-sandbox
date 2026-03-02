export interface OperationalScores {
  service_as_agreed: boolean | null
  on_time: boolean | null
  musical_quality: boolean | null
  professional_attitude: boolean | null
  equipment_handling: boolean | null
}

export type AudienceReaction = 'excellent' | 'good' | 'neutral' | 'bad' | null

export type WouldRehire = 'yes' | 'maybe' | 'no' | null

export interface FeedbackData {
  event_id: string
  provider_id: string
  overall_rating: number
  comment: string
  operational_scores: OperationalScores
  audience_reaction: AudienceReaction
  incident_reported: boolean
  incident_description: string
  would_rehire: WouldRehire
}

export interface ProviderInfo {
  id: string
  name: string
  cover_image: string
  verified?: boolean
}

export interface FeedbackStepProps {
  data: FeedbackData
  provider: ProviderInfo
  onUpdate: (updates: Partial<FeedbackData>) => void
  onNext: () => void
  onBack?: () => void
  isLastStep?: boolean
  isSubmitting?: boolean
}

export type FeedbackStep = 
  | 'overall_rating'
  | 'comment'
  | 'operational'
  | 'audience'
  | 'incidents'
  | 'recommendation'

export const FEEDBACK_STEPS: FeedbackStep[] = [
  'overall_rating',
  'comment',
  'operational',
  'audience',
  'incidents',
  'recommendation'
]

export const initialFeedbackData: FeedbackData = {
  event_id: '',
  provider_id: '',
  overall_rating: 0,
  comment: '',
  operational_scores: {
    service_as_agreed: null,
    on_time: null,
    musical_quality: null,
    professional_attitude: null,
    equipment_handling: null
  },
  audience_reaction: null,
  incident_reported: false,
  incident_description: '',
  would_rehire: null
}
