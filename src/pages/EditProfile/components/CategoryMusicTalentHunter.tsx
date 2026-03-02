import { Inputs } from '@/components'
import { useTranslation } from 'react-i18next'
import { DefaultButton } from '@/components/Buttons'
import useServiceTypeClient from '@/pages/Signup/components/ServiceTypeClient/hooks/useServiceTypeClient'
import { api } from '@/services/apiService'
import { IItems, UserProfile } from '@/types'
import { useEffect, useState } from 'react'

interface CategoryMusicTalentHunterProps {
  user?: UserProfile | null
  onChange: (field: string, value: any) => void
  onSubmit: () => void
}

const CategoryMusicTalentHunter = (props: CategoryMusicTalentHunterProps) => {
  const { t } = useTranslation('common')
  const {
    user, onChange, onSubmit
  } = props
  const [isLoading, setIsLoading] = useState(false)
  const [category, setCategory] = useState<{ label: string, value: number }>({
    value: user?.category?.id || 0, label: user?.category?.display_name || ''
  })
  const [subcategories, setSubCategories] = useState<IItems[]>([])
  const [selectedSubcategories, setSelectedSubcategories] = useState<{ label: string, value: number }[]>([])
  const { services } = useServiceTypeClient()
  const handleItems = async () => {
    setIsLoading(true)
    try {
      const params = new URLSearchParams()
      params.append('category', category.value.toString())
      const response = await api.get<{ results: IItems[] }>(`/items/?${params.toString()}`)
      setSubCategories(response.data.results)
    } catch (error) {
      console.error(error)
    }
    setIsLoading(false)
  }
  useEffect(() => {
    handleItems()
  }, [category])
  return (
    <div>
      <div className="grid md:grid-cols-7 gap-6">
        <div className="col-span-3 p-4">
          <p className="text-sm mb-2 font-medium">{t('profile.editProfile.accountSection.serviceTaxonomy.title')}</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-1 gap-4 col-span-4 p-4">
          <Inputs.Select
            label={t('profile.editProfile.accountSection.serviceTaxonomy.verticals')}
            name="category"
            selectedValue={category}
            onSelectChange={(e) => {
              setCategory({
                label: e.label,
                value: parseFloat(e.value.toString())
              })
              onChange('category', e.value)
            }}
            options={services.map(item => ({ value: item.id, label: item.display_name }))}
          />
          <Inputs.MultiSelect
            label={t('profile.editProfile.accountSection.serviceTaxonomy.workArea')}
            name="subcategories"
            options={subcategories.map(item => ({
              label: item.display_name,
              value: item.id
            }))}
            selectedValues={selectedSubcategories}
            onSelectChange={(selected) => {
              setSelectedSubcategories(selected.map(item => ({
                label: item.label,
                value: parseFloat(item.value.toString())
              })))
              onChange('subcategories', selected.map(item => item.value))
            }}
          />
        </div>
        <div className="col-start-6 col-span-2 flex justify-end align-center mr-4">
          <DefaultButton style={{ border: "1px solid gray" }} className="self-end " isLoading={isLoading} onClick={onSubmit}>{isLoading ? t('profile.editProfile.accountSection.serviceTaxonomy.updating') : t('profile.editProfile.accountSection.serviceTaxonomy.update')}</DefaultButton>
        </div>

      </div>
    </div>
  )
}

export default CategoryMusicTalentHunter