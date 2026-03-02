import cn from 'classnames'
import { Buttons, Inputs } from '@/components'
import { RestorePasswordFields, RestorePasswordRequiredFields } from '@/types'
import commonStyles from '../commonStyles'
import styles from './styles'
import { useTranslation } from 'react-i18next'

type Props = {
  isLoading: boolean
  restorePasswordFields: RestorePasswordFields
  requiredFieldsErrors?: RestorePasswordRequiredFields
  onChangeText: (e: React.ChangeEvent<HTMLInputElement>) => void
  onSubmit: (e: React.FormEvent<HTMLFormElement>) => void
}

const RestorePasswordForm: React.FC<Props> = ({
  isLoading,
  restorePasswordFields,
  requiredFieldsErrors,
  onChangeText,
  onSubmit
}) => {

  const { t } = useTranslation('auth');

  return (
    <div className={cn(commonStyles, styles)}>
      <div className="form-header">
        <h1 className="title heading-4">{t('restorePassword.title')}</h1>
        <p className="description paragraph-base">
          {t('restorePassword.description')}
        </p>
      </div>
      <form className="form-container" onSubmit={onSubmit}>
        <div className="form-group">
          <Inputs.Text
            autoComplete="new-password"
            label={t('restorePassword.formLabels.newPassword')}
            name="password"
            type="password"
            id="password"
            value={restorePasswordFields.password}
            onChange={onChangeText}
            error={requiredFieldsErrors?.password}
          />
        </div>
        <div className="form-group">
          <Inputs.Text
            autoComplete="new-password"
            label={t('restorePassword.formLabels.confirmPassword')}
            name="confirmPassword"
            type="password"
            id="confirmPassword"
            value={restorePasswordFields.confirmPassword}
            onChange={onChangeText}
            error={requiredFieldsErrors?.confirmPassword}
          />
        </div>
        <div className="actions">
          <Buttons.DefaultButton
            className="submit-button themed"
            type="submit"
            isLoading={isLoading}
          >
            <span className="paragraph-base">{t('restorePassword.button.continue')}</span>
          </Buttons.DefaultButton>
        </div>
      </form>
    </div>
  )
}

export default RestorePasswordForm
