import React from 'react'
import PaymentAccountCard from './PaymentAccountCard'

interface SocialAndPaymentSectionProps {
    mockPayments?: {
        paypal?: string
    }
}

const PaymentDataSection: React.FC<SocialAndPaymentSectionProps> = () => {
    return (
        <div className="grid md:grid-cols-7 md:gap-6 gap-2">
            <div className="col-span-3 p-4">
                <p className="text-sm mb-2 font-medium">Datos de pago</p>
                <p className="text-sm text-gray-500 mb-2">Actualiza la información de donde deseas recibir tus pagos y las cuentas a las cual abonaremos tu ganancia.</p>
            </div>
            <div className="grid grid-cols-1 gap-4 col-span-4 p-4">

                <PaymentAccountCard 
                    mainAccount={true}
                    accountType='paypal'
                    accountDetails='paypal.me/jim.h88'
                />
                <PaymentAccountCard 
                    mainAccount={false}
                    accountType='bank'
                    accountDetails='Banco Agricola • ****9812'
                />
                <PaymentAccountCard 
                    mainAccount={false}
                    accountType='bank'
                    accountDetails='Banco Pro Credit • ****0933'
                />

            </div>
        </div>
    )
}

export default PaymentDataSection
