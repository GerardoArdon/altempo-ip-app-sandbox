import React, { useEffect, useState, useMemo, useCallback } from 'react'
import { useTranslation } from 'react-i18next'
import { useAuthStore } from '@/store/authStore'
import { useInstrumentsStore } from '../store/useInstrumentStore'
import { isMusicProjectOwner } from '@/utils/profileUtils'
import InstrumentsTable from './InstrumentsTable'
import { INSTRUMENT_TYPES, useTypeDisplayName } from '../constants/instrumentConstants'

interface InstrumentsSectionProps {
  onOpenCreateModal: () => void
  isCreatingInstrument: boolean
}

const InstrumentsSection: React.FC<InstrumentsSectionProps> = ({ 
  onOpenCreateModal, 
  isCreatingInstrument 
}) => {
  const { t } = useTranslation(['business'])
  const { user, musicProjectId } = useAuthStore()
  const getTypeDisplayName = useTypeDisplayName()

  const {
    count,
    currentPage,
    instruments,
    lastFetched,
    setLastFetched,
    filterType,
    setFilterType,
    fetchInstruments,
  } = useInstrumentsStore()

  const [isLoading, setIsLoading] = useState(false)

  // Memoized handler for filter changes
  const handleFilterChange = useCallback((e: React.ChangeEvent<HTMLSelectElement>) => {
    const value = e.target.value ? parseInt(e.target.value) : null
    setFilterType(value)
  }, [setFilterType])

  // Effect to fetch when filter or page changes
  useEffect(() => {
    if (!musicProjectId) return
    
    setIsLoading(true)
    fetchInstruments(musicProjectId)
      .finally(() => setIsLoading(false))
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [currentPage, filterType, musicProjectId])

  // Separate effect to handle manual refresh when lastFetched is set to null
  useEffect(() => {
    if (lastFetched === null && !isLoading && musicProjectId) {
      setIsLoading(true)
      fetchInstruments(musicProjectId)
        .finally(() => setIsLoading(false))
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [lastFetched])

  // Manual refresh handler
  const handleRefresh = useCallback(() => {
    setLastFetched(null)
  }, [setLastFetched])

  // Memoize the table headers to prevent recreating the array
  const tableHeaders = useMemo(() => 
    ["Nombre del equipo", "Tipo de equipo", "Marca", "Modelo", "Cantidad"],
    []
  )

  return (
    <>
      <div className="flex justify-between items-center mb-4">
        <div className="flex flex-col gap-1">
          <h2 className="md:font-xl font-lg font-medium">{t('equipmentPage.registeredInstruments')}</h2>
          <p className="text-gray-600">{t('equipmentPage.addEditInstruments')}</p>
        </div>
        <div className="flex gap-2">
          {isMusicProjectOwner(
            user!,
            user?.music_project?.find((project) => project.id === musicProjectId)?.id!
          ) && (
            <button
              className="bg-teal-300 rounded-full p-2 px-4 font-medium disabled:bg-gray-300 disabled:cursor-not-allowed"
              onClick={onOpenCreateModal}
              disabled={isCreatingInstrument}
            >
              {t('equipmentPage.newInstrument')}
            </button>
          )}
          <button
            className="bg-gray-200 rounded-full p-2 px-4 font-medium text-gray-700 hover:bg-gray-300 transition"
            onClick={handleRefresh}
            disabled={isLoading}
            title={t('equipmentPage.refreshInstruments')}
          >
            {t('equipmentPage.refresh')}
          </button>
        </div>
      </div>

      {/* Filter dropdown */}
      <div className="mb-6 flex items-center gap-4">
        <label className="text-sm font-medium text-gray-700">{t('equipmentPage.filterByType')}:</label>
        <select
          value={filterType || ''}
          onChange={handleFilterChange}
          className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-transparent"
        >
          <option value="">{t('equipmentPage.allTypes')}</option>
          {INSTRUMENT_TYPES.map((type) => (
            <option key={type.id} value={type.id}>
              {getTypeDisplayName(type.id)}
            </option>
          ))}
        </select>
      </div>

      {/* Loading animation and table */}
      <div className="min-h-[200px] flex items-center justify-center w-full">
        {isLoading ? (
          <div className="flex flex-col items-center justify-center w-full py-12">
            <span className="relative flex h-12 w-12 mb-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-teal-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-12 w-12 bg-teal-300"></span>
            </span>
            <span className="text-gray-500 text-sm mt-2">{t('equipmentPage.loadingInstruments')}</span>
          </div>
        ) : instruments.length > 0 ? (
          <InstrumentsTable 
            data={instruments} 
            headers={tableHeaders} 
            totalCount={count} 
          />
        ) : (
          <div className="flex flex-col items-center">
            <div className="font-medium text-slate-700 text-lg">{t('equipmentPage.noInstrumentsFound')}</div>
            <p className="text-gray-500">{t('equipmentPage.tryAddingNew')}</p>
          </div>
        )}
      </div>
    </>
  )
}

// Memoize the entire section to prevent re-renders from parent
export default React.memo(InstrumentsSection)
