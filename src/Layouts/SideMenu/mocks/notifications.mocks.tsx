import { CardNotification } from "../Notificacions/CardNotification"

export const All_TAB_CONTENT = [
  {
    title: 'InnerWave ha iniciado a ensayar',
    description: 'Su proximo ensayo es el 10/3/2025',
    isNew: true
  },
  {
    title: 'New Listings',
    description: '15 May 2020 6:00 pm',
    isNew: true,
    name: 'Josue Mendez'
  },
  {
    title: 'New Listings 2',
    description: '15 May 2020 6:00 pm',
    isNew: true,
    name: 'Victor Mendez'
  }
]

export const CONTRACTS_TAB_CONTENT = [
  {
    title: 'New Listings',
    description: '15 May 2020 6:00 pm',
    isNew: true,
    name: 'Josue Mendez'
  },
  {
    title: 'New Listings 2',
    description: '15 May 2020 6:00 pm',
    isNew: true,
    name: 'Victor Mendez'
  }
]

export const EVENTS_TAB_CONTENT = [
  {
    title: 'InnerWave ha iniciado a ensayar',
    description: 'Su proximo ensayo es el 10/3/2025',
    isNew: true
  }
]

export const TABS_DATA = [
  {
    label: 'Ver todo',
    content: (
      <div>
        {All_TAB_CONTENT.map((item) => (
          <CardNotification
            title={item.title}
            description={item.description}
            isNew={item.isNew}
            name={item.name}
          />
        ))}
      </div>
    )
  },
  {
    label: 'Contratos',
    content: (
      <div>
        {CONTRACTS_TAB_CONTENT.map((item) => (
          <CardNotification
            title={item.title}
            description={item.description}
            isNew={item.isNew}
            name={item.name}
          />
        ))}
      </div>
    )
  },
  {
    label: 'Evento',
    content: (
      <div>
        {EVENTS_TAB_CONTENT.map((item) => (
          <CardNotification
            title={item.title}
            description={item.description}
            isNew={item.isNew}
          />
        ))}
      </div>
    )
  }
]
