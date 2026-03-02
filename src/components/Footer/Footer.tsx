import { useTranslation } from 'react-i18next';
import styles from './styles'

const Footer: React.FC = () => {
  const currentYear = new Date().getFullYear()

  const { t } = useTranslation('common');

  return (
    <div className={styles}>
      <p className="paragraph-base">
        {t('copyright')}, {currentYear}
        <sup>®</sup>
      </p>
    </div>
  )
}

export default Footer
