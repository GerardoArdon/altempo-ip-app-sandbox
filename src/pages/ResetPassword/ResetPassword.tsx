import { CommonPageProps } from '@/types'
import Signin from '../Signin'

const ResetPassword: React.FC<CommonPageProps> = (props) => (
  <Signin {...props} isForRestorePassword />
)

export default ResetPassword
