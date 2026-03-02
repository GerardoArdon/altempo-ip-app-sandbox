import { Inputs } from '@/components'
import FormHeader from './FormHeader'
import ScrolledStackFormInput from '@/pages/CompleteProfile/components/ScrolledStackFormInput'
import { customScrollbar } from '../styles'
import { Single, Album, Eps } from '../types'
import { COUNTRIES } from '@/utils/countries'

export const SectionDivider = () => (
  <div className="w-full flex justify-center my-2">
    <div className="w-full h-[2px] bg-[#F4EEFF] rounded-full" />
  </div>
)

const FormCompleteProfile = ({ formData, setFormData }: any) => {
  // Handlers to update formData
  const handleAlbumsChange = (albums: Album[]) => {
    setFormData({ ...formData, albums })
  }
  const handleSinglesChange = (singles: Single[]) => {
    setFormData({ ...formData, singles })
  }
  const handleEpsChange = (eps: Eps[]) => {
    setFormData({ ...formData, eps })
  }
  const handleAvailabilityChange = (availability: { id: number; label: string }) => {
    setFormData({
      ...formData,
      interests: {
        ...formData.interests,
        availability
      }
    })
  }
  const handleManagerNameChange = (manager_name: string) => {
    setFormData({
      ...formData,
      interests: {
        ...formData.interests,
        manager_name
      }
    })
  }
  const handleManagerNumberChange = (manager_number: string) => {
    setFormData({
      ...formData,
      interests: {
        ...formData.interests,
        manager_number 
      }
    })
  }

  return (
    <form>
      <FormHeader
        title="Discografía"
        description="Compartenos todo el material que has elaborado, puedes agregar todos los que desees."
      />
      <div className={`mt-4 max-h-[45vh] overflow-y-auto p-4 rounded-2xl bg-white shadow-xl border-2 border-purple-400 ${customScrollbar}`}>
        <ScrolledStackFormInput
          title="Álbumes"
          button_element="álbum"
          elementList={formData.albums || []}
          setElementList={handleAlbumsChange}
          basic_structure={{ name: '', link: '', album_cover: '' }}
          show_fields={['name', 'album_cover']}
        />
        <SectionDivider />
        <ScrolledStackFormInput
          title="Singles"
          button_element="single"
          elementList={formData.singles || []}
          setElementList={handleSinglesChange}
          basic_structure={{ name: '', link: '' }}
          show_fields={['name']}
        />
        <SectionDivider />
        <ScrolledStackFormInput
          title="Eps"
          button_element="Ep"
          elementList={formData.eps || []}
          setElementList={handleEpsChange}
          basic_structure={{ name: '', link: '' }}
          show_fields={['name']}
        />
      </div>
      <FormHeader
        title="Interéses"
        description="Queremos saber cuál es tu interés de contratación para poderlo considerar."
      />
      <div className="form-row mb-4">
        <Inputs.Select
          label="Disponibilidad para..."
          id="country"
          name="country"
          selectedValue={{ value: formData.interests.availability.id, label: formData.interests.availability.label }}
          options={COUNTRIES.map((country) => ({ label: country.name, value: country.id }))}
          onSelectChange={(e: { value: string | number }) => handleAvailabilityChange({ id: Number(e.value), label: COUNTRIES.find(c => c.id === Number(e.value))?.name || '' })}
        />
        <Inputs.Text
          label="Nombre del manager"
          name="name"
          value={formData.interests.manager_name}
          onChange={(e: React.ChangeEvent<HTMLInputElement>) => handleManagerNameChange(e.target.value)}
        />
      </div>
      <div className="form-row">
        <Inputs.Text
          label="Teléfono del manager"
          name="name"
          value={formData.interests.manager_phone}
          onChange={(e: React.ChangeEvent<HTMLInputElement>) => handleManagerNumberChange(e.target.value)}
        />
        <div></div>
      </div>
    </form>
  )
}

export default FormCompleteProfile
