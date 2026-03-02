import React from 'react'
import { Modals, Buttons } from '@/components'
import { useTranslation } from 'react-i18next'
import { useSearchParams } from 'react-router-dom'

interface ModalClosedProps {
  isOpen: boolean
  onClose: () => void
}

const ModalClosed: React.FC<ModalClosedProps> = ({ isOpen, onClose }) => {
  const { t } = useTranslation(['common'])
  const [searchParams, setSearchParams] = useSearchParams()

  const handleClose = () => {
    // Remover el parámetro "view" de la URL
    searchParams.delete('view')
    setSearchParams(searchParams)

    // Llamar al callback onClose
    onClose()
  }

  return (
    <Modals.InfoModal
      title={t('common:notification.title', '¡Casi listo!')}
      isOpen={isOpen}
      onClose={handleClose} // Usar la función handleClose
    >
      <div className="info-modal mb-5">
        <p className="text-gray-600 text-sm">
          {t(
            'common:notification.message',
            'El proceso casi está completo, solo esperaremos confirmación por parte de la administración y podrás realizar tu feedback.'
          )}
        </p>
      </div>
      <div className="w-full pt-4">
        <div className="flex justify-end">
          <Buttons.DefaultButton
            className="!bg-[#36DCDC] !px-5"
            type="button"
            onClick={handleClose} // Usar la función handleClose
          >
            <span className="text-[#023939]">{t('common:buttons.close', 'Cerrar')}</span>
          </Buttons.DefaultButton>
        </div>
      </div>
    </Modals.InfoModal>
  )
}

export default ModalClosed