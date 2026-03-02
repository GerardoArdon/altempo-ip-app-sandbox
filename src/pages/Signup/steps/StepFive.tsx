
import { StepsProps } from '@/types'
import {
    PersonalInformation
} from '../components'
import { useTranslation } from 'react-i18next'


const StepFive: React.FC<StepsProps> = ({
    currentStep,
    formik,
    totalSteps,
    typeClient,
    rightChildComponent,
    successFetch,
    next,
    prev
}) => {
    const { t } = useTranslation('auth')
    return (
        <PersonalInformation
            totalSteps={`${currentStep} ${t('onboarding.steps')} ${totalSteps}`}
            className="estimate-client"
            formik={formik}
            next={next}
            prev={prev}
            typeClient={typeClient}
            rightChildComponent={rightChildComponent}
            successFetch={successFetch}
        />
    )
}

export default StepFive