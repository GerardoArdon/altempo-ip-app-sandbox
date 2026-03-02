import cn from 'classnames'
import { Buttons, Inputs } from '@/components'
import { SigninFields, SigninRequiredFields } from '@/types'
import commonStyles from '../commonStyles'
import styles from './styles'
import { useTranslation } from 'react-i18next'

type Props = {
  isLoading: boolean
  signinFields: SigninFields
  className?: string
  requiredFieldsErrors?: SigninRequiredFields
  onSubmit: (e: React.FormEvent<HTMLFormElement>) => void
  onChangeText: (e: React.ChangeEvent<HTMLInputElement>) => void
  onChangeRememberMe: (newValue: boolean) => void
  checkIfHasErrors: () => boolean
  changeToForgotPasswordStep: () => void
  changeToCreateAccount: () => void
}

const SigninForm: React.FC<Props> = ({
  isLoading,
  signinFields,
  className,
  requiredFieldsErrors,
  onSubmit,
  onChangeText,
  onChangeRememberMe,
  changeToForgotPasswordStep,
  changeToCreateAccount
}) => {
  const { t } = useTranslation('auth');

  return (
    <div className={cn(commonStyles, styles, className)}>
      <div className="form-header">
        <h1 className="title heading-4">{t('login.loginTitle')}</h1>
        <p className="description paragraph-base">
          {t('login.description')}
        </p>
      </div>
      <form className="form-container" onSubmit={onSubmit} method="post">
        <div className="form-group">
          <Inputs.Text
            autoComplete="username"
            label={t('login.formLabels.username')}
            name="username"
            type="text"
            onChange={onChangeText}
            error={requiredFieldsErrors?.username}
          />
        </div>
        <div className="form-group">
          <Inputs.Text
            autoComplete="current-password"
            label={t('login.formLabels.password')}
            name="password"
            type="password"
            id="password"
            onChange={onChangeText}
            error={requiredFieldsErrors?.password}
          />
        </div>
        <div className="form-group">
          <Buttons.RadioButton
            className="remember-me-button"
            label={t('login.rememberMe')}
            checked={signinFields.rememberMe}
            onChange={onChangeRememberMe}
          />
          <div className="forgot-password">
            <span className="paragraph-base" style={{ fontSize: "0.9rem" }}>{t('login.forgotPassword')}</span>
            <Buttons.TextButton
              type="button"
              onClick={changeToForgotPasswordStep}
            >
              <span className="paragraph-base" style={{ fontSize: "0.9rem" }}>{t('login.recoverPassword')}</span>
            </Buttons.TextButton>
          </div>
        </div>

        {/* TODO: Finish the integration with Google (login and signup) */}

        {/* <div className="signin-google">
          <div className="flex mb-1 justify-center relative z-0 before:border-[1px] before:border-[#eaeaea] before:contents[''] before:absolute before:w-full before:left-0 before:top-1/2">
            <div className="w-fit px-2 z-10">
              <span className="text-gray-400 text-center z-20 bg-white px-2">
                {t('login.orContinueWith')}
              </span>
            </div>
          </div>
          <Buttons.GoogleLogin />
        </div> */}

        <div className="actions">
          <Buttons.DefaultButton
            className="submit-button themed"
            type="submit"
            isLoading={isLoading}
          >
            <span className="paragraph-base">{t('login.button.login')}</span>
          </Buttons.DefaultButton>
        </div>
      </form>
      <div className="create-account-container">
        {/* TODO: Comment this on meet */}
        {/* <span>¿Aún no estás registrado?</span> */}
        <span>{t('login.noAccount')}</span>
        <Buttons.TextButton
          type="button"
          onClick={changeToCreateAccount}
          disabled={isLoading}
        >
          <span className="paragraph-base">{t('login.button.signup')}</span>
        </Buttons.TextButton>
      </div>
    </div>
  )
}

export default SigninForm
