import React from 'react'
import { Inputs } from '@/components'
import { DefaultButton } from '@/components/Buttons'
import { COUNTRIES } from '@/utils/countries'
import { SelectOption } from '@/types'
import { DepartmentType, CatalogOption } from '../store/useTalentHunterCatalogsStore'
import ChipMultiSelect from './ChipMultiSelect'

interface TalentHunterPersonalInfoValues {
  name: string
  country: number
  birth_date: string
  phone_number: string
  language: number
  city?: string
  address?: string
  gender: number | null
  department_type_id?: number | null
  position?: string
  company?: string
  languages?: number[]
}

interface TalentHunterPersonalInfoSectionProps {
  values: TalentHunterPersonalInfoValues
  onChange: (field: string, value: any) => void
  onSubmit: () => void
  isLoading: boolean
  genders?: SelectOption[]
  departmentTypes?: DepartmentType[]
  positionOptions?: CatalogOption[]
  availableLanguages?: SelectOption[]
}

const TalentHunterPersonalInfoSection: React.FC<TalentHunterPersonalInfoSectionProps> = ({
  values,
  onChange,
  onSubmit,
  isLoading,
  genders = [],
  departmentTypes = [],
  positionOptions = [],
  availableLanguages = []
}) => {

  const departmentOptions: SelectOption[] = departmentTypes.map(d => ({
    value: d.id,
    label: d.name
  }))

  const positionSelectOptions: SelectOption[] = positionOptions.map(p => ({
    value: p.value || '',
    label: p.label
  }))

  return (
    <div className="grid md:grid-cols-7 gap-6">
      <div className="col-span-3 p-4">
        <p className="text-sm mb-2 font-medium">Información personal</p>
        <p className="text-sm text-gray-500 mb-2">
          Actualiza tus datos generales para poder estar actualizado para todos los que deseen contactarte.
        </p>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 col-span-4 p-4">
        <Inputs.Text
          label="Nombre Completo"
          name="name"
          value={values.name || ''}
          onChange={(e) => onChange('name', (e as React.ChangeEvent<HTMLInputElement>).currentTarget.value)}
        />
        <Inputs.Select
          label="Género"
          name="gender"
          selectedValue={
            genders.find(g => g.value === values.gender) || undefined
          }
          onSelectChange={(e) => onChange('gender', e?.value ?? null)}
          options={genders}
        />
        <Inputs.Select
          label="País donde trabajas"
          name="country"
          selectedValue={{
            value: values.country || 0,
            label: COUNTRIES.find(c => c.id === values.country)?.name || ''
          }}
          onSelectChange={(e) => onChange('country', e?.value)}
          options={COUNTRIES.map(c => ({ value: c.id, label: c.name }))}
        />
        <Inputs.Date
          label="Fecha de nacimiento"
          value={values.birth_date ? new Date(values.birth_date) : undefined}
          onChange={(value) => onChange('birth_date', value ? value.toISOString().substring(0, 10) : '')}
          lockFutureDates
        />
        <Inputs.Text
          label="Teléfono (opcional)"
          name="phone_number"
          value={values.phone_number || ''}
          onChange={(e) => onChange('phone_number', (e as React.ChangeEvent<HTMLInputElement>).currentTarget.value)}
        />
        <Inputs.Select
          label="Departamento en el que trabajas"
          name="department_type_id"
          selectedValue={
            departmentOptions.find(d => d.value === values.department_type_id) || undefined
          }
          onSelectChange={(e) => onChange('department_type_id', e?.value ?? null)}
          options={departmentOptions}
        />
        <Inputs.Select
          label="Cargo en la empresa"
          name="position"
          selectedValue={
            positionSelectOptions.find(p => p.value === values.position) || undefined
          }
          onSelectChange={(e) => onChange('position', e?.value ?? '')}
          options={positionSelectOptions}
        />
        <Inputs.Text
          label="Empresa con la que trabajas"
          name="company"
          value={values.company || ''}
          onChange={(e) => onChange('company', (e as React.ChangeEvent<HTMLInputElement>).currentTarget.value)}
          placeholder="Grupo Roble"
        />
        <ChipMultiSelect
          label="Idiomas que hablas"
          selectedValues={values.languages || []}
          options={availableLanguages}
          onChange={(ids) => onChange('languages', ids)}
        />
      </div>

      <div className="col-start-6 col-span-2 flex justify-end align-center mr-4">
        <DefaultButton
          style={{ border: '1px solid gray' }}
          className="self-end"
          isLoading={isLoading}
          onClick={onSubmit}
        >
          {isLoading ? 'Actualizando...' : 'Actualizar'}
        </DefaultButton>
      </div>
    </div>
  )
}

export default TalentHunterPersonalInfoSection
