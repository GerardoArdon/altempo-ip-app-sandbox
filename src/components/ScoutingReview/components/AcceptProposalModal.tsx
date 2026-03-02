import { FC } from 'react'
import { Modals, Buttons } from '@/components'
import { useTranslation } from 'react-i18next'

interface AcceptProposalModalProps {
    isOpen: boolean
    amount: number | string
    isLoading?: boolean
    onClose: () => void
    onConfirm: () => void
}

const ApproveIcon = () => (
    <svg width="64" height="64" viewBox="0 0 64 64" fill="none">
        <circle cx="32" cy="32" r="32" fill="#E6F7FF" />
        <path d="M44 24L28.5 39.5L20 31" stroke="#36DCDC" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
)

const AcceptProposalModal: FC<AcceptProposalModalProps> = ({
    isOpen,
    amount,
    isLoading,
    onClose,
    onConfirm
}) => {
    const { t } = useTranslation(['common'])
    return (
        <Modals.InfoModal
            isOpen={isOpen}
            onClose={onClose}
            style="!max-w-[90%] md:!max-w-[400px]"
            title=""
        >
            <div className="flex flex-col items-center justify-center py-6">
                <ApproveIcon />
                <p className="mt-4 text-center font-semibold">
                    {t('common:modals.confirmAcceptProposal', {
                        amount: amount || '0'
                    })}
                </p>
                <div className="flex flex-col justify-end gap-2 mt-6 w-full">
                    <Buttons.DefaultButton
                        className="!bg-[#36DCDC] !px-5"
                        type="button"
                        onClick={onConfirm}
                        isLoading={isLoading}
                    >
                        <span className="text-[#023939]">
                            {t('common:buttons.acceptProposalWithAmount', {
                                amount: amount || '0'
                            })}
                        </span>
                    </Buttons.DefaultButton>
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

export default AcceptProposalModal