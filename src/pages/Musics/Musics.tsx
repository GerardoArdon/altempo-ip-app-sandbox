/* eslint-disable react-hooks/exhaustive-deps */
import { useEffect, useState } from 'react'
import cn from 'classnames'
import styles from './styles'
import { Box, Buttons, Loader, Modals } from '@/components'
import { PillFilters } from '@/components/Pill/Pill'
import InfoModal from '@assets/icons/information-circle.svg?react'
/* import Solo from '@assets/images/solo-musician.webp'
import Gallery1 from '@assets/images/gallery-1.jpeg' */
import { useNavigate, useSearchParams } from 'react-router-dom'
import useMusicians from './hooks/useMusicians'
import useOrder from '../Order/hooks/useOrder'
import Stepper from "@/components/Steps";
import Results from './components/Results'
import FilterMusics from './components/filters/FilterMusics'


const Musics = () => {
  const navigation = useNavigate()
  const [searchParams] = useSearchParams()
  const orderId = searchParams.get('id')
  const categoryIdParam = searchParams.get('category_id')
  const [modalSuscription, setModalSuscription] = useState(false)
  const [filterLanguages, setFilterLanguages] = useState<number[]>([])
  const [filterGender, setFilterGender] = useState<number[]>([])
  const [filterInstruments, setFilterInstruments] = useState<number[]>([])
  const [filterServiceCategories, setFilterServiceCategories] = useState<number[]>([]) // Categorías principales
  const [filterCategories, setFilterCategories] = useState<number[]>([]) // Subcategorías
  const [mod, setMod] = useState(2)

  const {
    dataOrder, loading
  } = useOrder()

  // Si viene category_id en URL, usar solo esa categoría; si no, usar todas las de la orden
  const categoriesToFilter = categoryIdParam
    ? [Number(categoryIdParam)]
    : (!dataOrder ? [] : dataOrder.categories_music.map(item => item.id))

  const {
    genders,
    languages,
    instruments,
    categories,
    loadingMusicProject,
    loadingMore,
    musicProject,
    hasMore,
    loadNextPage
  } = useMusicians({
    categories: categoriesToFilter,
    subcategories: filterCategories,        // Subcategorías seleccionadas del filtro
    serviceCategories: filterServiceCategories, // Categorías principales seleccionadas del filtro
    languages: filterLanguages,
    music_genre_tags: filterGender,
    instruments: filterInstruments,         // Instrumentos seleccionados del filtro
    orderId: orderId
  })

  useEffect(() => {
    if (musicProject.length % 2 === 0) {
      setMod(3)
    } else {
      setMod(2)
    }
  }, [musicProject.length])


  return (
    <div className={cn(styles)}>
      <div className="container-profile px-2 md:px-0 !pt-0 md:pt-[2rem]">
        {orderId && <Stepper className="mb-5 sticky top-0 pt-4 -mx-2 px-2 pb-2 z-20 bg-white md:py-4" currentStep="scouting" />}
        <div className="head-container border-b-[1px] border-b-gray-300 pb-5 mb-5">
          <h1 className="text-h_1 font-bold">Músicos</h1>
          <p className="font-light">
            Encuentra a los músicos que más te interesen según lo que quieras
            aprender o el generó que más te guste, interactúa con ellos e
            inscríbete a las clases que imparten.
          </p>
        </div>
        <div className="body-container">
          <div className="flex justify-start items-center">
            <div className="mx-2">
              <FilterMusics
                filterGender={filterGender}
                filterLanguages={filterLanguages}
                filterInstruments={filterInstruments}
                filterServiceCategories={filterServiceCategories}
                filterCategories={filterCategories}
                genders={genders}
                languages={languages}
                instruments={instruments}
                categories={categories}
                setFilterGender={setFilterGender}
                setFilterLanguages={setFilterLanguages}
                setFilterInstruments={setFilterInstruments}
                setFilterServiceCategories={setFilterServiceCategories}
                setFilterCategories={setFilterCategories}

              />
            </div>
            <div className='flex-1 flex flex-wrap gap-x-1 gap-y-2 items-center mx-0.5 my-1'>
              {
                filterGender.map(id => {
                  const data = genders.find(item => item.id === id)
                  if (data) {
                    return (
                      <span className="">
                        <PillFilters
                          name={data.name}
                          onClick={() => {
                            const newArray = filterGender.filter(doc => doc !== id)
                            setFilterGender(newArray)
                          }}
                        />
                      </span>
                    )
                  }
                  return <div />
                })
              }
              {
                filterLanguages.map(id => {
                  const data = languages.find(item => item.id === id)
                  if (data) {
                    return (
                      <span className="mx-0.5 my-1">
                        <PillFilters
                          name={data.name}
                          onClick={() => {
                            const newArray = filterLanguages.filter(doc => doc !== id)
                            setFilterLanguages(newArray)
                          }}
                        />
                      </span>
                    )
                  }
                  return <div />
                })
              }
              {
                filterInstruments.map(id => {
                  const data = instruments.find(item => item.id === id)
                  if (data) {
                    return (
                      <span className="mx-0.5 my-1">
                        <PillFilters
                          name={data.name}
                          onClick={() => {
                            const newArray = filterInstruments.filter(doc => doc !== id)
                            setFilterInstruments(newArray)
                          }}
                        />
                      </span>
                    )
                  }
                  return <div />
                })
              }
              {
                filterServiceCategories.map(id => {
                  const data = categories.find(item => item.id === id)
                  if (data) {
                    return (
                      <span className="mx-0.5 my-1" key={`service-cat-${id}`}>
                        <PillFilters
                          name={data.name}
                          onClick={() => {
                            const newArray = filterServiceCategories.filter(doc => doc !== id)
                            setFilterServiceCategories(newArray)
                          }}
                        />
                      </span>
                    )
                  }
                  return <div key={`service-cat-empty-${id}`} />
                })
              }
              {
                filterCategories.map(id => {
                  // Buscar en las subcategorías de todas las categorías
                  let subcategoryName = ''
                  categories.forEach(cat => {
                    const subcategory = cat.subcategories?.find((sub: any) => sub.id === id)
                    if (subcategory) {
                      subcategoryName = subcategory.name
                    }
                  })

                  if (subcategoryName) {
                    return (
                      <span className="mx-0.5 my-1" key={`subcat-${id}`}>
                        <PillFilters
                          name={subcategoryName}
                          onClick={() => {
                            const newArray = filterCategories.filter(doc => doc !== id)
                            setFilterCategories(newArray)
                          }}
                        />
                      </span>
                    )
                  }
                  return <div key={`subcat-empty-${id}`} />
                })
              }

            </div>
          </div>
          <Box>
            <h3 className="font-semibold text-h_6 mb-5">Galeria de músicos</h3>
            {
              (loadingMusicProject || loading) ? (
                <Loader loading />
              ) : (
                <>
                  <Results
                    musicProject={musicProject}
                    mod={mod}
                    hasMore={hasMore}
                    loadingMore={loadingMore}
                    loadNextPage={loadNextPage}
                  />
                </>
              )
            }
          </Box>
        </div>
      </div>
      {modalSuscription && (
        <Modals.InfoModal
          title=""
          isOpen={modalSuscription}
          onClose={() => setModalSuscription(false)}
        >
          <InfoModal className="icon" />
          <p className="text-lg font-semibold mb-5">Resultados de búsqueda</p>
          <p className="font-normal text-[#4E535C] mb-3">
            Antes de buscar lós músicos que deseas, contrata un servicio de
            suscripción
          </p>
          <p className="font-normal text-[#4E535C] mb-5">
            ¿Deseas ver y contratar nuestros planes?
          </p>
          <div className="w-full">
            <div className="flex justify-end">
              <div className="flex gap-2">
                <Buttons.OutlineButton
                  className="border-[1px] !border-[#000000c5] !px-5"
                  type="button"
                  onClick={() => setModalSuscription(false)}
                >
                  <span className="text-black">Soporte</span>
                </Buttons.OutlineButton>
                <Buttons.DefaultButton
                  className="!bg-[#36DCDC] !px-5"
                  type="button"
                  onClick={() => navigation('/suscription')}
                >
                  <span className="text-[#023939]">Pagar suscripción</span>
                </Buttons.DefaultButton>
              </div>
            </div>
          </div>
        </Modals.InfoModal>
      )}
    </div>
  )
}

export default Musics
