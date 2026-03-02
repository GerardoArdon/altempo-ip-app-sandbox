import React, { useState, useEffect } from 'react'
import { useTranslation } from 'react-i18next'
import { useSearchParams, Link } from 'react-router-dom'
import {
  Buttons,
  Loader
} from '@/components'
import { api } from '@/services/apiService'
import CardMusic from './CardMusic'
import ScoutingReview from '@/components/ScoutingReview'
import CheckinReview from '@/components/CheckinReview'
import { isStatusOrGreater, OrderStatus } from '@/enums/orderStatus.enum'
import { useAuthStore } from '@/store/authStore'
import { AccountTypes } from '@/enums/accountTypes.enum'

interface ResumeProps {
  // hasScouting: boolean
  // setModalScoutingReview: () => void
  // setModalCheckinReview: () => void
  fullView?: boolean
  dataOrder: any
  onRefreshStatus?: () => void
}

interface MusicProject {
  id: number
  name: string
  slug: string
  description: string
  profile_image: string
  score: number
  biography: string
}

interface MusiciansByCategory {
  categoryId: number
  categoryName: string
  musicians: MusicProject[]
  assigned?: MusicProject
  assignedStatus?: string
}

// interface RepertoireItem {
//   id: number
//   name: string
//   type: 'pdf' | 'mp4'
//   date: string
//   size: string
// }

// interface RepertoireComponentProps {
//   name: string
//   type: 'pdf' | 'mp4'
//   date: string
//   size: string
// }

// Mock component para Repertoires (se puede actualizar luego)
// const RepertoireMock: React.FC<RepertoireComponentProps> = ({ name, date, size }) => {
//   return (
//     <div className="p-2 bg-gray-50 rounded mb-2">
//       <p className="text-xs font-medium">{name}</p>
//       <p className="text-xs text-gray-500">{date} - {size}</p>
//     </div>
//   )
// }

// const REPERTOIRES_MOCK: RepertoireItem[] = [
//   {
//     id: 1,
//     name: 'Partituras-violin-clase5.pdf',
//     type: 'pdf',
//     date: 'Agosto 12, 2024',
//     size: '3.5Mb'
//   },
//   {
//     id: 2,
//     name: 'Tareas-violin-clase5.pdf',
//     type: 'pdf',
//     date: 'Agosto 12, 2024',
//     size: '35Mb'
//   },
//   {
//     id: 3,
//     name: 'Conciertp-violines.mp4',
//     type: 'mp4',
//     date: 'Agosto 12, 2024',
//     size: '32Mb'
//   },
//   {
//     id: 4,
//     name: 'Partituras-violin-clase5.mp4',
//     type: 'mp4',
//     date: 'Agosto 12, 2024',
//     size: '3.5Mb'
//   }
// ]

const Resume: React.FC<ResumeProps> = ({ fullView, dataOrder, onRefreshStatus }) => {
  const { t } = useTranslation(['common'])
  const [searchParams] = useSearchParams()
  const user = useAuthStore((state) => state.user)
  const isTalentHunter = user?.accountType === AccountTypes.TALENT_HUNTER
  const [musiciansByCategory, setMusiciansByCategory] = useState<MusiciansByCategory[]>([])
  const [loading, setLoading] = useState(true)

  const categories = dataOrder?.categories_music || []
  const orderIdParam = searchParams.get('id')

  const [modalScoutingReview, setModalScoutingReview] = useState(false)
  const [modalCheckinReview, setModalCheckinReview] = useState(false)
  const [rejectedMusicians, setRejectedMusicians] = useState<Array<MusicProject & { rejected_at?: string }>>([])


  const quotations = dataOrder.quotations || []
  const assings_musicprojects = dataOrder.assings_musicprojects || []

  const hasAssignedMusicians = assings_musicprojects?.length > 0

  // Seleccionar la cotización más reciente por upload_date
  const getSelectedQuotation = () => {
    if (quotations.length === 0) return null
    const sorted = [...quotations].sort((a: any, b: any) =>
      new Date(b.upload_date).getTime() - new Date(a.upload_date).getTime()
    )
    return sorted[0]
  }

  const selectedQuotation = getSelectedQuotation()
  const scouting = selectedQuotation?.url
  const hasScouting = Boolean(scouting)

  useEffect(() => {
    // Abrir modal según el parámetro view en la URL
    const viewParam = searchParams.get('view')
    if (viewParam === 'scouting' && hasScouting) {
      setModalScoutingReview(true)
    } else if (viewParam === 'checkin') {
      setModalCheckinReview(true)
    }
  }, [searchParams, hasScouting])

  useEffect(() => {
    const fetchMusiciansByCategory = async () => {
      try {
        setLoading(true)

        // Si NO hay categorías, hacer un solo fetch sin filtro de categoría
        if (categories.length === 0) {
          try {
            const params = new URLSearchParams({
              page_size: '3',
              page: '1',
            })

            // Solo agregar order_id si existe
            if (orderIdParam) {
              params.append('order_id', orderIdParam)
            }

            const response = await api.get<{ results: MusicProject[] }>(
              `/musician/projects/short/?${params.toString()}`
            )

            // Si hay músicos asignados (sin categoría), intentar obtener el primero
            let assignedMusician: MusicProject | undefined = undefined
            let assignedStatus: string | undefined = undefined
            if (assings_musicprojects.length > 0) {
              try {
                const assignedId = assings_musicprojects[0] // es un ID numérico plano
                // Buscar el status en order_music_projects cruzando por music_project_id
                const orderMusicProjects = dataOrder?.order_music_projects || []
                const musicProjectEntries = orderMusicProjects
                  .filter((omp: any) => omp.music_project_id === assignedId)
                  .sort((a: any, b: any) => b.id - a.id)
                const bestEntry = musicProjectEntries.find((omp: any) => omp.status === 'accepted') || musicProjectEntries[0]
                assignedStatus = bestEntry?.status
                const assignedResponse = await api.get<MusicProject>(
                  `/musician/projects/${assignedId}/`
                )
                assignedMusician = assignedResponse.data
              } catch (err) {
                console.error('Error fetching assigned musician:', err)
              }
            }

            setMusiciansByCategory([
              {
                categoryId: 0,
                categoryName: 'Músicos disponibles',
                musicians: response.data.results,
                assigned: assignedMusician,
                assignedStatus
              }
            ])
          } catch (error) {
            console.error('Error fetching musicians without category:', error)
            setMusiciansByCategory([])
          }
          return
        }

        // Fetch de músicos para cada categoría
        const musiciansByCat = await Promise.all(
          categories.map(async (category: any) => {
            try {
              // Verificar si esta categoría tiene un músico asignado
              const assignedMusicProjects = category.assigned_music_projects || []
              let assignedMusician: MusicProject | undefined = undefined

              // Si hay un músico asignado, obtener sus detalles completos
              if (assignedMusicProjects.length > 0) {
                try {
                  const assignedId = assignedMusicProjects[0].music_project_id
                  const assignedResponse = await api.get<MusicProject>(
                    `/musician/projects/${assignedId}/`
                  )
                  assignedMusician = assignedResponse.data
                } catch (err) {
                  console.error(`Error fetching assigned musician for category ${category.id}:`, err)
                }
              }

              const params = new URLSearchParams({
                page_size: '3',
                page: '1',
                service_category_ids: category.id.toString()
              })

              // Solo agregar order_id si existe
              if (orderIdParam) {
                params.append('order_id', orderIdParam)
              }

              const response = await api.get<{ results: MusicProject[] }>(
                `/musician/projects/short/?${params.toString()}`
              )

              return {
                categoryId: category.id,
                categoryName: category.name,
                musicians: response.data.results,
                assigned: assignedMusician,
                assignedStatus: assignedMusicProjects.length > 0 ? assignedMusicProjects[0].status : undefined
              } as MusiciansByCategory
            } catch (error) {
              console.error(`Error fetching musicians for category ${category.id}:`, error)
              return {
                categoryId: category.id,
                categoryName: category.name,
                musicians: [],
                assigned: undefined
              } as MusiciansByCategory
            }
          })
        )

        setMusiciansByCategory(musiciansByCat)
      } catch (error) {
        console.error('Error fetching musicians:', error)
      } finally {
        setLoading(false)
      }
    }

    fetchMusiciansByCategory()
  }, [categories, assings_musicprojects, orderIdParam])

  useEffect(() => {
    const fetchRejectedMusicians = async () => {
      const orderMusicProjects = dataOrder?.order_music_projects || []
      const rejected = orderMusicProjects
        .filter((omp: any) => omp.status === 'rejected')
        .filter((omp: any) => !orderMusicProjects.some(
          (other: any) => other.music_project_id === omp.music_project_id && other.status === 'accepted'
        ))
        .sort((a: any, b: any) => {
          const dateA = a.updated_at || a.created_at || ''
          const dateB = b.updated_at || b.created_at || ''
          return dateB.localeCompare(dateA)
        })

      if (rejected.length === 0) {
        setRejectedMusicians([])
        return
      }

      const profiles = await Promise.all(
        rejected.map(async (omp: any) => {
          try {
            const resp = await api.get<MusicProject>(`/musician/projects/${omp.music_project_id}/`)
            return {
              ...resp.data,
              rejected_at: omp.updated_at || omp.created_at,
            }
          } catch {
            return null
          }
        })
      )

      setRejectedMusicians(profiles.filter(Boolean) as Array<MusicProject & { rejected_at?: string }>)
    }

    fetchRejectedMusicians()
  }, [dataOrder?.order_music_projects])

  return (
    <div className={fullView ? "w-full flex flex-col gap-4" : "w-full md:w-4/12 lg:w-3/12 flex flex-col gap-4 min-w-[250px]"}>

      {/* Check-in Section */}
      {isStatusOrGreater(dataOrder?.status, OrderStatus.ORDER_CONFIRMED) && // despues de confirmada la orden debe aparecer lo de checkin
        <div className='p-4 border border-gray-200 rounded-lg'>
          <p className="text-sm font-semibold mb-2 text-[#656C78]">
            {t('common:events.aside.checkin.call')}
          </p>
          <Buttons.DefaultButton
            className="!bg-indigo-500 hover:!bg-indigo-600 !px-5 mx-auto"
            onClick={() => setModalCheckinReview(true)}
          >
            <span className="text-white font-medium !text-xs">{t('common:buttons.viewCheckin')}</span>
          </Buttons.DefaultButton>
        </div>
      }

      {/* Scouting Section - solo visible para talent hunter desde SCOUTING_INITIATED */}
      {isTalentHunter && isStatusOrGreater(dataOrder?.status, OrderStatus.SCOUTING_INITIATED) && quotations.length > 0 &&
        <div className='p-4 border border-gray-200 rounded-lg'>
          {hasScouting &&
            <div className="mt-4">
              <p className="text-sm font-semibold mb-2 text-[#656C78]">
                {t('common:events.aside.scouting.call')}
              </p>
              <Buttons.DefaultButton
                className="!bg-main-500 hover:!bg-main-600 !px-5 mx-auto"
                onClick={() => setModalScoutingReview(true)}
              >
                <span className="text-white font-medium !text-xs">{t('common:buttons.reviewProposal')}</span>
              </Buttons.DefaultButton>
            </div>
          }
        </div>
      }

      {/* Musicians Section */}
      <div className='p-4 border border-gray-200 rounded-lg'>
        <p className="text-sm font-semibold mb-3 text-[#656C78]">
          {isTalentHunter
            ? (hasAssignedMusicians
              ? t('common:events.aside.resume.assignedTitle')
              : t('common:events.aside.resume.availableTitle'))
            : t('common:events.aside.resume.assignedTitle')}
        </p>

        {loading ? (
          <Loader loading={loading} />
        ) : isTalentHunter ? (
          /* Vista Talent Hunter: muestra sugeridos o asignados */
          musiciansByCategory.length > 0 ? (
            <div className="space-y-4">
              {musiciansByCategory.map((catGroup) => {
                const buildUrl = () => {
                  const baseUrl = '/musics'
                  const params = new URLSearchParams()

                  if (orderIdParam) {
                    params.append('id', orderIdParam)
                  }

                  if (catGroup.categoryId !== 0) {
                    params.append('category_id', catGroup.categoryId.toString())
                  }

                  const queryString = params.toString()
                  return queryString ? `${baseUrl}?${queryString}` : baseUrl
                }

                const categoryMusicsUrl = buildUrl()

                return (
                  <div key={catGroup.categoryId} className="space-y-2">
                    {!catGroup.assigned && (
                      <p className="text-xs font-semibold text-[#18243E] px-2">
                        {catGroup.categoryName}
                      </p>
                    )}

                    <div className="space-y-2">
                      {catGroup.assigned ? (
                        <CardMusic musician={catGroup.assigned} categoryId={catGroup.categoryId} assignedStatus={catGroup.assignedStatus} />
                      ) : (
                        catGroup.musicians.map((musician) => (
                          <CardMusic
                            key={musician.id}
                            musician={musician}
                            categoryId={catGroup.categoryId}
                          />
                        ))
                      )}
                    </div>

                    {!fullView && !catGroup.assigned &&
                      <div className="flex justify-center pt-1">
                        <Link
                          to={categoryMusicsUrl}
                          className="text-xs text-main-500 hover:underline inline-flex items-center gap-1"
                        >
                          {t('common:events.aside.resume.allMusicians')}
                        </Link>
                      </div>
                    }
                  </div>
                )
              })}
            </div>
          ) : (
            <p className="text-xs text-gray-500">
              {t('common:events.aside.resume.noMusicians')}
            </p>
          )
        ) : (
          /* Vista Músico: solo muestra asignados + botón confirmar */
          <div className="space-y-4">
            {musiciansByCategory.filter(catGroup => catGroup.assigned).length > 0 ? (
              musiciansByCategory
                .filter(catGroup => catGroup.assigned)
                .map((catGroup) => (
                  <div key={catGroup.categoryId} className="space-y-2">
                    <CardMusic musician={catGroup.assigned!} categoryId={catGroup.categoryId} assignedStatus={catGroup.assignedStatus} />
                  </div>
                ))
            ) : (
              <p className="text-xs text-gray-500">
                {t('common:events.aside.resume.noMusicians')}
              </p>
            )}
          </div>
        )}
      </div>

      {/* Vista completa: muestra repertorios si fullView es true */}
      {/* {fullView && (
        <div className="mt-2">
          <p className="text-sm font-semibold mb-2 text-[#656C78]">
            Adelantos de posibles repertorios
          </p>
          {REPERTOIRES_MOCK.map((item) => {
            const { id, name, type, date, size } = item

            return (
              <RepertoireMock
                key={id}
                name={name}
                type={type}
                date={date}
                size={size}
              />
            )
          })}
        </div>
      )} */}

      {/* Rechazos de músicos */}
      {rejectedMusicians.length > 0 && (
        <div className='p-4 border border-gray-200 rounded-lg'>
          <p className="text-sm font-semibold mb-3 text-[#656C78]">
            Rechazos de músicos
          </p>
          <div className="space-y-2">
            {rejectedMusicians.map((musician) => (
              <div key={musician.id} className="p-3 rounded-lg border border-red-100 bg-red-50">
                <div className="flex items-center gap-3">
                  <div className="w-[40px] h-[40px] rounded-full overflow-hidden flex-shrink-0">
                    {musician.profile_image ? (
                      <img src={musician.profile_image} alt={musician.name} className="w-full h-full object-cover rounded-full" />
                    ) : (
                      <div className="w-full h-full bg-gray-200 rounded-full flex items-center justify-center">
                        <svg className="w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                        </svg>
                      </div>
                    )}
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium text-gray-800 truncate">{musician.name}</p>
                    {musician.rejected_at && (
                      <p className="text-xs text-gray-500">
                        {new Date(musician.rejected_at).toLocaleDateString('es-ES', { day: 'numeric', month: 'short', year: 'numeric' })}
                      </p>
                    )}
                  </div>
                </div>
                <div className="flex justify-center mt-2">
                  <span className="text-xs font-semibold text-red-600 bg-red-100 border border-red-200 rounded-full px-3 py-1.5">
                    No confirmado
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {modalScoutingReview && (
        <ScoutingReview
          isOpen={modalScoutingReview}
          onClose={() => { setModalScoutingReview(false); onRefreshStatus?.() }}
          pdfUrl={scouting}
          quotations={selectedQuotation ? [selectedQuotation] : []}
          status={dataOrder?.status as string}
        />
      )}
      {modalCheckinReview && (
        <CheckinReview
          isOpen={modalCheckinReview}
          onClose={() => { setModalCheckinReview(false); onRefreshStatus?.() }}
          orderCode={orderIdParam as string}
        />
      )}
    </div>
  )
}

export default Resume
