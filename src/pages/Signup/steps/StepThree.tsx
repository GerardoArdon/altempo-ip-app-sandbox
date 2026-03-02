import { StepsProps } from '@/types'
import {
    TroubleClient
} from '../components'
import { useTranslation } from 'react-i18next'



const StepThree: React.FC<StepsProps> = ({
    formik,
    next,
    prev,
    totalSteps,
    rightChildComponent,
    typeClient
}) => {
    const { t } = useTranslation('auth')

    return (
        <TroubleClient
            totalSteps={`3 ${t('onboarding.steps')} ${totalSteps}`}
            className="trouble-client"
            formik={formik}
            next={next}
            prev={prev}
            typeClient={typeClient}
            rightChildComponent={rightChildComponent}
        />
    )
}

export default StepThree