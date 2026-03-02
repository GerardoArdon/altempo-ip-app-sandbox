import cn from 'classnames'
import styles from './styles'
import { ResultsApiResponse, StepsProps } from '@/types'
import { ContentLayouts } from '@/Layouts'
import { Footer, Navbar, Buttons, Loader } from '@/components'
import { AnimatePresence, motion } from 'framer-motion'
import useAccountPassionClient from './hooks/useAccountPassionClient'
import { useTranslation } from 'react-i18next'
import { translateApiValue } from '@/utils/translationHelpers'


const ANIMATION_VARIANTS = {
  initial: { x: 20, opacity: 0 },
  animate: { x: 0, opacity: 1 },
  exit: { x: -20, opacity: 0 },
  transition: { duration: 0.3 }
}

const AccountPassionClient: React.FC<StepsProps> = ({
  className,
  formik,
  next,
  prev,
  setPassionClient
}) => {
  const { loading, typesClient } = useAccountPassionClient()
  const { t } = useTranslation(['auth', 'business']);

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
                <h2>{t('onboarding.stepZero.title')}</h2>
                <p>
                  {t('onboarding.stepZero.description')}
                </p>
              </div>
              <div className="process-steps">
                {(typesClient.filter(typeClient => typeClient.name !== 'ADMIN') ?? []).map((typeClient: ResultsApiResponse) => {
                  const { id, image, name, display_name } = typeClient
                  
                  // Translate the API value using the name field as the key
                  const translatedName = translateApiValue(
                    t,
                    'business:clientTypes',
                    name,
                    display_name // Fallback to API's display_name if translation not found
                  )

                  return (
                    <Buttons.CustomCardButton
                      key={id}
                      onClick={() => {
                        formik.setFieldValue('role', id)
                        setPassionClient?.(typeClient)
                        next()
                      }}
                      isSelected
                      imageSrc={image ?? ''}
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

export default AccountPassionClient
