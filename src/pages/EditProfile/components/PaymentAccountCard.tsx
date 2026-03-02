import React from 'react'

interface PaymentAccountCardProps {
    mainAccount: boolean;
    accountType: 'paypal' | 'bank';
    accountDetails: string;
}

const PaymentAccountCard: React.FunctionComponent<PaymentAccountCardProps> = ({ mainAccount, accountType, accountDetails }) => {

    let accountTypeDisplay;

    switch (accountType) {
        case 'paypal':
            accountTypeDisplay = "PayPal"
            break;
        case 'bank':
            accountTypeDisplay = "de Banco"
            break;
    }

    return (
        <div className="p-4 flex flex-row justify-between border-gray-300 rounded-xl border items-center">
            <div className="flex flex-row items-center gap-3">
                <div className="flex flex-col">
                    <div className="">Cuenta {accountTypeDisplay}</div>
                    <div className="text-xs text-slate-400">{accountDetails}</div>
                </div>
                {mainAccount && (
                    <div className="bg-violet-200 border border-violet-300 text-violet-500 rounded-full px-2 text-xs text-center w-fit py-[2px]">
                        <p>Principal</p>
                    </div>
                )}
            </div>

            <div className="flex flex-row gap-4">
                <button className="text-violet-500 text-sm">Editar</button>
                <button className="text-red-500 text-sm">Desconectar</button>
            </div>
        </div>
    )
}

export default PaymentAccountCard;