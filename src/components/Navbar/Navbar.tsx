import cn from 'classnames'
import { Buttons } from '@/components'
import LanguageSwitcher from '@/components/LanguageSwitcher'
import styles from './styles'

import AltempoIcon from '@assets/icons/altempo.svg?react'
import ArrowLeftIcon from '@assets/icons/arrow-left.svg?react'
import { useTranslation } from 'react-i18next'

type Props = {
  className?: string
  backAction?: () => void
}

const Navbar: React.FC<Props> = ({ className, backAction }) => {
  const openExternalPage = () => (window.location.href = 'https://altempo.app/')
  const { t } = useTranslation('common');

  return (
    <div className={cn(styles, 'paragraph-base', 'text-accent-950', className)}>
      <div>
        {backAction && (
          <Buttons.DefaultButton onClick={backAction}>
            <ArrowLeftIcon className="icon" />
            <span>{t('buttons.back')}</span>
          </Buttons.DefaultButton>
        )}
      </div>
      <div className="grow">
        <a onClick={openExternalPage} className="hover:cursor-pointer">
          <AltempoIcon className="altempo-icon" />
        </a>
      </div>
      <div>
        <LanguageSwitcher variant="dropdown" />
      </div>
    </div>
  )
}

export default Navbar
