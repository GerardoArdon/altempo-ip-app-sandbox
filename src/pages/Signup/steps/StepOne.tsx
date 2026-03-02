import { StepsProps } from '@/types'
import {
    AccountTypeClient
} from '../components'
import { useTranslation } from 'react-i18next'

const StepOne: React.FC<StepsProps> = ({
    formik,
    next,
    prev,
    totalSteps,
    setTypeClient
}) => {
    const { t } = useTranslation('auth')
    return (
    <AccountTypeClient
        formik={formik}
        next={next}
        prev={prev}
        className="account-type"
        totalSteps={`1 ${t('onboarding.steps')} ${totalSteps}`}
        setTypeClient={setTypeClient}
    />
    )
}

export default StepOne