import cn from 'classnames'
import {
  RequestRestorePasswordFields,
  RequestRestorePasswordRequiredFields
} from '@/types'
import { Buttons, Inputs } from '@/components'
import commonStyles from '../commonStyles'
import styles from './styles'
import { useTranslation } from 'react-i18next'

type Props = {
  isLoading: boolean
  requestRestoreFields: RequestRestorePasswordFields
  requiredFieldsErrors?: RequestRestorePasswordRequiredFields
  onSubmit: (e: React.FormEvent<HTMLFormElement>) => void
  onChangeText: (e: React.ChangeEvent<HTMLInputElement>) => void
}

const RequestRestorePasswordForm: React.FC<Props> = ({
  isLoading,
  requestRestoreFields,
  requiredFieldsErrors,
  onChangeText,
  onSubmit
}) => {

  const { t } = useTranslation('auth');
  return (
    <div className={cn(commonStyles, styles)}>
      <div className="form-header">
        <h1 className="title heading-4">{t('requestRestorePassword.title')}</h1>
        <p className="description paragraph-base">
          {t('requestRestorePassword.description')}
        </p>
      </div>
      <form className="form-container" onSubmit={onSubmit} method="post">
        <div className="form-group">
          <Inputs.Text
            autoComplete="username"
            label={t('requestRestorePassword.formLabels.email')}
            name="email"
            type="email"
            value={requestRestoreFields.email}
            onChange={onChangeText}
            error={requiredFieldsErrors?.email}
          />
        </div>
        <div className="actions">
          <Buttons.DefaultButton
            className="submit-button themed"
            type="submit"
            isLoading={isLoading}
          >
            <span className="paragraph-base">{t('requestRestorePassword.sendButton')}</span>
          </Buttons.DefaultButton>
        </div>
      </form>
    </div>
  )
}

export default RequestRestorePasswordForm
