import cn from 'classnames'
import styles from './styles'
import AlertIcon from '@assets/icons/alert.svg?react'

interface ModalProps {
  isOpen: boolean
  title: string
  subtitle: string
  icon?: string
  onClose: () => void
  onAccept: () => void
}

const AlertModal: React.FC<ModalProps> = ({
  isOpen,
  title,
  subtitle,
  onClose,
  onAccept
}) => {
  const handleModalClick = (e: React.MouseEvent<HTMLDivElement>) => {
    e.stopPropagation()
  }
  if (!isOpen) return null

  return (
    <div className={cn(styles)}>
      <div className="modal-overlay" onClick={onClose}>
        <div className="modal-content" onClick={handleModalClick}>
          <AlertIcon />
          <div className="modal-header">{title}</div>
          <div className="modal-body">{subtitle}</div>
          <div className="modal-footer">
            <button onClick={onClose} className="modal-cancel-button">
              Cancelar
            </button>
            <button
              onClick={() => {
                onAccept()
                setTimeout(() => {
                  onClose()
                }, 400)
              }}
              className="modal-accept-button"
            >
              Aceptar
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
export default AlertModal
