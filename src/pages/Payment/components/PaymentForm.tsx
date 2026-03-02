import React, { FC, useState } from 'react'
import { useTranslation, Trans } from 'react-i18next'
import { Buttons, Inputs } from '@/components'
import { api } from '@/services/apiService'
import { useNavigate, useSearchParams } from 'react-router-dom' // <-- agrega esto

interface PaymentFormProps {
    paymentId: number | null // Recibe el paymentId como prop
    onPaymentComplete: () => void // Callback para notificar que el pago se completó
}

const PaymentForm: FC<PaymentFormProps> = ({ paymentId, onPaymentComplete }) => {
    const { t } = useTranslation(['payment'])
    const [loading, setLoading] = useState(false)
    const navigate = useNavigate() // <-- agrega esto
    const [searchParams] = useSearchParams() // <-- agrega esto

    const handleCompletePayment = async (e: React.FormEvent) => {
        e.preventDefault()
        if (!paymentId) {
            console.error('No payment_id found')
            return
        }

        setLoading(true)

        try {
            // Consumir el endpoint para completar el pago
            await api.post(`/payments/${paymentId}/pay/`)
            onPaymentComplete() // Notificar que el pago se completó
            // Redirige a /order manteniendo los parámetros
            navigate(`/order?${searchParams.toString()}`)
        } catch (error) {
            console.error('Error completing payment:', error)
        } finally {
            setLoading(false)
        }
    }

    return (
        <div className="p-4 border border-gray-200 rounded-lg"> {/* Contenedor con borde y padding */}
            <form className="w-full" onSubmit={handleCompletePayment}>
                <div>
                    <div className="py-10">
                        <h2 className="text-lg font-medium text-gray-900">{t('payment:title')}</h2>

                        <div className="mt-6 grid grid-cols-4 gap-x-4 gap-y-6">
                            <div className="col-span-4">
                                <Inputs.Text
                                    id="card-number"
                                    name="card-number"
                                    type="text"
                                    label={t('payment:form.cardNumber')}
                                    autoComplete="cc-number"
                                />
                            </div>

                            <div className="col-span-4">
                                <Inputs.Text
                                    id="name-on-card"
                                    name="name-on-card"
                                    type="text"
                                    label={t('payment:form.nameOnCard')}
                                    autoComplete="cc-name"
                                />
                            </div>

                            <div className="col-span-3">
                                <Inputs.Text
                                    id="expiration-date"
                                    name="expiration-date"
                                    type="text"
                                    label={t('payment:form.expirationDate')}
                                    autoComplete="cc-exp"
                                />
                            </div>

                            <div>
                                <Inputs.Text
                                    id="cvc"
                                    name="cvc"
                                    type="text"
                                    label={t('payment:form.cvc')}
                                    autoComplete="csc"
                                />
                            </div>
                        </div>

                        <div className="mt-8">
                            <Buttons.DefaultButton
                                type="submit"
                                className="w-full themed"
                                isLoading={loading}
                            >
                                <Trans i18nKey="payment:form.completePayment" />
                            </Buttons.DefaultButton>
                        </div>
                    </div>
                </div>
            </form>
        </div>
    )
}

export default PaymentForm