import React from 'react'

interface SocialMediaAccountCardProps {
    platform: 'google' | 'apple' | 'facebook'
    email: string
}

const SocialMediaAccountCard: React.FunctionComponent<SocialMediaAccountCardProps> = ({ platform, email}) => {

    let icon;

    switch (platform) {
        case 'facebook':
            icon = (<svg xmlns="http://www.w3.org/2000/svg" width="36" height="36"
                fill="currentColor" viewBox="0 0 24 24" >
                <path d="M13.397 20.997v-8.196h2.765l.411-3.209h-3.176V7.548c0-.926.258-1.56 1.587-1.56h1.684V3.127A22 22 0 0 0 14.201 3c-2.444 0-4.122 1.492-4.122 4.231v2.355H7.332v3.209h2.753v8.202z"></path>
            </svg>)
            break;
        case 'google':
            icon = (<svg xmlns="http://www.w3.org/2000/svg" width="36" height="36"
                fill="currentColor" viewBox="0 0 24 24" >
                <path d="M20.283 10.356h-8.327v3.451h4.792c-.446 2.193-2.313 3.453-4.792 3.453a5.27 5.27 0 0 1-5.279-5.28 5.27 5.27 0 0 1 5.279-5.279c1.259 0 2.397.447 3.29 1.178l2.6-2.599c-1.584-1.381-3.615-2.233-5.89-2.233a8.91 8.91 0 0 0-8.934 8.934 8.907 8.907 0 0 0 8.934 8.934c4.467 0 8.529-3.249 8.529-8.934 0-.528-.081-1.097-.202-1.625"></path>
            </svg>)
            break;
        case 'apple':
            icon = (
                <svg xmlns="http://www.w3.org/2000/svg" width="36" height="36"
                    fill="currentColor" viewBox="0 0 24 24" >
                    <path d="M19.665 16.811a10.3 10.3 0 0 1-1.021 1.837q-.807 1.15-1.316 1.592-.787.723-1.692.744-.649.001-1.562-.373-.914-.372-1.683-.371-.805-.001-1.73.371-.924.375-1.495.393-.866.038-1.729-.764-.55-.48-1.377-1.648-.885-1.245-1.455-2.891-.61-1.78-.611-3.447 0-1.91.826-3.292a4.86 4.86 0 0 1 1.73-1.751 4.65 4.65 0 0 1 2.34-.662q.69.001 1.81.422c1.12.421 1.227.422 1.436.422q.237 0 1.593-.498 1.279-.46 2.163-.384 2.4.192 3.6 1.895-2.145 1.301-2.123 3.637.02 1.82 1.317 3.023a4.3 4.3 0 0 0 1.315.863q-.159.46-.336.882M15.998 2.38q-.001 1.426-1.039 2.659c-.836.976-1.846 1.541-2.941 1.452a3 3 0 0 1-.021-.36c0-.913.396-1.889 1.103-2.688q.528-.606 1.343-1.009.813-.397 1.536-.435.02.192.019.381"></path>
                </svg>
            );
            break;
    }

    return (
        <div className="p-4 flex flex-row justify-between border-gray-300 rounded-xl border items-center">
            <div className="flex flex-row items-center gap-2">
                <div className="icon">
                    {/* <!--Boxicons v3.0 https://boxicons.com | License  https://docs.boxicons.com/free--> */}
                    {icon}
                </div>
                <div className="flex flex-col gap-1">
                    <div className="text-xs text-violet-700">Correo Electrónico</div>
                    <div className="text-sm">{email}</div>
                </div>
            </div>

            <div>
                <button className="text-red-500 text-sm">Desconectar</button>
            </div>
        </div>
    )
}

export default SocialMediaAccountCard