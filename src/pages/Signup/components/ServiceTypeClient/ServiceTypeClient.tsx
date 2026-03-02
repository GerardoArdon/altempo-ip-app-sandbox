import cn from 'classnames'
import styles from './styles'
import { StepsProps } from '@/types'
import { ContentLayouts } from '@/Layouts'
import { Footer, Navbar, Buttons, Loader } from '@/components'
import { AnimatePresence, motion } from 'framer-motion'
import useServiceTypeClient from './hooks/useServiceTypeClient'
import { UserCategory } from '@/types/SignupClientFlow.model'
import { useAuthStore } from '@/store/authStore'
import { useTranslation } from 'react-i18next'
import { translateApiValue } from '@/utils/translationHelpers'

const ANIMATION_VARIANTS = {
  initial: { x: 20, opacity: 0 },
  animate: { x: 0, opacity: 1 },
  exit: { x: -20, opacity: 0 },
  transition: { duration: 0.3 }
}

interface StepFiveProps extends StepsProps {
  title: string
  subtitle: string
}

const ServiceTypeClient: React.FC<StepFiveProps> = ({
  totalSteps,
  className,
  formik,
  next,
  prev,
  title,
  subtitle
}) => {
  const { loading, services } = useServiceTypeClient()
  const { setSelectedServices } = useAuthStore()

  // Get current selected categories from formik
  const selectedCategories: UserCategory[] = formik.values.user_categories || []

  // Helper function to check if a service is selected
  const isServiceSelected = (serviceId: number): boolean => {
    return selectedCategories.some(category => category.category === serviceId)
  }

  // Handle service selection/deselection
  const handleServiceToggle = (serviceId: number) => {
    const currentCategories = [...selectedCategories]
    const existingIndex = currentCategories.findIndex(category => category.category === serviceId)

    if (existingIndex >= 0) {
      // Remove if already selected
      currentCategories.splice(existingIndex, 1)
    } else {
      // Add if not selected
      currentCategories.push({ category: serviceId })
    }

    formik.setFieldValue('user_categories', currentCategories)
  }

  // Handle continue button - save to authStore and proceed
  const handleContinue = () => {
    if (selectedCategories.length > 0) {
      // Save selected service IDs to authStore for later use in MusicianProfileType
      const serviceIds = selectedCategories.map(category => category.category)
      setSelectedServices(serviceIds)
      next()
    }
  }

  const { t } = useTranslation(['auth', 'business']);

  return (
    <ContentLayouts.StandardLayout
      className={cn(styles, className)}
      navbarContent={<Navbar backAction={prev} />}
      footerContent={<Footer />}
    >
      {loading ? (
        <Loader loading={loading} />
      ) : (
        <AnimatePresence mode="wait">
          <motion.div className="process-container" {...ANIMATION_VARIANTS}>
            <div className="account-type">
              <div className="process-header">
                <p>{totalSteps}</p>
                <h2>{title}</h2>
                <p>{subtitle}</p>
              </div>
              <div className="process-steps !flex-none">
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8 max-w-6xl mx-auto w-full px-4">
                  {(services ?? []).map((service) => {
                    const translatedDisplayName = translateApiValue(
                      t,
                      'business:serviceCategories',
                      service.name,
                      service.display_name
                    )
                    const translatedDescription = translateApiValue(
                      t,
                      'business:serviceCategoryDescriptions',
                      service.name,
                      '' // Empty fallback since descriptions are new
                    )
                    return (
                      <Buttons.CardCheckbox
                        key={service.id}
                        id={service.id}
                        image={service.image ?? ''}
                        subtitle={translatedDisplayName}
                        typeCheck={true}
                        checked={isServiceSelected(service.id)}
                        onChange={() => handleServiceToggle(service.id)}
                        tooltipText={translatedDescription}
                      />
                    )
                  })}
                </div>
              </div>

              {/* Continue Button */}
              <div className="mt-16 flex justify-center px-4">
                <Buttons.DefaultButton
                  className={`px-12 py-4 rounded-xl font-semibold text-lg transition-all duration-300 transform hover:scale-105 ${selectedCategories.length > 0
                    ? 'bg-[#33CCCC] hover:bg-[#2bb8b8] text-white shadow-lg hover:shadow-xl hover:shadow-[#33CCCC]/25'
                    : 'bg-gray-200 text-gray-400 cursor-not-allowed'
                    }`}
                  onClick={handleContinue}
                  disabled={selectedCategories.length === 0}
                >
                  {selectedCategories.length === 0
                    ? t('auth:onboarding.stepFour.emptySelectButton')
                    : `${t('auth:onboarding.stepFour.continueButton')} (${t("auth:onboarding.stepFour.numberSelected", { count: selectedCategories.length })})`
                  }
                </Buttons.DefaultButton>
              </div>
            </div>
          </motion.div>
        </AnimatePresence>
      )}
    </ContentLayouts.StandardLayout>
  )
}

export default ServiceTypeClient
