import React from 'react'
import { useTranslation } from 'react-i18next'
import { AttributeSpec, AttrValue, AttributeOption } from '../../../types/serviceTaxonomy.types'
import { Text, TextArea, Select, MultiSelect, Checkbox, Number as NumberInput } from '@/components/Inputs'
import { SelectOption } from '@/types'

interface DynamicFieldProps {
  spec: AttributeSpec
  value: AttrValue
  onChange: (value: AttrValue) => void
  error?: string
  warning?: string
}

const DynamicField: React.FC<DynamicFieldProps> = ({
  spec,
  value,
  onChange,
  error,
  warning
}) => {
  const { t } = useTranslation('services')
  
  // Translate attribute name
  const translateAttributeName = (name: string): string => {
    const key = `attributes.${name}`
    const translation = t(key)
    // If translation not found, return name as-is
    return translation !== key ? translation : name
  }
  
  const attributeLabel = translateAttributeName(spec.name)
  
  // Convert AttributeOption[] to SelectOption[] for our components
  const convertToSelectOptions = (options: AttributeOption[]): SelectOption[] => {
    return options.map(opt => ({
      value: opt.value,
      label: opt.label
    }))
  }
  
  const renderField = () => {
    switch (spec.type) {
      case 'text':
      case 'email':
      case 'phone':
      case 'url':
        return (
          <Text
            type={spec.type === 'text' ? 'text' : spec.type}
            label={attributeLabel}
            value={value as string || ''}
            onChange={(e) => onChange((e.target as HTMLInputElement).value)}
            placeholder={spec.placeholder}
            error={error}
            helperText={spec.help}
            optional={!spec.required}
          />
        )
        
      case 'number':
      case 'price':
        return (
          <NumberInput
            label={attributeLabel}
            value={(value as number) || 0}
            onChange={(val) => onChange(val)}
            min={spec.min}
            max={spec.max}
            decimals={spec.type === 'price' ? 2 : 0}
            error={error}
            helperText={spec.help}
            optional={!spec.required}
          />
        )
        
      case 'textarea':
        return (
          <TextArea
            label={attributeLabel}
            value={value as string || ''}
            onValueChange={(val) => onChange(val)}
            placeholder={spec.placeholder}
            characterLimit={spec.validation?.maxLength}
            error={error}
            helperText={spec.help}
            optional={!spec.required}
          />
        )
        
      case 'select':
        if (!spec.options) return null
        const selectOptions = convertToSelectOptions(spec.options)
        const selectedOption = selectOptions.find(opt => opt.value === value)
        
        return (
          <Select
            label={attributeLabel}
            options={selectOptions}
            selectedValue={selectedOption}
            onSelectChange={(option) => onChange(option?.value || '')}
            error={error}
            helperText={spec.help}
            optional={!spec.required}
          />
        )
        
      case 'multiselect':
        if (!spec.options) return null
        const multiSelectOptions = convertToSelectOptions(spec.options)
        const currentValues = (value as string[]) || []
        const selectedOptions = multiSelectOptions.filter(opt => currentValues.includes(opt.value as string))
        
        return (
          <MultiSelect
            label={attributeLabel}
            options={multiSelectOptions}
            selectedValues={selectedOptions}
            onSelectChange={(options) => onChange(options.map(opt => opt.value as string))}
            error={error}
            helperText={spec.help}
            optional={!spec.required}
          />
        )
        
      case 'boolean':
        return (
          <div className="space-y-1">
            <label className="block text-sm font-medium text-gray-700">
              {attributeLabel}
              {spec.required && <span className="text-red-500 ml-1">*</span>}
            </label>
            <Checkbox
              label="Yes"
              value="true"
              checked={value as boolean || false}
              onChange={() => onChange(!(value as boolean))}
            />
            {spec.help && (
              <p className="text-xs text-gray-500">{spec.help}</p>
            )}
            {error && (
              <p className="text-xs text-red-600">{error}</p>
            )}
          </div>
        )
        
      case 'time':
        return (
          <Text
            type="time"
            label={attributeLabel}
            value={value as string || ''}
            onChange={(e) => onChange((e.target as HTMLInputElement).value)}
            error={error}
            helperText={spec.help}
            optional={!spec.required}
          />
        )
        
      case 'duration':
        return (
          <div className="space-y-1">
            <label className="block text-sm font-medium text-gray-700">
              {attributeLabel}
              {spec.required && <span className="text-red-500 ml-1">*</span>}
            </label>
            <div className="flex items-center space-x-2">
              <Text
                type="number"
                value={(value as number)?.toString() || ''}
                onChange={(e) => onChange(parseInt((e.target as HTMLInputElement).value) || 0)}
                placeholder="Duración"
                className="flex-1"
                min={spec.min || 1}
                max={spec.max || 999}
              />
              <span className="text-sm text-gray-500">minutes</span>
            </div>
            {spec.help && (
              <p className="text-xs text-gray-500">{spec.help}</p>
            )}
            {error && (
              <p className="text-xs text-red-600">{error}</p>
            )}
          </div>
        )
        
      default:
        return (
          <Text
            type="text"
            label={attributeLabel}
            value={value as string || ''}
            onChange={(e) => onChange((e.target as HTMLInputElement).value)}
            placeholder={spec.placeholder}
            error={error}
            helperText={spec.help}
            optional={!spec.required}
          />
        )
    }
  }

  return (
    <div className="space-y-1">
      {renderField()}
      
      {warning && !error && (
        <p className="text-xs text-yellow-600">{warning}</p>
      )}
    </div>
  )
}

export default DynamicField
