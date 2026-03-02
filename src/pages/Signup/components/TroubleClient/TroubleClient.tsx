import cn from 'classnames'
import { Buttons, Footer, Inputs, Loader, Navbar } from '@/components'
import { ContentLayouts } from '@/Layouts'
import { OnboardingDifficulty, StepsProps } from '@/types'
import useTroubleClient from './hooks/useTroubleClient'
import styles from './styles'
import { useTranslation } from 'react-i18next'

const TroubleClient: React.FC<StepsProps> = ({
  totalSteps,
  formik,
  typeClient,
  rightChildComponent,
  next,
  prev
}) => {
  const { loading, optionsDifficults } = useTroubleClient(formik.values.role)
  const { t } = useTranslation('auth')
  
  const handleToggleDifficulty = (id: number) => {
    const current = formik.values.client_onboarding_difficulties
    const exists = current.some(
      (item: OnboardingDifficulty) => item.difficulty === id
    )

    const updated = exists
      ? current.filter((item: OnboardingDifficulty) => item.difficulty !== id)
      : [...current, { difficulty: id }]

    formik.setFieldValue('client_onboarding_difficulties', updated)
  }

  return (
    <ContentLayouts.TwoColumn
      className={cn(styles)}
      leftChild={
        <ContentLayouts.StandardLayout
          navbarContent={<Navbar backAction={prev} />}
          footerContent={<Footer />}
          className="left-child-container"
        >
          {loading ? (
            <Loader loading={loading} />
          ) : (
            <div className="process-container">
              <div className="user-type-client">
                <div className="process-header">
                  <div className="type-client-selected">
                    <p>{t('troubleClient.selectedType', { type: typeClient })}</p>
                  </div>
                  <p>{totalSteps}</p>
                  <h2>{t('troubleClient.title')}</h2>
                  <p>
                    {t('troubleClient.description')}
                  </p>
                </div>

                <div className="options-checkboxs">
                  {optionsDifficults.map((difficult) => {
                    const isChecked =
                      formik.values.client_onboarding_difficulties.some(
                        (item: OnboardingDifficulty) =>
                          item.difficulty === difficult.id
                      )
                    
                    const translatedDescription = t(`troubleClient.difficulties.${difficult.type}`, { defaultValue: difficult.description })

                    return (
                      <Buttons.CheckboxButton
                        key={difficult.id}
                        id={`difficult-${difficult.id}`}
                        label={translatedDescription}
                        checked={isChecked}
                        onChange={() => handleToggleDifficulty(difficult.id)}
                      />
                    )
                  })}
                  <Inputs.TextArea
                    label={t('troubleClient.shareDifficulty')}
                    name="otherDifficult"
                    placeholder={t('troubleClient.placeholder')}
                    className="input-text-area"
                    value={formik.values.otherDifficult}
                    onValueChange={(value) =>
                      formik.setFieldValue('otherDifficult', value)
                    }
                    error={formik.errors.otherDifficult}
                  />
                </div>

                <div className="btns-actions">
                  <Buttons.OutlineButton
                    className="cancel-button"
                    type="button"
                    onClick={prev}
                  >
                    <span className="paragraph-base">{t('troubleClient.buttons.previous')}</span>
                  </Buttons.OutlineButton>
                  <Buttons.DefaultButton
                    className="submit-button"
                    type="submit"
                    onClick={() =>
                      formik.values.client_onboarding_difficulties.length
                        ? next()
                        : null
                    }
                    disabled={
                      formik.values.client_onboarding_difficulties.length === 0
                    }
                  >
                    <span className="paragraph-base">{t('troubleClient.buttons.next')}</span>
                  </Buttons.DefaultButton>
                </div>
              </div>
            </div>
          )}
        </ContentLayouts.StandardLayout>
      }
      rightChild={rightChildComponent}
    />
  )
}
export default TroubleClient
