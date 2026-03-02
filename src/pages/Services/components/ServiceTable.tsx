import classNames from 'classnames'
import { Table } from '@/components'
import { useServiceStore } from '../store/service.store'
import { useAuthStore } from '@/store/authStore'
import { isMusicProjectOwner } from '@/utils/profileUtils'
import { useNavigate } from 'react-router-dom'
import { ApiServiceResponse } from '../store/service.store'
import ToggleButton from '@/components/Buttons/ToggleButton'
import { useState } from 'react'
import { useTranslation } from 'react-i18next'

interface ServiceTableProps {
  headers: string[]
  data: Record<string, any>[]
  rawServices: ApiServiceResponse[] // Add raw service data for actions
  itemsPerPage?: number
}

const ServiceTable = ({
  headers,
  data,
  rawServices,
  itemsPerPage = 10
}: ServiceTableProps) => {
  const { t } = useTranslation('services')
  const navigate = useNavigate()
  const { user, musicProjectId } = useAuthStore()
  const { deleteService, updateService } = useServiceStore()
  const [togglingServiceId, setTogglingServiceId] = useState<number | null>(null)
  
  const currentPage = useServiceStore((state) => state.currentPage)
  const setPage = useServiceStore((state) => state.setPage)

  const totalPages = Math.ceil(data.length / itemsPerPage)
  const paginatedData = data.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  )

  // Handle delete action
  const handleDelete = async (serviceId: number, serviceName: string) => {
    if (!window.confirm(t('table.actions.confirmDelete', { serviceName }))) {
      return
    }
    
    try {
      await deleteService(serviceId)
      // Success feedback could be added here (toast notification)
      
    } catch (error) {
      console.error('Error deleting service:', error)
      alert(t('table.actions.deleteError'))
    }
  }

  // Handle edit action
  const handleEdit = (serviceId: number) => {
    navigate(`/services/${serviceId}/edit`)
  }

  // Handle toggle active/inactive status
  const handleToggleStatus = async (service: ApiServiceResponse) => {
    if (!musicProjectId || togglingServiceId === service.id) return
    
    setTogglingServiceId(service.id)
    
    try {
      await updateService(service.id, {
        is_active: !service.is_active,
      })
    } catch (error) {
      console.error('Error toggling service status:', error)
      alert(t('table.actions.toggleError'))
    } finally {
      setTogglingServiceId(null)
    }
  }

  // Check if current user can manage services
  const canManageServices = user && musicProjectId && isMusicProjectOwner(user, musicProjectId)

  // Helper function to get service by table row index
  const getServiceByIndex = (rowIndex: number): ApiServiceResponse | undefined => {
    const globalIndex = (currentPage - 1) * itemsPerPage + rowIndex
    return rawServices[globalIndex]
  }

  return (
    <Table
      headers={headers}
      totalItems={data.length}
      itemsPerPage={itemsPerPage}
      currentPage={currentPage}
      onPageChange={(page) => {
        if (page >= 1 && page <= totalPages) {
          setPage(page)
        }
      }}
    >
      {paginatedData.map((row, rowIndex) => {
        const service = getServiceByIndex(rowIndex)
        
        return (
          <tr key={`service-${service?.id || rowIndex}`} className="bg-white shadow-sm rounded-md">
            {headers.map((key, colIndex) => {
              const value = row[key]
              const isServiceName = key === t('page.table.headers.serviceName')
              const isStatus = key === t('page.table.headers.status')
              const isCategory = key === t('page.table.headers.category')
              
              return (
                <td key={colIndex} className="px-4 py-2">
                  {isStatus ? (
                    canManageServices && service ? (
                      <div className="flex items-center gap-2">
                        <ToggleButton
                          checked={service.is_active}
                          onChange={() => handleToggleStatus(service)}
                          disabled={togglingServiceId === service.id}
                        />
                        <span className="text-sm text-gray-600">
                          {service.is_active ? t('page.status.active') : t('page.status.inactive')}
                        </span>
                      </div>
                    ) : (
                      <span
                        className={classNames(
                          'inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium',
                          {
                            'bg-green-100 text-green-800': value === t('page.status.active') || service?.is_active,
                            'bg-gray-100 text-gray-800': value === t('page.status.inactive') || !service?.is_active
                          }
                        )}
                      >
                        {value}
                      </span>
                    )
                  ) : (
                    <span
                      className={classNames({
                        'text-blue-700 font-medium': isServiceName,
                        'text-purple-700 font-medium': isCategory,
                        'text-gray-900': !isServiceName && !isCategory
                      })}
                    >
                      {value}
                    </span>
                  )}
                </td>
              )
            })}
            
            {/* Actions column - only show if user can manage services */}
            {canManageServices && service && (
              <td className="px-4 py-2">
                <div className="flex items-center gap-2">
                  {/* Edit button */}
                  <button
                    className="text-blue-500 hover:bg-blue-50 rounded p-1 transition-colors"
                    onClick={() => handleEdit(service.id)}
                    type="button"
                    title={t('table.actions.edit')}
                  >
                    <svg viewBox="0 0 24 24" fill="none" width="20" height="20" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="inline align-middle">
                      <path d="M16.474 5.408l2.118 2.12a2 2 0 0 1 0 2.828l-8.486 8.486a2 2 0 0 1-1.414.586H5v-3.692a2 2 0 0 1 .586-1.414l8.486-8.486a2 2 0 0 1 2.828 0z"></path>
                    </svg>
                  </button>
                  
                  {/* Delete button */}
                  <button
                    className="text-red-500 hover:bg-red-50 rounded p-1 transition-colors"
                    onClick={() => handleDelete(service.id, service.title)}
                    type="button"
                    title={t('table.actions.delete')}
                  >
                    <svg viewBox="0 0 24 24" fill="none" width="20" height="20" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="inline align-middle">
                      <path d="M3 6h18M9 6V4a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2m2 0v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6h14z"></path>
                    </svg>
                  </button>
                </div>
              </td>
            )}
          </tr>
        )
      })}
    </Table>
  )
}

export default ServiceTable
