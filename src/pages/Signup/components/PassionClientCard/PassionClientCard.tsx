import { Buttons, OptimizedImage } from '@/components'
import { ResultsApiResponse } from '@/types'
import BackArrowIcon from '@assets/icons/back-arrow.svg?react'
import { useTranslation } from 'react-i18next'

interface PropsPassionClientCard {
  passionClient: ResultsApiResponse
  setModalOpen: React.Dispatch<React.SetStateAction<boolean>>
}

const PassionClientCard = ({
  passionClient,
  setModalOpen
}: PropsPassionClientCard) => {
  const { t } = useTranslation('auth')
  
  return (
    <div className="video-card-container">
      <OptimizedImage
        className="card-image"
        src={passionClient.image}
        alt="sign-up"
        loading="lazy"
        blur
      />
      <div className="card-items">
        <div className="items">
          <div className="selected-profile">
            <h1 className="heading-3">{passionClient.display_name}</h1>
            <span className="paragraph-base">{t('passionCard.selectedProfile')}</span>
            <Buttons.TextButton
              onClick={() => setModalOpen(true)}
              type="button"
            >
              <BackArrowIcon />
              <span className="paragraph-base">{t('passionCard.changeSelection')}</span>
            </Buttons.TextButton>
          </div>
        </div>
      </div>
      <div className="bottom-gradient" />
    </div>
  )
}

export default PassionClientCard
