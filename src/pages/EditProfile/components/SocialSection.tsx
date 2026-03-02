import React from 'react'
import SocialMediaAccountCard from './SocialMediaAccountCard'

interface SocialAndPaymentSectionProps {
    mockSocial: {
        email: string
        google: string
        apple: string
    }
    mockPayments?: {
        paypal?: string
    }
}

const SocialSection: React.FC<SocialAndPaymentSectionProps> = ({
    mockSocial = { email: 'test@gmail.com', google: 'test@gmail.com', apple: 'test@gmail.com' },
}) => {
    return (
        <div className="grid md:grid-cols-7 md:gap-6 gap-2">
            <div className="col-span-3 p-4">
                <p className="text-sm mb-2 font-medium">Cuentas asociadas</p>
                <p className="text-sm text-gray-500 mb-2">Puedes actualizar tus redes sociales con las cuales ingresar a tu cuenta</p>
            </div>
            <div className="grid grid-cols-1 gap-4 col-span-4 p-4">
                <SocialMediaAccountCard platform='facebook' email={mockSocial['email']}/>
                <SocialMediaAccountCard platform='google' email={mockSocial['email']}/>
                <SocialMediaAccountCard platform='apple' email={mockSocial['email']}/>
            </div>
        </div>
    )
}

export default SocialSection
