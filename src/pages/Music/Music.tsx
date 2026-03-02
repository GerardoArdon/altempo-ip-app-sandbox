import cn from 'classnames'
import { CommonPageProps } from '@/types'
import { Footer } from '@/components'
import WelcomeStats from './components/WelcomeStats'
import CardStepsGrid from './components/CardStepsGrid'
import Disponibility from '@assets/images/disponibility_svg.svg'
import Verify from '@assets/images/verify.svg'
import CompleteProfile from '@assets/images/complete_profile.svg'
import { useNavigate } from 'react-router-dom'
import { useEffect } from 'react'
import { toast } from 'sonner'
import { useTranslation } from 'react-i18next'

import styles from './styles'
import StepProgress from '@/components/StepProgress'
import { UserWelcome } from './components/UserWelcome'
import HoursSpent from './components/HoursSpent'
import ReferralCode from './components/ReferralCode'
import { useAuthStore } from '@/store/authStore'
import AvailabilityToggle from '@/components/AvailabilityToggle'
import { useOnboardingStore, OnboardingStep, useSortedSteps } from '@/store/onboardingStore'
import { initializeOnboardingForUser } from '@/utils/onboardingHelpers'

const Welcome: React.FC<CommonPageProps> = () => {
  const { user, musicProjectId } = useAuthStore()
  const navigate = useNavigate()
  const { t } = useTranslation('common')

  // Onboarding store
  const {
    steps,
    overallProgress,
    canAccessStep,
    setCurrentStep
  } = useOnboardingStore()

  const sortedSteps = useSortedSteps()

  // Initialize onboarding when user data is available
  useEffect(() => {
    if (user) {
      initializeOnboardingForUser()
    }
  }, [user])

  // Handle navigation to onboarding step
  const handleNavigateToStep = (step: OnboardingStep) => {
    // Check if step is accessible
    if (!canAccessStep(step)) {
      const stepConfig = steps[step]
      const dependencyNames = stepConfig.dependsOn
        ?.map(depStep => steps[depStep].name)
        .join(', ')

      toast.error(t('dashboard.musician.errors.stepNotAvailable'), {
        description: t('dashboard.musician.errors.completeRequiredSteps', { steps: dependencyNames }),
        duration: 4000
      })
      return
    }

    // Set as current step and navigate
    setCurrentStep(step)
    navigate(steps[step].route)
  }

  // Map onboarding steps to card configurations
  const cards = [
    {
      title: steps[OnboardingStep.PROFILE].name,
      description: steps[OnboardingStep.PROFILE].description,
      onClickBtn: () => handleNavigateToStep(OnboardingStep.PROFILE),
      image: CompleteProfile,
      stepId: OnboardingStep.PROFILE
    },
    {
      title: steps[OnboardingStep.INSTRUMENTS].name,
      description: steps[OnboardingStep.INSTRUMENTS].description,
      onClickBtn: () => handleNavigateToStep(OnboardingStep.INSTRUMENTS),
      image: undefined, // Will show placeholder
      stepId: OnboardingStep.INSTRUMENTS
    },
    {
      title: steps[OnboardingStep.SERVICES].name,
      description: steps[OnboardingStep.SERVICES].description,
      onClickBtn: () => handleNavigateToStep(OnboardingStep.SERVICES),
      image: Verify,
      stepId: OnboardingStep.SERVICES
    },
    {
      title: steps[OnboardingStep.AVAILABILITY].name,
      description: steps[OnboardingStep.AVAILABILITY].description,
      image: Disponibility,
      onClickBtn: () => handleNavigateToStep(OnboardingStep.AVAILABILITY),
      stepId: OnboardingStep.AVAILABILITY
    }
  ]

  // Calculate current step number for progress bar
  const completedCount = sortedSteps.filter(s => s.completionPercentage === 100).length
  const currentStepNumber = completedCount < sortedSteps.length ? completedCount + 1 : sortedSteps.length

  const stepInfo = {
    currentStep: currentStepNumber,
    totalSteps: sortedSteps.length,
    title: t('dashboard.musician.stepProgress.title'),
    description: t('dashboard.musician.stepProgress.description'),
    progress: overallProgress
  }

  const currentMusicProject = user?.music_project?.find((project) => project.id === musicProjectId);


  return (
    <div className={cn(styles)}>
      <AvailabilityToggle />
      <UserWelcome 
        name={user?.name!} 
        typeLabel={currentMusicProject?.project_type?.display_name!}
        projectTypeName={currentMusicProject?.project_type?.name}
      />
      <WelcomeStats />

      <StepProgress
        currentStep={stepInfo.currentStep}
        totalSteps={stepInfo.totalSteps}
        title={stepInfo.title}
        description={stepInfo.description}
        progress={stepInfo.progress}
      />

      <CardStepsGrid
        cards={cards}
        steps={steps}
        canAccessStep={canAccessStep}
      />

      {/* Legacy code for showing metrics / maybe useful in the future... */}
      {/* {showClientsBoxList.includes(currentMusicProject?.project_type?.id!) && (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 w-full gap-4">
          <Box title="Presupuestos en cola" value="12" />
          <Box title="Contratos activos" value="2" />
          <Box title="Siguiente evento" value="en 3 horas" />
          <Box title="Pago recibido" value="$1,234.23" />
        </div>
      )} */}

      <div>
        <div className="flex flex-col lg:flex-row gap-y-4 lg:gap-x-4">
          <HoursSpent totalHours={10} date="26 de julio" />
          <ReferralCode referCode={"AF9MANOLO"} />
        </div>
      </div>

      <div className="w-full mt-5">
        <Footer />
      </div>
    </div>
  )
}

export default Welcome
