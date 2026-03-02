import cn from 'classnames'
import { useNavigate } from 'react-router-dom'
import { Buttons, Footer, Navbar, Inputs, Loader } from '@/components'
import { ContentLayouts } from '@/Layouts'
import { StepsProps, ToastType } from '@/types'
import styles from './styles'
import usePersonalInformation from './hooks/usePersonalInformation'

import { Toaster, toast } from 'sonner'
import { useEffect, useState } from 'react'
import { useAuthStore } from '@/store/authStore'
import useCatalogs from './hooks/useGetCatalogs'
import { useTranslation } from 'react-i18next'

const PersonalInformation: React.FC<StepsProps> = ({
  typeClient,
  totalSteps,
  formik,
  rightChildComponent,
  successFetch,
  prev
}) => {
  const navigate = useNavigate()
  const { t } = useTranslation('auth')

  const showToast = (message: string, type: ToastType) => {
    switch (type) {
      case 'error':
        toast.error(message)
        break
      case 'info':
        toast.info(message)
        break
      case 'warning':
        toast.warning(message)
        break
      default:
        toast(message)
        break
    }
  }

  const [sendingForm, setSendingForm] = useState(false)
  const { catalogs, loading } = useCatalogs()
  const { formikLogin } = usePersonalInformation(showToast, formik)

  useEffect(() => {
    if (successFetch) setSendingForm(false)
  }, [successFetch])

  return (
    <ContentLayouts.TwoColumn
      className={cn(styles)}
      leftChild={
        <ContentLayouts.StandardLayout
          navbarContent={<Navbar backAction={prev} />}
          footerContent={<Footer />}
          className="left-child-container"
        >
          {sendingForm || loading ? (
            <Loader loading={sendingForm} />
          ) : successFetch ? (
            <div className="account-validation-message">
              <div className="message-container">
                <h1 className="heading-3">{t('personalInformation.success.title')}</h1>
                <p className="heading-6">
                  {t('personalInformation.success.subtitle')}
                </p>
                <p className="paragraph">
                  {t('personalInformation.success.description')}
                </p>
              </div>
              <Buttons.OutlineButton
                type="button"
                className="btn-login"
                onClick={() => {
                  useAuthStore.getState().logout()
                  setTimeout(() => {
                    navigate('/signin')
                  }, 500)
                }}
              >
                <span className="paragraph">{t('personalInformation.success.loginButton')}</span>
              </Buttons.OutlineButton>
            </div>
          ) : (
            <div className="process-container">
              <div className="user-type-client">
                <div className="process-header">
                  {typeClient && (
                    <div className="type-client-selected">
                      <p>{t('personalInformation.selectedType', { type: typeClient })}</p>
                    </div>
                  )}

                  <p>{totalSteps}</p>
                  <h2>{t('personalInformation.title')}</h2>
                </div>

                <div className="form-container">
                  <div className="form-row">
                    <Inputs.Text
                      label={t('personalInformation.formLabels.fullName')}
                      name="name"
                      id="name"
                      onBlur={formikLogin.handleBlur}
                      onChange={formikLogin.handleChange}
                      value={formikLogin.values.name}
                      disabled={sendingForm}
                      error={
                        formikLogin.touched.name && formikLogin.errors.name
                          ? formikLogin.errors.name
                          : ''
                      }
                    />
                  </div>
                  <div className="form-row">
                    <Inputs.Text
                      label={t('personalInformation.formLabels.username')}
                      name="username"
                      id="username"
                      onBlur={formikLogin.handleBlur}
                      onChange={formikLogin.handleChange}
                      value={formikLogin.values.username}
                      disabled={sendingForm}
                      error={
                        formikLogin.touched.username &&
                        formikLogin.errors.username
                          ? formikLogin.errors.username
                          : ''
                      }
                    />
                    <Inputs.Text
                      label={t('personalInformation.formLabels.email')}
                      name="email"
                      type="email"
                      onBlur={formikLogin.handleBlur}
                      onChange={formikLogin.handleChange}
                      value={formikLogin.values.email}
                      disabled={sendingForm}
                      error={
                        formikLogin.touched.email && formikLogin.errors.email
                          ? formikLogin.errors.email
                          : ''
                      }
                    />
                  </div>
                  <div className="form-row">
                    <Inputs.Text
                      label={t('personalInformation.formLabels.password')}
                      name="password1"
                      type="password"
                      id="password1"
                      onBlur={formikLogin.handleBlur}
                      helperText={t('personalInformation.helperTexts.password')}
                      onChange={formikLogin.handleChange}
                      disabled={sendingForm}
                      error={
                        formikLogin.touched.password1 &&
                        formikLogin.errors.password1
                          ? formikLogin.errors.password1
                          : ''
                      }
                    />
                    <Inputs.Text
                      label={t('personalInformation.formLabels.confirmPassword')}
                      name="password2"
                      type="password"
                      id="password2"
                      onBlur={formikLogin.handleBlur}
                      onChange={formikLogin.handleChange}
                      disabled={sendingForm}
                      error={
                        formikLogin.touched.password2 &&
                        formikLogin.errors.password2
                          ? formikLogin.errors.password2
                          : ''
                      }
                    />
                  </div>
                  <div className="form-row">
                    <Inputs.Select
                      label={t('personalInformation.formLabels.country')}
                      id="country"
                      name="country"
                      options={catalogs.countries ?? []}
                      disabled={sendingForm}
                      onSelectChange={(option) => {
                        formikLogin.setFieldValue('country', option)
                      }}
                      onBlur={() => {
                        formikLogin.setFieldTouched('country', true)
                      }}
                      value={formikLogin.values.country?.value}
                      error={
                        formikLogin.touched.country &&
                        formikLogin.errors.country
                          ? typeof formikLogin.errors.country === 'string'
                            ? formikLogin.errors.country
                            : t('personalInformation.errors.countryRequired')
                          : ''
                      }
                      selectedValue={formikLogin.values.country}
                    />
                    <div className={sendingForm ? 'pointer-events-none opacity-50' : ''}>
                      <Inputs.Date
                        label={t('personalInformation.formLabels.birthDate')}
                        onChange={async (value) => {
                          if (sendingForm) return
                          // Convert Date to ISO string (YYYY-MM-DD) for consistent storage and validation
                          const isoDate = value ? value.toISOString().split('T')[0] : ''
                          // Set value and validate asynchronously to ensure validation uses new value
                          await formikLogin.setFieldValue('birth_date', isoDate, false)
                          await formikLogin.setFieldTouched('birth_date', true, false)
                          // Manually trigger validation with the new value
                          formikLogin.validateField('birth_date')
                        }}
                      value={
                        formikLogin.values.birth_date
                          ? new Date(formikLogin.values.birth_date)
                          : undefined
                      }
                      error={
                        formikLogin.touched.birth_date &&
                        formikLogin.errors.birth_date
                          ? typeof formikLogin.errors.birth_date === 'string'
                            ? formikLogin.errors.birth_date
                            : t('personalInformation.errors.birthDateRequired')
                          : ''
                      }
                      lockFutureDates
                    />
                    </div>
                  </div>
                  <div className="form-row">
                    <Inputs.Select
                      label={t('personalInformation.formLabels.gender')}
                      id="gender"
                      name="gender"
                      options={catalogs.genders ?? []}
                      disabled={sendingForm}
                      error={
                        formikLogin.touched.gender &&
                        formikLogin.errors.gender
                          ? typeof formikLogin.errors.gender === 'string'
                            ? formikLogin.errors.gender
                            : t('personalInformation.errors.genderRequired')
                          : ''
                      }
                      onSelectChange={(option) =>
                        formikLogin.setFieldValue('gender', option)
                      }
                      onBlur={() => {
                        formikLogin.setFieldTouched('gender', true)
                      }}
                      value={formikLogin.values.gender?.value}
                      selectedValue={formikLogin.values.gender}
                    />
                    <Inputs.Text
                      label={t('personalInformation.formLabels.phone')}
                      id="phone_number"
                      name="phone_number"
                      optional
                      type="tel"
                      disabled={sendingForm}
                      value={formikLogin.values.phone_number}
                      error={
                        formikLogin.touched.phone_number &&
                        formikLogin.errors.phone_number
                          ? formikLogin.errors.phone_number
                          : ''
                      }
                      onChange={formikLogin.handleChange}
                      onBlur={formikLogin.handleBlur}
                    />
                  </div>
                  {window.location.pathname === '/ -music' ? (
                    <div className="form-row">
                      <Inputs.Select
                        label={t('personalInformation.formLabels.musicianRole')}
                        id="referral_source"
                        name="referral_source"
                        options={[]}
                        disabled={sendingForm}
                        onSelectChange={() => null}
                        // value={formik.values.referral_source}
                        // selectedValue={formik.values.referral_source}
                        // error={formik.errors.referral_source}
                      />
                      <Inputs.Select
                        label={t('personalInformation.formLabels.referralSource')}
                        id="referral_source"
                        name="referral_source"
                        options={catalogs.referral_source ?? []}
                        disabled={sendingForm}
                        onSelectChange={(option) =>
                          formik.setFieldValue('referral_source', option)
                        }
                        value={formik.values.referral_source}
                        selectedValue={formik.values.referral_source}
                        error={formikLogin.errors.referral_source}
                      />
                    </div>
                  ) : (
                    <div className="form-row">
                      <Inputs.Select
                        label={t('personalInformation.formLabels.referralSource')}
                        id="referral_source"
                        name="referral_source"
                        options={catalogs.referral_source ?? []}
                        disabled={sendingForm}
                        onSelectChange={(option) =>
                          formik.setFieldValue('referral_source', option)
                        }
                        value={formik.values.referral_source}
                        selectedValue={formik.values.referral_source}
                        error={
                          formikLogin.errors.referral_source &&
                          typeof formikLogin.touched.referral_source ===
                            'string'
                            ? formikLogin.errors.referral_source
                            : ''
                        }
                      />
                      <div></div>
                    </div>
                  )}
                </div>

                <div className="btns-actions">
                  <Buttons.OutlineButton onClick={prev} disabled={sendingForm}>
                    <span className="paragraph-base">{t('personalInformation.buttons.back')}</span>
                  </Buttons.OutlineButton>
                  <Buttons.DefaultButton
                    type="button"
                    disabled={sendingForm}
                    onClick={async () => {
                      console.log('User role:', formik.values.role)
                      setSendingForm(true)
                      try {
                        await formikLogin.submitForm()
                        
                        // Check the status set by the onSubmit handler
                        if (formikLogin.status?.success) {
                          await formik.submitForm()
                          
                          // Get user role to determine redirect path
                          const userRole = formik.values.role
                          
                          setTimeout(() => {
                            // Redirect students to waitlist page, others to email verification
                            if (userRole === 2) {
                              navigate('/student-waitlist')
                            } else {
                              navigate('/verify-email-check', { state: { from: '/signup' } })
                            }
                          }, 1000)
                        } else {
                          // Registration failed, toast was already shown
                          setSendingForm(false)
                        }
                      } catch (error: any) {
                        setSendingForm(false)
                        
                        // Check if error has response data with field-specific errors
                        if (error?.response?.status === 400 && error?.response?.data) {
                          const errorData = error.response.data
                          
                          // Check for username error
                          if (errorData.username && Array.isArray(errorData.username) && errorData.username.length > 0) {
                            showToast(errorData.username[0], 'error')
                            return
                          }
                          
                          // Check for email error
                          if (errorData.email && Array.isArray(errorData.email) && errorData.email.length > 0) {
                            showToast(errorData.email[0], 'error')
                            return
                          }
                          
                          // Check for other field errors
                          const firstErrorField = Object.keys(errorData)[0]
                          if (firstErrorField && Array.isArray(errorData[firstErrorField])) {
                            showToast(errorData[firstErrorField][0], 'error')
                            return
                          }
                        }
                        
                        // Fallback to generic error message
                        showToast(t('personalInformation.errors.createAccountError'), 'error')
                      }
                    }}
                  >
                    {sendingForm ? (
                      <div className="flex items-center gap-2">
                        <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white"></div>
                        <span className="paragraph-base">{t('personalInformation.buttons.creatingAccount')}</span>
                      </div>
                    ) : (
                      <span className="paragraph-base">{t('personalInformation.buttons.createAccount')}</span>
                    )}
                  </Buttons.DefaultButton>
                </div>
              </div>
            </div>
          )}
          <Toaster position="bottom-left" />
        </ContentLayouts.StandardLayout>
      }
      rightChild={rightChildComponent}
    />
  )
}
export default PersonalInformation
