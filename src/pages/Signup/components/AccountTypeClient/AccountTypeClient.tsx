import cn from 'classnames'
import styles from './styles'
import { StepsProps } from '@/types'
import { ContentLayouts } from '@/Layouts'
import { Footer, Navbar, Buttons, Loader } from '@/components'
import { AnimatePresence, motion } from 'framer-motion'
import useAccountTypeClient from './hooks/useAccountTypeClient'
import { useTranslation } from 'react-i18next'

const ANIMATION_VARIANTS = {
  initial: { x: 20, opacity: 0 },
  animate: { x: 0, opacity: 1 },
  exit: { x: -20, opacity: 0 },
  transition: { duration: 0.3 }
}

const AccountTypeClient: React.FC<StepsProps> = ({
  totalSteps,
  className,
  formik,
  next,
  prev,
  setTypeClient
}) => {
  const { loading, accountTypes } = useAccountTypeClient()
  const { t } = useTranslation('auth')
  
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
                <h2>{t('accountTypeSelection.title')}</h2>
                <p>
                  {t('accountTypeSelection.description')}
                </p>
              </div>
              <div className="process-steps">
                {(accountTypes ?? []).map((account) => {
                  const translatedName = t(`accountTypeSelection.types.${account.name}`, { defaultValue: account.display_name })
                  
                  return (
                    <Buttons.CustomCardButton
                      key={account.id}
                      onClick={() => {
                        setTypeClient?.(translatedName)
                        formik.setFieldValue('client_type', account.id)
                        next()
                      }}
                      imageSrc={account.image ?? ''}
                      imageAlt={translatedName}
                      title={translatedName}
                    />
                  )
                })}
              </div>
            </div>
          </motion.div>
        </AnimatePresence>
      )}
    </ContentLayouts.StandardLayout>
  )
}

export default AccountTypeClient
