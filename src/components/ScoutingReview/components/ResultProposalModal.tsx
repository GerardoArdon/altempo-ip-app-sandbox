import { FC } from 'react'
import { Modals, Buttons } from '@/components'
import { useTranslation } from 'react-i18next'

interface ResultProposalModalProps {
    isOpen: boolean
    type: 'accepted' | 'rejected'
    pdfUrl?: string
    onClose: () => void
}

const SuccessIcon = () => (
    <svg width="403" height="314" viewBox="0 0 403 314" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path opacity="0.4" d="M201.5 55C231.871 55 256.5 79.844 256.5 110.5C256.5 141.156 231.871 166 201.5 166C171.129 166 146.5 141.156 146.5 110.5C146.5 79.844 171.129 55 201.5 55Z" stroke="#DECEFF"/>
        <path opacity="0.3" d="M201.5 24C249.546 24 288.5 63.1724 288.5 111.5C288.5 159.828 249.546 199 201.5 199C153.454 199 114.5 159.828 114.5 111.5C114.5 63.1724 153.454 24 201.5 24Z" stroke="#DECEFF"/>
        <path opacity="0.4" d="M201.5 -26C277.161 -26 338.5 35.5591 338.5 111.5C338.5 187.441 277.161 249 201.5 249C125.839 249 64.5 187.441 64.5 111.5C64.5 35.5591 125.839 -26 201.5 -26Z" stroke="#DECEFF"/>
        <circle opacity="0.2" cx="201.5" cy="112" r="201" stroke="#DECEFF"/>
        <path opacity="0.4" d="M202 143.75C184.189 143.75 169.75 129.311 169.75 111.5C169.75 93.6888 184.189 79.25 202 79.25C219.811 79.25 234.25 93.6888 234.25 111.5C234.25 129.311 219.811 143.75 202 143.75Z" fill="#7505E0"/>
        <path fillRule="evenodd" clipRule="evenodd" d="M216.212 104.527C217.331 103.306 217.248 101.408 216.027 100.289C214.806 99.169 212.908 99.2515 211.788 100.473L197.406 116.163L192.121 110.879C190.95 109.707 189.05 109.707 187.879 110.879C186.707 112.05 186.707 113.95 187.879 115.121L195.379 122.621C195.957 123.2 196.747 123.517 197.565 123.499C198.383 123.481 199.158 123.13 199.712 122.527L216.212 104.527Z" fill="#7505E0"/>
    </svg>
)

const ResultProposalModal: FC<ResultProposalModalProps> = ({
    isOpen,
    type,
    pdfUrl,
    onClose
}) => {
    const { t } = useTranslation(['common'])
    return (
        <Modals.InfoModal
            isOpen={isOpen}
            onClose={onClose}
            style="!max-w-[90%] md:!max-w-[600px]"
            title={""}
        >
            <div className="flex flex-col items-center justify-center py-6">
                <SuccessIcon />
                <p className="-mt-12 text-center font-semibold">
                    {type === 'accepted'
                        ? t('common:modals.proposalAccepted')
                        : t('common:modals.proposalRejected')}
                </p>
                <div className="flex justify-end gap-2 mt-6 w-full">
                    <Buttons.OutlineButton
                        className="border-[1px] !border-[#000000c5] !px-5"
                        type="button"
                        onClick={onClose}
                    >
                        <span className="text-black">{t('common:buttons.close')}</span>
                    </Buttons.OutlineButton>
                    {type === 'accepted' && pdfUrl && (
                        <Buttons.DefaultButton
                            className="!bg-[#36DCDC] !px-5"
                            type="button"
                            onClick={() => window.open(pdfUrl, '_blank')}
                        >
                            {t('common:buttons.download')}
                        </Buttons.DefaultButton>
                    )}
                </div>
            </div>
        </Modals.InfoModal>
    )
}

export default ResultProposalModal