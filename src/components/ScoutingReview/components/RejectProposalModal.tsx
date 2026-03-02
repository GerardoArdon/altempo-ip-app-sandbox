import { FC } from 'react'
import { Modals, Buttons } from '@/components'
import { useTranslation } from 'react-i18next'

interface RejectProposalModalProps {
    isOpen: boolean
    isLoading?: boolean
    rejectReason: string
    onChangeReason: (v: string) => void
    onClose: () => void
    onConfirm: () => void
}

const RejectIcon = () => (
    <svg width="80" height="80" viewBox="0 0 80 80" fill="none">
        <circle cx="40" cy="40" r="40" fill="#FFEAEA" />
        <path d="M28 28L52 52" stroke="#FF4D4F" strokeWidth="4" strokeLinecap="round" />
        <path d="M52 28L28 52" stroke="#FF4D4F" strokeWidth="4" strokeLinecap="round" />
    </svg>
)

const RejectProposalModal: FC<RejectProposalModalProps> = ({
    isOpen,
    isLoading,
    rejectReason,
    onChangeReason,
    onClose,
    onConfirm
}) => {
    const { t } = useTranslation(['common'])
    return (
        <Modals.InfoModal
            isOpen={isOpen}
            onClose={onClose}
            style="!max-w-[90%] md:!max-w-[400px]"
            title={""}
        >
            <div className="flex flex-col items-center justify-center py-6">
                <RejectIcon />
                <p>
                    {t('common:modals.confirmRejectProposal')}
                </p>
                <textarea
                    className="w-full mt-4 p-2 border border-gray-300 rounded"
                    placeholder={t('common:modals.rejectReasonPlaceholder')}
                    value={rejectReason}
                    onChange={e => onChangeReason(e.target.value)}
                    rows={3}
                />
                <div className="flex flex-col justify-end gap-2 mt-6 w-full">
                    <Buttons.OutlineButton
                        className="!border-red-500 !text-red-600 !px-5"
                        type="button"
                        onClick={onConfirm}
                        isLoading={isLoading}
                    >
                        <span className="text-red-600">
                            {t('common:buttons.rejectProposal')}
                        </span>
                    </Buttons.OutlineButton>
                    <Buttons.OutlineButton
                        className="border-[1px] !border-[#000000c5] !px-5"
                        type="button"
                        onClick={onClose}
                        disabled={isLoading}
                    >
                        <span className="text-black">{t('common:buttons.close')}</span>
                    </Buttons.OutlineButton>
                </div>
            </div>
        </Modals.InfoModal>
    )
}

export default RejectProposalModal