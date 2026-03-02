import { Inputs, Spinner } from '@/components'
import { InfoModal } from '@/components/Modals'
import { DefaultButton } from '@/components/Buttons'
import { IDemografy, IListDemografyProfile, TYPES_CONTRACTING_MODALY, UserProfile } from '@/types'
import { useEffect, useState } from 'react'
import { api } from '@/services/apiService'
import AddButton from '@/components/Buttons/AddButton'
import Album from './Album'

interface BudgetConditionsProps {
  user?: UserProfile | null
  onChange: (field: string, value: any) => void
  onSubmit: () => void
}

interface AddDemografyProps {
  isOpen: boolean
  onClose: () => void
  updateData: () => void
}

const AddDemografy: React.FC<AddDemografyProps> = ({
  isOpen,
  onClose,
  updateData
}) => {
  
  const [loading, setLoading] = useState(false)
  const [options, setOptions] = useState<IDemografy[]>([])
  const [selected, setSelected] = useState<IDemografy | undefined>()
  const [other, setOther] = useState('')

  const handleData = async () => {
    setLoading(true)
    try {
      const response = await api.get<{results: IDemografy[]}>(`/demografy/`)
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
      await api.post(`/list-demografy-profile/`, {
        demografy: selected?.id,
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
    <InfoModal isOpen={isOpen} onClose={handleClose} title={'Nueva demografía'}>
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
            <span>{'Guardando'} demografía...</span>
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

const BudgetConditions = (props: BudgetConditionsProps) => {
  const {
    user, onSubmit, onChange
  } = props
  const [isLoading, setIsLoading] = useState(false)
  const [open, setOpen] = useState(false)
  const [data, setData] = useState<IListDemografyProfile[]>([])
  let labelModalty = ''
  const findModalty = TYPES_CONTRACTING_MODALY.find(item => item.value === user?.contracting_modalty)
  if (findModalty) {
    labelModalty = findModalty.label
  }
  const [modalty, setModalty] = useState<{ label: string, value: string }>({
    value: user?.contracting_modalty || '', label: labelModalty
  })
  const handleData = async () => {
    setIsLoading(true)
    try {
      const response = await api.get<{results: IListDemografyProfile[]}>(`/list-demografy-profile/`)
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
          <p className="text-sm mb-2 font-medium">Presupuesto y condiciones</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-1 gap-4 col-span-4 p-4">
          <Inputs.Select
            label="Modalidad de contratación"
            name="contracting_modalty"
            selectedValue={modalty}
            onSelectChange={(e) => {
              setModalty({
                label: e.label,
                value: e.value.toString()
              })
              onChange('contracting_modalty', e.value)
              setTimeout(onSubmit, 1500)
            }}
            options={TYPES_CONTRACTING_MODALY.map(item => ({ value: item.value, label: item.label }))}
          />
        </div>
        <div className="col-span-3 p-4" />
        <div className="grid grid-cols-1 md:grid-cols-1 gap-4 col-span-4 p-4">
          <h4 className="text-lg mb-2">Demografía principal</h4>
          <div className="border-1 border-gray-200 rounded-xl mb-2" />  
          <div>
            {
              data.map(item => (
                <Album
                  key={item.id}
                  albumId={item.id}
                  albumTitle={item.is_other ? item.other_name : item.demografy.name}
                  albumUrl=""
                  isDeleting={isLoading}
                  onDeleteAlbum={async () => {
                    setIsLoading(true)
                    try {
                      const params = new URLSearchParams()
                      params.append('id', item.id.toString())
                      await api.delete(`/api/list-demografy-profile/?${params.toString()}`)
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
          <AddButton children={'Añadir demografía'} onClick={() => setOpen(true)} showInfo={false} />
        </div>
        <AddDemografy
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

export default BudgetConditions