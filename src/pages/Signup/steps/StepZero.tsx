
import { StepsProps } from '@/types'
import {
    AccountPassionClient
} from '../components'

const StepZero: React.FC<StepsProps> = ({
    formik,
    next,
    prev,
    setPassionClient
}) => (
    <AccountPassionClient
        formik={formik}
        next={next}
        prev={prev}
        className="account-type"
        setPassionClient={setPassionClient}
    />
)
export default StepZero