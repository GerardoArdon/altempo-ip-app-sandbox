
import { StepsProps } from '@/types'
import {
    ServiceTypeClient
} from '../components'
import { useTranslation } from 'react-i18next'

interface StepFourProps extends StepsProps {
    title: string
    subtitle: string
}

const StepFour: React.FC<StepFourProps> = ({ formik, next, prev, title, currentStep, subtitle, totalSteps }) => {
    const { t } = useTranslation('auth')
    return (
        <ServiceTypeClient
            formik={formik}
            next={next}
            prev={prev}
            className="account-type"
            title={title}
            subtitle={subtitle}
            totalSteps={`${currentStep} ${t('onboarding.steps')} ${totalSteps}`}
        />
    )
}

export default StepFour