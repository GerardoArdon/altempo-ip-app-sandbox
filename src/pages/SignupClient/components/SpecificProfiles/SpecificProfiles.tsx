import cn from 'classnames'
import styles from './styles'
import { Inputs } from '@/components'
import { ContentLayouts } from '@/Layouts'
import { Buttons, Footer, Navbar, OptimizedImage } from '@/components'
import { SelectOption, StepsProps } from '@/types'
import FormPerfilesMusicosClient from './Form/FormPerfilesMusicosClient'
import CustomBandsImg from '@assets/images/custom-band.png'
import { useEffect, useState } from 'react'
import { api } from '@/services/apiService'
import { CategoryMusic, TopicsMusic } from '@/pages/TalentHunter/hooks/useStudent'

/* interface ServiceItems {
  id: number
  name: string
  display_name: string
  description: string
  image: string
  category: number
} */

const colaboration = [
  {
    label: 'Dueto',
    value: 2
  },
  {
    label: 'Trío',
    value: 3
  },
  {
    label: 'Cuarteto',
    value: 4
  },
  {
    label: 'Quinteto',
    value: 5
  },
  {
    label: 'Sexteto',
    value: 6
  },
  {
    label: 'Septeto',
    value: 7
  },
  {
    label: 'Octeto',
    value: 8
  },
  {
    label: 'Noneto',
    value: 9
  },
  {
    label: 'Deceto',
    value: 10
  }
]

export interface OrderItem {
  specific_service?: number
  musician_voice_type: number
  vocal_style: number
  dj_type: number
  category_music: number
  instruments: number[]
}

const SpecificProfiles: React.FC<StepsProps> = ({
  formik,
  totalSteps,
  next,
  prev
}) => {
  const [items] = useState<{label: string, value: number}[]>(colaboration)
  const [itemSelected, setItemSelected] = useState<{label: string, value: string | number} | undefined>(undefined)
  const [selectedCategoriesMusic, setSelectedCategoriesMusic] = useState<CategoryMusic[]>([])
  const [categoriesMusic, setCategoriesMusic] = useState<CategoryMusic[]>([])
  const [orderItem, setOrderItem] = useState<OrderItem[]>([])
  const handleData = async () => {
    try {
      const restopic = await api.get<TopicsMusic>(`/topicsartist/individual/`)
      // 
      const params = new URLSearchParams()
      params.append('topic_ids', restopic.data.id.toString())
      const response = await api.get<{results: CategoryMusic[]}>(
        `/category/music/?${params.toString()}`
      )
      setCategoriesMusic(response.data.results)
    } catch (error) {
      console.error(error)
    }
  }
  useEffect(() => {
    handleData()
  }, [])
  return (
    <>
      <ContentLayouts.StandardLayout
        navbarContent={<Navbar backAction={prev} />}
        footerContent={<Footer />}
        className={cn(styles)}
      >
        <div className="process-container">
          <div className="user-type-client">
            <div className="process-header">
              <p>{totalSteps}</p>
              <h2>Estructura a la banda que buscas</h2>
              <p>Con la personalización que desees</p>
            </div>
            <div className="process-steps">
              <div className="h-[230px]">
                <OptimizedImage
                  className="w-full h-full object-cover rounded-xl object-left-top"
                  src={CustomBandsImg}
                  alt={''}
                  priority={true}
                  blur={true}
                  loading="lazy"
                />
              </div>
            </div>
            <div className="w-full mt-5">
              <p className="font-bold">
                ¿Qué tipo de colaboración buscas?
              </p>
              <p className="text-[#888FA8] mb-5">
                Busca el tipo de colaboracion que quires que realicen
                los musicos (duetos, bandas, etc.).
              </p>
              <Inputs.Select
                label="Selecciona el tipo de colaboración"
                id="service_item"
                name="service_item"
                options={items.map(item => ({
                  label: item.label,
                  value: item.value.toString()
                }))}
                error={formik.errors.specific_service}
                onSelectChange={(option) => {
                  setItemSelected(option as SelectOption)
                }}
                value={itemSelected?.value}
                selectedValue={itemSelected}
              />
            </div>
            <FormPerfilesMusicosClient
              formik={formik}
              item={itemSelected?.value ? parseInt(itemSelected.value as string) : 0}
              categoriesMusic={categoriesMusic}
              selectedCategoriesMusic={selectedCategoriesMusic}
              setCategoriesMusic={setSelectedCategoriesMusic}
              orderItem={orderItem}
              setOrderItem={setOrderItem}
            />
            <div className="btns-actions">
              <Buttons.OutlineButton
                className="cancel-button"
                type="button"
                onClick={prev}
              >
                <span className="paragraph-base">Anterior</span>
              </Buttons.OutlineButton>
              <Buttons.DefaultButton
                className="submit-button"
                type="submit"
                onClick={() => {
                  
                  formik.setFieldValue('order_items', orderItem)
                  next()
                }}
              >
                <span className="paragraph-base">Siguiente</span>
              </Buttons.DefaultButton>
            </div>
          </div>
        </div>
      </ContentLayouts.StandardLayout>
    </>
  )
}

export default SpecificProfiles
