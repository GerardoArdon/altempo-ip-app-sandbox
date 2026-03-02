import React from 'react'
import { Modals, Buttons } from '@/components'
import { useTranslation } from 'react-i18next'
import { useSearchParams } from 'react-router-dom'

interface ModalMusicianConfirmProps {
  isOpen: boolean
  onClose: () => void
}

const ModalMusicianConfirm: React.FC<ModalMusicianConfirmProps> = ({ isOpen, onClose }) => {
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
      title={t('common:notification.title_musician_confirm', '¡Falta confirmación!')}
      isOpen={isOpen}
      onClose={handleClose}
    >
      <div className="info-modal mb-5">
        <p className="text-gray-600 text-sm">
          {t(
            'common:notification.message_musician_confirm',
            'El músico debe confirmar que acepta el evento para poder continuar.'
          )}
        </p>
      </div>
      <div className="w-full pt-4">
        <div className="flex justify-end">
          <Buttons.DefaultButton
            className="!bg-[#36DCDC] !px-5"
            type="button"
            onClick={handleClose}
          >
            <span className="text-[#023939]">{t('common:buttons.close', 'Cerrar')}</span>
          </Buttons.DefaultButton>
        </div>
      </div>
    </Modals.InfoModal>
  )
}

export default ModalMusicianConfirm