import { ReactNode } from 'react'
import { Buttons } from '@/components'
import AddIcon from '@assets/icons/add.svg?react'

interface PropsCardInfo {
  icon: ReactNode
  title: string
  number: string
  bgColor: string
  onClick?: () => void
}

const CardInfo = ({ icon, number, title, bgColor, onClick }: PropsCardInfo) => {
  return (
    <div className={`card-music ${bgColor}`}>
      <div className="icon-card">{icon}</div>
      <div className="info-card">
        <p className="title">{title}</p>
        {onClick ? (
          <div className="flex flex-wrap gap-3 mt-2">
            <p className="text-2xl font-medium">{number}</p>
            <Buttons.DefaultButton
              className="submit-button"
              type="button"
              onClick={onClick}
            >
              <AddIcon style={{ color: '#009A19' }} />
              <span>Agregar más</span>
            </Buttons.DefaultButton>
          </div>
        ) : (
          <p className="text-2xl font-medium">{number}</p>
        )}
      </div>
    </div>
  )
}

export default CardInfo
