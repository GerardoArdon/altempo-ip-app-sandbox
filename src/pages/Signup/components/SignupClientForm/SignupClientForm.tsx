import cn from 'classnames'
import { ContentLayouts } from '@/Layouts'
import { StepsProps } from '@/types'
import { Buttons, Footer, Inputs, Loader, Navbar } from '@/components'
import useUserTypeClient from './hooks/useSignupClientForm'
import styles from './styles'
import { useTranslation } from 'react-i18next'

const SignupClientForm: React.FC<StepsProps> = ({
  totalSteps,
  formik,
  typeClient,
  rightChildComponent,
  next,
  prev
}) => {
  const { loading, typeUsers } = useUserTypeClient(formik.values.client_type)
  const { t } = useTranslation('auth')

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
                    <p>{t('clientDetailSelection.selectedType', { type: typeClient })}</p>
                  </div>
                  <p>{totalSteps}</p>
                  <h2>{t('clientDetailSelection.title')}</h2>
                  <p>
                    {t('clientDetailSelection.description')}
                  </p>
                </div>
                <div className="process-steps">
                  {(typeUsers ?? []).map((type) => {
                    const { allows_custom_text, id, image, name, type: typeKey } = type
                    const isChecked = formik.values.client_detail === id
                    const translatedName = t(`clientDetailSelection.types.${typeKey}`, { defaultValue: name })

                    if (!allows_custom_text)
                      return (
                        <Buttons.CardCheckbox
                          key={id}
                          image={image}
                          subtitle={translatedName}
                          id={id}
                          typeCheck
                          onChange={() =>
                            formik.setFieldValue('client_detail', id)
                          }
                          checked={isChecked}
                        />
                      )
                    else
                      return (
                        <div key={id}>
                          <Buttons.CardCheckbox
                            image={image}
                            subtitle={translatedName}
                            id={id}
                            typeCheck
                            checked={isChecked}
                            onChange={() =>
                              formik.setFieldValue('client_detail', id)
                            }
                          />
                          <Inputs.Text
                            label={t('clientDetailSelection.specifyLabel')}
                            name="otherTypeUser"
                            value={formik.values.otherTypeUser}
                            onChange={formik.handleChange}
                            error={formik.errors.otherTypeUser}
                            className="mt-2"
                          />
                        </div>
                      )
                  })}
                </div>
                <div className="btns-actions">
                  <Buttons.OutlineButton
                    className="cancel-button"
                    type="button"
                    onClick={prev}
                  >
                    <span className="paragraph-base">{t('clientDetailSelection.buttons.previous')}</span>
                  </Buttons.OutlineButton>
                  <Buttons.DefaultButton
                    className="submit-button"
                    type="submit"
                    onClick={() =>
                      formik.values.client_detail ? next() : null
                    }
                    disabled={formik.values.client_detail === 0}
                  >
                    <span className="paragraph-base">{t('clientDetailSelection.buttons.next')}</span>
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

export default SignupClientForm
