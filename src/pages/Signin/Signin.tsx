import { useNavigate } from 'react-router-dom'
import cn from 'classnames'
import { motion, AnimatePresence } from 'framer-motion'
import { Toaster, toast } from 'sonner'
import { CommonPageProps, ToastType } from '@/types'
import { SigninAuthenticationSteps } from '@/enums/signinAuthenticationSteps.enum'
import { ContentLayouts } from '@/Layouts'
import { Carousel, Navbar, Footer, Buttons } from '@/components'
import { Modals } from '@/components'
import useSigninAuthenticationProcess from './hooks/useSigninAuthenticationProcess'
import {
  RequestRestorePasswordForm,
  RestorePasswordForm,
  SigninForm
} from './components'
import styles from './styles'

import SignupCarouselImg1 from '@assets/images/signup-carousel-img-1.webp'
import SignupCarouselImg2 from '@assets/images/signup-carousel-img-2.webp'
import SignupCarouselImg3 from '@assets/images/signup-carousel-img-3.webp'
import { useTranslation } from 'react-i18next'

const formAnimationVariants = {
  initial: { x: 20, opacity: 0 },
  animate: { x: 0, opacity: 1 },
  exit: { x: -20, opacity: 0 },
  transition: { duration: 0.3 }
}

interface Props extends CommonPageProps {
  isForRestorePassword?: boolean
}

const Signin: React.FC<Props> = ({ isForRestorePassword = false }) => {
  const { t } = useTranslation('auth')
  const navigate = useNavigate()
  
  const showToast = (message: string, type: ToastType) => {
    if (type === 'error' || type === 'info' || type === 'warning') {
      toast[type](message)
    } else {
      toast(message)
    }
  }

  const {
    isLoading,
    currentSigninAuthStep,
    actionResult,
    verificationError,
    setVerificationError,
    signinFormProps,
    requestRestoreFormProps,
    restorePasswordFormProps,
    getCurrentBackAction
  } = useSigninAuthenticationProcess({ showToast, isForRestorePassword })

  // Carousel items with translations
  const CAROUSEL_ITEMS = [
    {
      image: SignupCarouselImg1,
      text: t('auth:carousel.slide1'),
      alt: t('auth:carousel.slide1')
    },
    {
      image: SignupCarouselImg2,
      text: t('auth:carousel.slide2'),
      alt: t('auth:carousel.slide2')
    },
    {
      image: SignupCarouselImg3,
      text: t('auth:carousel.slide3'),
      alt: t('auth:carousel.slide3')
    }
  ]

  const ActionsResult: React.FC = () => (
    <div className="actions-result">
      <h2>{actionResult.message}</h2>
      <span>{actionResult.description}</span>
      <div className="actions-container">
        {currentSigninAuthStep ===
          SigninAuthenticationSteps.RESET_PASSWORD_RESULT && (
          <Buttons.DefaultButton
            type="button"
            onClick={() => navigate('/signin', { replace: true })}
          >
            {t('button.login')}
          </Buttons.DefaultButton>
        )}
      </div>
    </div>
  )

  const authProcessComponents = {
    [SigninAuthenticationSteps.SIGNIN]: () => (
      <SigninForm isLoading={isLoading} {...signinFormProps} />
    ),
    [SigninAuthenticationSteps.FORGOT_PASSWORD]: () => (
      <RequestRestorePasswordForm
        isLoading={isLoading}
        {...requestRestoreFormProps}
      />
    ),
    [SigninAuthenticationSteps.FORGOT_PASSWORD_RESULT]: () => <ActionsResult />,
    [SigninAuthenticationSteps.RESET_PASSWORD]: () => (
      <RestorePasswordForm
        isLoading={isLoading}
        {...restorePasswordFormProps}
      />
    ),
    [SigninAuthenticationSteps.RESET_PASSWORD_RESULT]: () => <ActionsResult />
  }

  const renderForm = () => (
    <AnimatePresence mode="wait">
      <motion.div
        className="sigin-form"
        key={currentSigninAuthStep}
        {...formAnimationVariants}
      >
        {authProcessComponents[currentSigninAuthStep]?.()}
      </motion.div>
    </AnimatePresence>
  )

  return (
    <ContentLayouts.TwoColumn
      className={cn(styles)}
      leftChild={
        <ContentLayouts.StandardLayout
          className="signin-layout"
          navbarContent={<Navbar backAction={getCurrentBackAction()} />}
          footerContent={<Footer />}
        >
          {renderForm()}
          <Toaster position="bottom-left" />
          
          {/* Modal para error de verificación 403 */}
          <Modals.InfoModal
            isOpen={verificationError !== null}
            title={t('auth:login.accessDenied.title')}
            onClose={() => setVerificationError(null)}
          >
            <div className="space-y-4">
              <p className="text-gray-700 font-medium text-base">
                {verificationError?.detail}
              </p>
              <div className="bg-gray-50 border border-gray-200 rounded-lg p-4 space-y-3">
                <p className="text-xs font-semibold text-gray-600 uppercase tracking-wide">
                  {t('auth:login.accessDenied.accountStatus')}
                </p>
                <div className="text-sm text-gray-700 space-y-2">
                  <div className="flex items-center justify-between p-2 bg-white rounded border border-gray-100">
                    <span>{t('auth:login.accessDenied.emailVerified')}</span>
                    <span>
                      {verificationError?.verified ? '✅' : '❌'}
                    </span>
                  </div>
                  <div className="flex items-center justify-between p-2 bg-white rounded border border-gray-100">
                    <span>{t('auth:login.accessDenied.adminVerified')}</span>
                    <span>
                      {verificationError?.admin_verified ? '✅' : '⏳'}
                    </span>
                  </div>
                </div>
              </div>
              <button
                onClick={() => setVerificationError(null)}
                className="w-full px-4 py-2 bg-main-500 text-white rounded-lg hover:bg-main-600 font-medium transition-colors"
              >
                {t('auth:login.accessDenied.close')}
              </button>
            </div>
          </Modals.InfoModal>
        </ContentLayouts.StandardLayout>
      }
      rightChild={
        <div className="carousel-container">
          <Carousel items={CAROUSEL_ITEMS} />
        </div>
      }
    />
  )
}

export default Signin
