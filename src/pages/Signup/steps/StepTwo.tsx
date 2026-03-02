
import { StepsProps } from '@/types'

import {
    SignupClientForm
} from '../components'
import { useTranslation } from 'react-i18next'


const StepTwo: React.FC<StepsProps> = ({
    formik,
    totalSteps,
    typeClient,
    rightChildComponent,
    next,
    prev
}) => {
    const { t } = useTranslation('auth')
    return (
        <SignupClientForm
            totalSteps={`2 ${t('onboarding.steps')} ${totalSteps}`}
            formik={formik}
            next={next}
            prev={prev}
            typeClient={typeClient}
            rightChildComponent={rightChildComponent}
        />
    )
}

export default StepTwo