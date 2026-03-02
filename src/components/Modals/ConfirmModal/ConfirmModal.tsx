import React from 'react'
import { DefaultButton, OutlineButton } from '@/components/Buttons'

interface ConfirmModalProps {
  open: boolean
  title: string
  description: string
  confirmText?: string
  cancelText?: string
  onConfirm: () => void
  onCancel: () => void
  loading?: boolean
  children?: React.ReactNode
}

const ConfirmModal: React.FC<ConfirmModalProps> = ({
  open,
  title,
  description,
  confirmText = 'Confirm',
  cancelText = 'Cancel',
  onConfirm,
  onCancel,
  loading = false,
  children,
}) => {
  if (!open) return null

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-40">
      <div className="min-w-[250px] sm:min-w-[400px] md:min-w-[600px] bg-white rounded-xl shadow-lg p-6 max-w-sm">
        <h2 className="text-lg font-bold mb-2">{title}</h2>
        <p className="text-gray-700 mb-6">{description}</p>
        {children}
        <div className="flex flex-col md:flex-row justify-end gap-2 mt-6 w-full">
          <OutlineButton
            className="border-[1px] !border-[#000000c5] !px-5"
            onClick={onCancel}
            disabled={loading}
          >
            <span className="text-black">{cancelText}</span>
          </OutlineButton>
          <DefaultButton
            className="!bg-[#36DCDC] !px-5"
            onClick={onConfirm}
            disabled={loading}
            isLoading={loading}
          >
            <span className="text-[#023939]">{confirmText}</span>
          </DefaultButton>
        </div>
      </div>
    </div>
  )
}

export default ConfirmModal