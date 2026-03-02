import CopyIcon from '@assets/icons/copy-icon.svg?react'
import Box from './Box'

interface ReferralCodeProps {
  referCode: string | undefined
}

const ReferralCode: React.FC<ReferralCodeProps> = ({ referCode }) => {
  const handleCopy = () => {
    if (referCode) {
      navigator.clipboard.writeText(referCode)
    }
  }

  return (
    <Box>
      <div className="flex flex-1 flex-col h-full justify-between">
        <div>
          <p className="font-medium">Refiere a un amigo</p>
          <p className="text-sm text-[#888FA8]">Tu código de referido es</p>
          <p className="font-bold text-h_3 mt-4 mb-10 text-[#0DA1A1] inline-flex gap-2 items-center">
            {referCode}
            <CopyIcon
              style={{ width: '1.5rem', height: '1.5rem', cursor: 'pointer' }}
              onClick={handleCopy}
            />
          </p>
        </div>
        <p className="text-[#888FA8]">
          Comparte este código con tus amigos para que se puedan unir a nuestra
          plataforma y lograr excelentes beneficios.
        </p>
      </div>
    </Box>
  )
}

export default ReferralCode
