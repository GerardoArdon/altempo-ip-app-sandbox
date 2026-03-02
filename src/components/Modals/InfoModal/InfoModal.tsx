import cn from 'classnames'
import styles from './styles'

interface ModalProps {
  isOpen: boolean
  title: string
  style?: string
  children: React.ReactNode
  onClose: () => void
}

const InfoModal: React.FC<ModalProps> = ({
  isOpen,
  title,
  children,
  style,
  onClose
}) => {
  const handleModalClick = (e: React.MouseEvent<HTMLDivElement>) => {
    e.stopPropagation()
  }
  if (!isOpen) return null

  return (
    <div className={cn(styles)}>
      <div className="modal-overlay" onClick={onClose}>
        <div className={`modal-content ${style}`} onClick={handleModalClick}>
          {title && <div className="modal-header">{title}</div>}
          <div className={title ? 'modal-body' : ''}>{children}</div>
        </div>
      </div>
    </div>
  )
}
export default InfoModal
