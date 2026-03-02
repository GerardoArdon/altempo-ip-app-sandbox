import { Buttons, OptimizedImage } from '@/components'
import Client from '@assets/images/client1.webp'

import Box from './Box'

interface ClientListProps {
  clients: { name: string; image: string }[]
}

const ClientList: React.FC<ClientListProps> = ({ clients }) => {
  return (
    <Box>
      <div className="flex justify-between items-center gap-4 mb-2">
        <p className="font-medium">Clientes</p>
        <Buttons.DefaultButton type="button" onClick={() => null}>
          <span className="text-xs text-secondary-500 font-medium">
            Ver todos
          </span>
        </Buttons.DefaultButton>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-3 w-full gap-4">
        {clients.map((client, index) => (
          <div key={index}>
            <OptimizedImage
              className="card-image block mx-auto"
              src={client.image || Client}
              alt="sign-up"
              loading="lazy"
              blur
            />
            <p className="text-center text-xs">{client.name}</p>
          </div>
        ))}
      </div>
    </Box>
  )
}

export default ClientList
