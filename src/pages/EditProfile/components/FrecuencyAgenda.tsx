import { Inputs, Spinner } from '@/components'
import { InfoModal } from '@/components/Modals'
import { DefaultButton } from '@/components/Buttons'
import { IKeyDates, IKeyDatesProfile, TYPES_FRECUENCY_CHOICES, UserProfile } from '@/types'
import { useEffect, useState } from 'react'
import { api } from '@/services/apiService'
import AddButton from '@/components/Buttons/AddButton'
import Album from './Album'

interface BudgetConditionsProps {
  user?: UserProfile | null
  onChange: (field: string, value: any) => void
  onSubmit: () => void
}

interface AddKeyDatesProps {
  isOpen: boolean
  onClose: () => void
  updateData: () => void
}

const AddKeyDates: React.FC<AddKeyDatesProps> = ({
  isOpen,
  onClose,
  updateData
}) => {
  
  const [loading, setLoading] = useState(false)
  const [options, setOptions] = useState<IKeyDates[]>([])
  const [selected, setSelected] = useState<IKeyDates | undefined>()
  const [other, setOther] = useState('')

  const handleData = async () => {
    setLoading(true)
    try {
      const response = await api.get<{results: IKeyDates[]}>(`/keydates/`)
      setOptions(response.data.results)
    } catch (error) {
      console.error(error)
    }
    setLoading(false)
  }

  useEffect(() => {
    handleData()
  }, [])

  const handleSave = async () => {
    setLoading(true)
    try {
      if (!selected) {
        alert('No ha seleccionado ningún dato')
        setLoading(false)
        return
      }
      if (selected.other && !other) {
        alert('Ingrese el texto de otro')
        setLoading(false)
        return
      }
      await api.post(`/list-keydates-profile/`, {
        key_dates: selected?.id,
        is_other: selected?.other,
        other_name: other
      })
      updateData()
    } catch (error) {
      console.error(error)
    }
    setLoading(false)
  }

  const handleClose = () => {
    onClose()
  }

  return (
    <InfoModal isOpen={isOpen} onClose={handleClose} title={'Nueva fecha clave'}>
      <div className="flex flex-col gap-4">
        <Inputs.Select
          label="Demografía principal"
          name="contracting_modalty"
          selectedValue={
            selected ? ({
              label: selected.name,
              value: selected.id
            }) : undefined
          }
          onSelectChange={(e) => {
            const newSelected = options.find(item => item.id === e.value)
            if (newSelected) {
              setSelected(newSelected)
            }
          }}
          options={options.map(item => ({
            label: item.name,
            value: item.id
          }))}
        />
        {
          selected?.other && (
            <Inputs.Text
              name='other_name'
              label='Ingrese el texto'
              onChange={(e) => {
                setOther(e.currentTarget.value)
              }}
            />
          )
        }
        {loading && (
          <div className="flex items-center justify-center gap-2 py-4">
            <Spinner size="sm" />
            <span>{'Guardando'} fecha clave...</span>
          </div>
        )}
        
        <div className="flex justify-end gap-2 mt-4">
          <DefaultButton onClick={handleClose} disabled={loading}>
            Cancelar
          </DefaultButton>
          <DefaultButton 
            onClick={handleSave} 
            disabled={loading}
          >
            {loading ? ('Guardando...') : 'Guardar'}
          </DefaultButton>
        </div>
      </div>
    </InfoModal>
  )
}

const FrecuencyAgenda = (props: BudgetConditionsProps) => {
  const {
    user, onChange, onSubmit
  } = props
  const [isLoading, setIsLoading] = useState(false)
  const [open, setOpen] = useState(false)
  const [data, setData] = useState<IKeyDatesProfile[]>([])
  let labelFrecuency = ''
  const findFrecuency = TYPES_FRECUENCY_CHOICES.find(item => item.value === user?.contracting_modalty)
  if (findFrecuency) {
    labelFrecuency = findFrecuency.label
  }
  const [frecuency, setFrecuency] = useState<{ label: string, value: string }>({
    value: user?.frecuency || '', label: labelFrecuency
  })
  const handleData = async () => {
    setIsLoading(true)
    try {
      const response = await api.get<{results: IKeyDatesProfile[]}>(`/list-keydates-profile/`)
      setData(response.data.results)
    } catch (error) {
      console.error(error)
    }
    setIsLoading(false)
  }
  useEffect(() => {
    handleData()
  }, [])
  
  return (
    <div>
      <div className="grid md:grid-cols-7 gap-6">
        <div className="col-span-3 p-4">
          <p className="text-sm mb-2 font-medium">Frecuencia y Agenda</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-1 gap-4 col-span-4 p-4">
          <Inputs.Select
            label="Frecuencia estimada de eventos"
            name="frecuency"
            selectedValue={frecuency}
            onSelectChange={(e) => {
              setFrecuency({
                label: e.label,
                value: e.value.toString()
              })
              onChange('frecuency', e.value)
              setTimeout(onSubmit, 1500)
            }}
            options={TYPES_FRECUENCY_CHOICES.map(item => ({ value: item.value, label: item.label }))}
          />
        </div>
        <div className="col-span-3 p-4" />
        <div className="grid grid-cols-1 md:grid-cols-1 gap-4 col-span-4 p-4">
          <h4 className="text-lg mb-2">
            Fechas clave o temporadas relevantes
          </h4>
          <div className="border-1 border-gray-200 rounded-xl mb-2" />  
          <div>
            {
              data.map(item => (
                <Album
                  key={item.id}
                  albumId={item.id}
                  albumTitle={item.is_other ? item.other_name : item.key_dates.name}
                  albumUrl=""
                  isDeleting={isLoading}
                  onDeleteAlbum={async () => {
                    setIsLoading(true)
                    try {
                      const params = new URLSearchParams()
                      params.append('id', item.id.toString())
                      await api.delete(`/api/list-keydates-profile/?${params.toString()}`)
                      await handleData()
                    } catch (error) {
                      console.error(error)
                    }
                    setIsLoading(false)
                  }}
                  isBottom
                />
              ))
            }
          </div>
          <AddButton children={'Añadir fechas claves'} onClick={() => setOpen(true)} showInfo={false} />
        </div>
        <AddKeyDates
          isOpen={open}
          onClose={() => {
            setOpen(!open)
          }}
          updateData={() => {
            handleData()
          }} 
        />

      </div>
    </div>
  )
}

export default FrecuencyAgenda