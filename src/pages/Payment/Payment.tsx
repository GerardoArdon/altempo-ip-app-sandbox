import { useState, FC } from 'react'
import { useSearchParams } from 'react-router-dom'
import styles from './styles'
import cn from 'classnames'
import Stepper from "@/components/Steps";
import { useTranslation } from 'react-i18next'
import { useStepsContext } from '@/contexts/ProviderMenuEvent'
import useOrder from '@/pages/Order/hooks/useOrder'
import Resume from '@/components/Resume/Resume'
import Checkout from './components/Checkout'
import PaymentForm from './components/PaymentForm'

const Payment: FC = ({ }) => {
    const { t } = useTranslation(['payment'])
    const { setChildCompleted } = useStepsContext()
    const [paymentCompleted, setPaymentCompleted] = useState(false)
    const [searchParams] = useSearchParams()
    const order_code = searchParams.get('id')
    const [paymentId, setPaymentId] = useState<number | null>(null) // Estado para el payment_id

    // Obtener la orden como en Order.tsx
    const { dataOrder, loading } = useOrder()

    const handlePaymentComplete = () => {
        setPaymentCompleted(true)
        setChildCompleted('execution_payments_completed', true) // Marcar "Pagos realizados" como completado
    }

    return (
        <div className={cn(styles)}>
            <div className="container-profile px-2 md:px-0 !pt-0 md:pt-[2rem]">
                <Stepper className="mb-5 sticky top-0 pt-4 -mx-2 px-2 pb-2 z-20 bg-white md:py-4" currentStep="execution" />

                <div className="relative w-full bg-cover text-white p-5 bg-no-repeat bg-center rounded-2xl">

                    {/* Estado de carga mientras se obtiene la orden */}
                    {loading || !dataOrder ? (
                        <div className="flex justify-center items-center py-20">
                            <span className="text-gray-500">{t('common:loading', 'Cargando...')}</span>
                        </div>
                    ) : (
                        <>
                            {/* Resume arriba del formulario */}
                            <div className='mx-auto max-w-[600px] text-black'>
                                <Resume
                                    dataOrder={dataOrder}
                                    fullView={true}
                                />
                            </div>

                            {/* Componente Checkout */}
                            <div className='mt-4 mx-auto max-w-[600px]'>
                                <Checkout order_code={order_code} setPaymentId={setPaymentId} /> {/* Pasar setPaymentId */}
                            </div>

                            <div className='mt-4 mx-auto max-w-[600px]'>
                                <div className="mx-auto w-full flex flex-col justify-center items-center">
                                    <h2 className="sr-only">{t('payment:title')}</h2>

                                    {paymentCompleted ? (
                                        <div className="w-full py-20 text-center border rounded-lg">
                                            <div className="flex flex-col items-center gap-6">
                                                {/* Ícono de éxito */}
                                                <svg width="403" height="314" viewBox="0 0 403 314" fill="none" xmlns="http://www.w3.org/2000/svg">
                                                    <path opacity="0.4" d="M201.5 55C231.871 55 256.5 79.844 256.5 110.5C256.5 141.156 231.871 166 201.5 166C171.129 166 146.5 141.156 146.5 110.5C146.5 79.844 171.129 55 201.5 55Z" stroke="#DECEFF" />
                                                    <path opacity="0.3" d="M201.5 24C249.546 24 288.5 63.1724 288.5 111.5C288.5 159.828 249.546 199 201.5 199C153.454 199 114.5 159.828 114.5 111.5C114.5 63.1724 153.454 24 201.5 24Z" stroke="#DECEFF" />
                                                    <path opacity="0.4" d="M201.5 -26C277.161 -26 338.5 35.5591 338.5 111.5C338.5 187.441 277.161 249 201.5 249C125.839 249 64.5 187.441 64.5 111.5C64.5 35.5591 125.839 -26 201.5 -26Z" stroke="#DECEFF" />
                                                    <circle opacity="0.2" cx="201.5" cy="112" r="201" stroke="#DECEFF" />
                                                    <path opacity="0.4" d="M202 143.75C184.189 143.75 169.75 129.311 169.75 111.5C169.75 93.6888 184.189 79.25 202 79.25C219.811 79.25 234.25 93.6888 234.25 111.5C234.25 129.311 219.811 143.75 202 143.75Z" fill="#7505E0" />
                                                    <path fill-rule="evenodd" clip-rule="evenodd" d="M216.212 104.527C217.331 103.306 217.248 101.408 216.027 100.289C214.806 99.169 212.908 99.2515 211.788 100.473L197.406 116.163L192.121 110.879C190.95 109.707 189.05 109.707 187.879 110.879C186.707 112.05 186.707 113.95 187.879 115.121L195.379 122.621C195.957 123.2 196.747 123.517 197.565 123.499C198.383 123.481 199.158 123.13 199.712 122.527L216.212 104.527Z" fill="#7505E0" />
                                                </svg>

                                                <div className='-mt-12'>
                                                    <h2 className="text-2xl font-bold text-gray-900">
                                                        {t('payment:success.title')}
                                                    </h2>
                                                    <p className="text-gray-600">
                                                        {t('payment:success.message')}
                                                    </p>
                                                </div>
                                            </div>
                                        </div>
                                    ) : (
                                        <PaymentForm
                                            paymentId={paymentId} // Pasar el paymentId
                                            onPaymentComplete={handlePaymentComplete} // Pasar el callback
                                        />
                                    )}
                                </div>
                            </div>
                        </>
                    )}
                </div>
            </div>
        </div>
    )
}

export default Payment
