import { Table } from '@/components'
import React, { useState } from 'react'
import { useInstrumentsStore } from '../store/useInstrumentStore'
import { InstrumentSet, InstrumentSetInstrumentDetails } from '@/types/musicProject.model'
import { useAuthStore } from '@/store/authStore'
import { isMusicProjectOwner } from '@/utils/profileUtils'
import { api } from '@/services/apiService'
import { useTranslation } from 'react-i18next'
import { useInstrumentTranslation } from '../constants/instrumentConstants'
import { Modals, Inputs, Spinner } from '@/components'

interface InstrumentsTableProps {
    headers: string[]
    data: InstrumentSet
    totalCount: number
    itemsPerPage?: number
    setId: number
};

const InstrumentSetTable: React.FC<InstrumentsTableProps> = ({ headers, data, totalCount, itemsPerPage = 10, setId }) => {
    const { t } = useTranslation('instruments')
    const translateInstrument = useInstrumentTranslation()
    const { user, musicProjectId } = useAuthStore()
    const currentPage = useInstrumentsStore((state) => state.currentSetPages).find(record => record[0] === setId)?.[setId] || 1
    const setPage = useInstrumentsStore((state) => state.setSetPage)
    const fetchInstrumentSets = useInstrumentsStore((state) => state.fetchInstrumentSets)
    const fetchInstruments = useInstrumentsStore((state) => state.fetchInstruments)

    const [editingInstrument, setEditingInstrument] = useState<InstrumentSetInstrumentDetails | null>(null)
    const [isEditModalOpen, setIsEditModalOpen] = useState(false)
    const [editQuantity, setEditQuantity] = useState('')
    const [isUpdating, setIsUpdating] = useState(false)
    const [isDeleting, setIsDeleting] = useState(false)

    const totalPages = Math.ceil(totalCount / itemsPerPage)
    const paginatedData = data.instruments!.slice(
        (currentPage - 1) * itemsPerPage,
        currentPage * itemsPerPage
    )

    const isOwner = isMusicProjectOwner(
        user!,
        user?.music_project?.find((project) => project.id === musicProjectId)?.id!
    )

    const handleEdit = (instrument: InstrumentSetInstrumentDetails) => {
        setEditingInstrument(instrument)
        setEditQuantity(instrument.quantity.toString())
        setIsEditModalOpen(true)
    }

    const handleDelete = async (instrumentInSetId: number, instrumentName: string) => {
        if (!window.confirm(t('page.sets.deleteInstrument.confirm', { name: instrumentName }))) {
            return
        }

        setIsDeleting(true)
        try {
            await api.delete(
                `/api/musician/projects/${musicProjectId}/instrument-sets/${setId}/instruments/${instrumentInSetId}/`
            )
            // Refresh instrument sets and instruments table to update available quantities
            if (musicProjectId) {
                await Promise.all([
                    fetchInstrumentSets(musicProjectId),
                    fetchInstruments(musicProjectId)
                ])
            }
        } catch (error) {
            console.error('Error deleting instrument from set:', error)
            alert(t('page.sets.deleteInstrument.error'))
        } finally {
            setIsDeleting(false)
        }
    }

    const handleEditSubmit = async (e: React.FormEvent) => {
        e.preventDefault()
        if (!editingInstrument || !musicProjectId) return

        const newQuantity = parseInt(editQuantity)
        if (isNaN(newQuantity) || newQuantity < 1) {
            alert(t('page.sets.editInstrument.invalidQuantity'))
            return
        }

        setIsUpdating(true)
        try {
            await api.patch(
                `/api/musician/projects/${musicProjectId}/instrument-sets/${setId}/instruments/${editingInstrument.id}/`,
                { quantity_for_set: newQuantity }
            )
            
            // Refresh instrument sets and instruments table to update available quantities
            await Promise.all([
                fetchInstrumentSets(musicProjectId),
                fetchInstruments(musicProjectId)
            ])
            
            setIsEditModalOpen(false)
            setEditingInstrument(null)
            setEditQuantity('')
        } catch (error) {
            console.error('Error updating instrument quantity:', error)
            alert(t('page.sets.editInstrument.error'))
        } finally {
            setIsUpdating(false)
        }
    }

    const handleCloseEditModal = () => {
        if (!isUpdating) {
            setIsEditModalOpen(false)
            setEditingInstrument(null)
            setEditQuantity('')
        }
    }

    // Icons
    const editIcon = (
        <svg viewBox="0 0 24 24" fill="none" width="20" height="20" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="inline align-middle">
            <path d="M16.474 5.408l2.118 2.12a2 2 0 0 1 0 2.828l-8.486 8.486a2 2 0 0 1-1.414.586H5v-3.692a2 2 0 0 1 .586-1.414l8.486-8.486a2 2 0 0 1 2.828 0z"></path>
        </svg>
    )
    const deleteIcon = (
        <svg viewBox="0 0 24 24" fill="none" width="20" height="20" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="inline align-middle">
            <path d="M3 6h18M9 6V4a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2m2 0v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6h14z"></path>
        </svg>
    )

    return (
        <>
            <Table
                headers={isOwner ? [...headers, t('page.sets.table.actions')] : headers}
                itemsPerPage={itemsPerPage}
                totalItems={totalCount}
                currentPage={currentPage}
                onPageChange={(page) => {
                    if (page >= 1 && page <= totalPages) {
                        setPage(setId, page)
                    }
                }}
            >
                {paginatedData.map((row) => {
                    const instrumentName = row.instrument_name
                    const instrumentQuantity = row.quantity
                    const instrumentPrice = parseFloat(row.price_per_instrument)
                    const translatedName = translateInstrument(row.instrument_name, instrumentName) || instrumentName

                    return (
                        <tr key={row.id} className="bg-white shadow-sm rounded-md">
                            <td className="p-4 border-b border-gray-200">{translatedName}</td>
                            <td className="p-4 border-b border-gray-200">{instrumentQuantity}</td>
                            <td className="p-4 border-b border-gray-200">${instrumentPrice.toFixed(2)}</td>
                            {isOwner && (
                                <td className="p-4 border-b border-gray-200 flex gap-2">
                                    <button
                                        className="text-blue-500 hover:bg-blue-50 rounded p-1 disabled:opacity-50"
                                        onClick={() => handleEdit(row)}
                                        type="button"
                                        disabled={isDeleting || isUpdating}
                                        title={t('page.sets.table.editTooltip')}
                                    >
                                        {editIcon}
                                    </button>
                                    <button
                                        className="text-red-500 hover:bg-red-50 rounded p-1 disabled:opacity-50"
                                        onClick={() => handleDelete(row.id, instrumentName)}
                                        type="button"
                                        disabled={isDeleting || isUpdating}
                                        title={t('page.sets.table.deleteTooltip')}
                                    >
                                        {deleteIcon}
                                    </button>
                                </td>
                            )}
                        </tr>
                    );
                })}
            </Table>

            {/* Edit Modal */}
            <Modals.InfoModal
                title={t('page.sets.editInstrument.title')}
                isOpen={isEditModalOpen}
                onClose={handleCloseEditModal}
            >
                <div className="space-y-4">
                    <div className="bg-gray-50 p-3 rounded-lg">
                        <p className="text-sm text-gray-600">
                            <strong>{t('page.sets.editInstrument.instrument')}:</strong> {editingInstrument?.instrument_name}
                        </p>
                        <p className="text-sm text-gray-600 mt-1">
                            <strong>{t('page.sets.editInstrument.currentQuantity')}:</strong> {editingInstrument?.quantity}
                        </p>
                    </div>

                    <form onSubmit={handleEditSubmit} className="space-y-4">
                        <Inputs.Text
                            label={t('page.sets.editInstrument.newQuantity')}
                            name="quantity"
                            type="number"
                            min={1}
                            value={editQuantity}
                            onChange={(e) => setEditQuantity((e as React.ChangeEvent<HTMLInputElement>).currentTarget.value)}
                            disabled={isUpdating}
                            required
                        />

                        {isUpdating && (
                            <div className="flex items-center justify-center gap-2 py-4">
                                <Spinner size="sm" />
                                <span>{t('page.sets.editInstrument.updating')}</span>
                            </div>
                        )}

                        <div className="flex justify-end gap-2 pt-2">
                            <button
                                type="button"
                                className="bg-gray-200 rounded px-4 py-2 disabled:opacity-50 disabled:cursor-not-allowed"
                                onClick={handleCloseEditModal}
                                disabled={isUpdating}
                            >
                                {t('page.sets.editInstrument.cancel')}
                            </button>
                            <button
                                type="submit"
                                className="bg-blue-500 text-white rounded px-4 py-2 disabled:bg-gray-400 disabled:cursor-not-allowed"
                                disabled={isUpdating}
                            >
                                {isUpdating ? t('page.sets.editInstrument.updating') : t('page.sets.editInstrument.save')}
                            </button>
                        </div>
                    </form>
                </div>
            </Modals.InfoModal>
        </>
    )
}

export default React.memo(InstrumentSetTable)