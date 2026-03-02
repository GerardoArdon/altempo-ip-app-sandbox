import { FC, useState } from 'react'
import { Modals, Buttons } from '@/components'
import { useTranslation } from 'react-i18next'
import { useSearchParams, useParams } from 'react-router-dom'
import { useStepsContext } from '@/contexts/ProviderMenuEvent'
import AcceptProposalModal from './components/AcceptProposalModal'
import RejectProposalModal from './components/RejectProposalModal'
import ResultProposalModal from './components/ResultProposalModal'
import { api } from '@/services/apiService'
import { isStatusOrGreater, OrderStatus } from '@/enums/orderStatus.enum'

interface ScoutingReviewProps {
    isOpen: boolean
    onClose: () => void
    pdfUrl?: string
    quotations?: any[]
    status?: string
}

const ScoutingReview: FC<ScoutingReviewProps> = ({
    isOpen,
    onClose,
    pdfUrl = null,
    quotations,
    status,
}) => {
    const { t } = useTranslation(['common'])
    const [searchParams, setSearchParams] = useSearchParams()
    const { setChildCompleted } = useStepsContext()
    const { id: order_code } = useParams<{ id: string }>()
    const [isAccepting, setIsAccepting] = useState(false)
    const [showAcceptModal, setShowAcceptModal] = useState(false)
    const [showRejectModal, setShowRejectModal] = useState(false)
    const [showResultModal, setShowResultModal] = useState(false)
    const [resultType, setResultType] = useState<'accepted' | 'rejected' | null>(null)
    const [rejectReason, setRejectReason] = useState('')

    const quotation = quotations && quotations.length > 0 ? quotations[0] : {}

    const isPendingReviewed = !(isStatusOrGreater(status as string, OrderStatus.LOGISTICS_PROPOSAL_ACCEPTED))

    const handleClose = () => {
        // Remover el parámetro view de la URL
        const newParams = new URLSearchParams(searchParams)
        newParams.delete('view')
        setSearchParams(newParams)
        onClose()
    }

    // Confirmación de aceptar
    const handleAccept = () => setShowAcceptModal(true)
    const confirmAccept = async () => {
        setIsAccepting(true)
        try {
            await api.put(`/api/orders/${order_code}/quotations/`, {
                quotation_id: quotation.id,
                status: "APPROVED",
                comments: ""
            })
            setChildCompleted('scouting_logistics_reviewed', true)
            setShowAcceptModal(false)
            setResultType('accepted')
            setShowResultModal(true)
        } catch (e) {
            // Manejo de error opcional
        } finally {
            setIsAccepting(false)
        }
    }

    // Confirmación de rechazar
    const handleReject = () => setShowRejectModal(true)
    const confirmReject = async () => {
        setIsAccepting(true)
        try {
            await api.put(`/api/orders/${order_code}/quotations/`, {
                quotation_id: quotation.id,
                status: "REJECT",
                comments: rejectReason || ""
            })
            setShowRejectModal(false)
            setResultType('rejected')
            setShowResultModal(true)
        } catch (e) {
            // Manejo de error opcional
        } finally {
            setIsAccepting(false)
        }
    }

    const getGoogleDrivePreviewUrl = (url?: string) => {
        if (!url) return ''
        const match = url.match(/\/file\/d\/([^/]+)\//)
        if (match) {
            return `https://drive.google.com/file/d/${match[1]}/preview`
        }
        return url
    }

    return (
        <>
            <Modals.InfoModal
                title={t('common:events.aside.scouting.title')}
                isOpen={isOpen}
                onClose={handleClose}
                style="!max-w-[90%] md:!max-w-[80vw]"
            >
                <div className="text-base mb-2 [&>p]:mb-2">
                    <p>{t('common:events.aside.scouting.description')}</p>
                    <p>{quotation.comment}</p>
                    <p>{t('common:events.aside.scouting.proposalAmount')} ${quotation.amount || '0'}</p>
                </div>
                {pdfUrl && (
                    <div className="overflow-y-auto max-h-[70vh] w-full">
                        <iframe
                            src={getGoogleDrivePreviewUrl(pdfUrl)}
                            className="w-full h-[60vh] border border-gray-300 rounded-lg"
                            title="PDF Scouting"
                        />
                    </div>
                )}

                <div className="w-full pt-4 mt-4 border-t border-gray-200 flex flex-col sm:flex-row justify-between">
                    <p>
                        <span className='text-teal-500'>{status === OrderStatus.LOGISTICS_PROPOSAL_ACCEPTED && t('common:events.aside.scouting.proposalAccepted')}</span>
                        <span className='text-red-500'>{status === OrderStatus.LOGISTICS_PROPOSAL_REJECTED && t('common:events.aside.scouting.proposalRejected')}</span>
                    </p>
                    <div className="flex justify-end gap-2">
                        <Buttons.OutlineButton
                            className="border-[1px] !border-[#000000c5] !px-5"
                            type="button"
                            onClick={handleClose}
                            disabled={isAccepting}
                        >
                            <span className='text-black'>
                                {t('common:buttons.close')}
                            </span>
                        </Buttons.OutlineButton>
                        {isPendingReviewed && (
                            <Buttons.OutlineButton
                                className="!border-red-500 !text-red-600 !px-5"
                                type="button"
                                onClick={handleReject}
                                disabled={isAccepting}
                            >
                                <span className="text-red-600">
                                    {t('common:buttons.rejectProposal', 'Rechazar propuesta')}
                                </span>
                            </Buttons.OutlineButton>
                        )}
                        {isPendingReviewed && (
                            <Buttons.DefaultButton
                                className="!bg-[#36DCDC] !px-5"
                                type="button"
                                onClick={handleAccept}
                                isLoading={isAccepting}
                            >
                                <span className="text-[#023939]">
                                    {t('common:buttons.acceptProposal')}
                                </span>
                            </Buttons.DefaultButton>
                        )}
                    </div>
                </div>
            </Modals.InfoModal>

            <AcceptProposalModal
                isOpen={showAcceptModal}
                amount={quotation.amount || '0'}
                isLoading={isAccepting}
                onClose={() => setShowAcceptModal(false)}
                onConfirm={confirmAccept}
            />

            <RejectProposalModal
                isOpen={showRejectModal}
                isLoading={isAccepting}
                rejectReason={rejectReason}
                onChangeReason={setRejectReason}
                onClose={() => setShowRejectModal(false)}
                onConfirm={confirmReject}
            />

            <ResultProposalModal
                isOpen={showResultModal}
                type={resultType || 'accepted'}
                pdfUrl={pdfUrl ?? undefined}
                onClose={() => {
                    setShowResultModal(false)
                    handleClose()
                }}
            />
        </>
    )
}

export default ScoutingReview
