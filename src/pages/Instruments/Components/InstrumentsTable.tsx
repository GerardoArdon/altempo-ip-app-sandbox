import { Table } from '@/components'
import React, { useState, useMemo } from 'react'
import { api } from '@/services/apiService'
import { useAuthStore } from '@/store/authStore'
import { useInstrumentsStore } from '../store/useInstrumentStore'
import { ProjectInstrument } from '@/types/musicProject.model'
import { isMusicProjectOwner } from '@/utils/profileUtils'
import { useTranslation } from 'react-i18next'
import { useInstrumentTranslation } from '../constants/instrumentConstants'
import EditInstrumentModal from './EditInstrumentModal'

interface InstrumentsTableProps {
    headers: string[]
    data: ProjectInstrument[]
    totalCount: number
    itemsPerPage?: number
};

const InstrumentsTable: React.FC<InstrumentsTableProps> = ({ headers, data, totalCount, itemsPerPage = 10 }) => {
    const { t } = useTranslation('instruments');
    const translateInstrument = useInstrumentTranslation();
    const currentPage = useInstrumentsStore((state) => state.currentPage)
    const setPage = useInstrumentsStore((state) => state.setPage)
    const fetchInstruments = useInstrumentsStore((state) => state.fetchInstruments)
    const instrumentSets = useInstrumentsStore((state) => state.instrumentSets)

    const musicProjectId = useAuthStore((state) => state.musicProjectId)
    const [editingInstrument, setEditingInstrument] = useState<ProjectInstrument | null>(null)
    const [isEditModalOpen, setIsEditModalOpen] = useState(false)

    const totalPages = Math.ceil(totalCount / itemsPerPage)
    
    // Calculate available quantity for an instrument
    const getAvailableQuantity = useMemo(() => {
        return (instrumentId: number, instrumentName: string, brand?: string, model?: string) => {
            const instrument = data.find(inst => inst.id === instrumentId);
            if (!instrument) return 0;

            // Calculate total quantity used across all instrument sets by matching name, brand, and model
            const usedQuantity = instrumentSets.reduce((total, set) => {
                const matchingInstruments = set.instruments?.filter(item => {
                    // Match by name/description
                    return item.instrument_name === instrumentName ||
                           item.instrument_name.includes(brand || '') ||
                           item.instrument_name.includes(model || '');
                }) || [];
                
                const setTotal = matchingInstruments.reduce((sum, item) => sum + item.quantity, 0);
                return total + setTotal;
            }, 0);

            return instrument.quantity - usedQuantity;
        };
    }, [data, instrumentSets]);
    
    const handleEditSuccess = () => {
        if (musicProjectId) {
            fetchInstruments(musicProjectId);
        }
    };
    
    // Map instrument type IDs to their translation keys
    const getInstrumentTypeKey = (typeId: number): string => {
        const typeMap: Record<number, string> = {
            3: 'musical_instruments',
            4: 'amplify_and_sound',
            5: 'illumination',
            6: 'video_and_screens',
            7: 'scenario_and_structure',
            8: 'energy_and_cables',
            9: 'scenography',
            10: 'production_and_logistics',
            11: 'communication_and_control',
            12: 'ambiance_and_visuals',
            13: 'streaming_and_recording',
            14: 'security',
            15: 'transportation_and_storage'
        }
        return typeMap[typeId] || 'musical_instruments'
    }
    
    return (
        <>
            {/* Render table with less properties, as the only responsible for this equipment is the individual musician. */}
            <Table headers={headers}
                totalItems={totalCount}
                itemsPerPage={itemsPerPage}
                currentPage={currentPage}
                onPageChange={(page) => {
                    if (page >= 1 && page <= totalPages) {
                        setPage(page)
                    }
                }}
            >

                {data.map((row) => {
                // Get project ID from row or from user context
                const { user } = useAuthStore.getState();
                const projectId = user?.music_project?.find((p: any) => p.instruments?.some((i: any) => i.id === row.id))?.id || user?.music_project?.find((p: any) => p.id === musicProjectId)?.id;

                // Boxicons SVGs (edit, trash)
                const editIcon = (
                    <svg viewBox="0 0 24 24" fill="none" width="20" height="20" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="inline align-middle"><path d="M16.474 5.408l2.118 2.12a2 2 0 0 1 0 2.828l-8.486 8.486a2 2 0 0 1-1.414.586H5v-3.692a2 2 0 0 1 .586-1.414l8.486-8.486a2 2 0 0 1 2.828 0z"></path></svg>
                );
                const deleteIcon = (
                    <svg viewBox="0 0 24 24" fill="none" width="20" height="20" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="inline align-middle"><path d="M3 6h18M9 6V4a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2m2 0v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6h14z"></path></svg>
                );

                const handleDelete = async () => {
                    if (!projectId) return;
                    if (!window.confirm(t('page.instruments.delete.confirm'))) return;
                    try {
                        await api.delete(`/api/musician/projects/${projectId}/instruments/${row.id}/`);
                        // Optionally, trigger a refresh (parent should refetch or update store)
                        window.location.reload(); // quick/dirty refresh; ideally, update store
                    } catch (err) {
                        alert(t('page.instruments.delete.error'));
                        
                    }
                };

                const handleEdit = () => {
                    setEditingInstrument(row);
                    setIsEditModalOpen(true);
                };

                return (
                    <tr key={row.id} className="bg-white shadow-sm rounded-md">
                        <td className="p-4 border-b border-gray-200">{translateInstrument(row.instrument.name, row.instrument.description)}</td>
                        <td className="p-4 border-b border-gray-200">
                            {t(`types.${getInstrumentTypeKey(row.instrument.type)}`)}
                        </td>
                        <td className="p-4 border-b border-gray-200">{row.brand || 'N/A'}</td>
                        <td className="p-4 border-b border-gray-200">{row.model || 'N/A'}</td>
                        <td className="p-4 border-b border-gray-200">
                            <span className="font-semibold text-teal-600">
                                {getAvailableQuantity(row.id, row.instrument.description, row.brand, row.model)}
                            </span>
                            <span className="text-gray-500"> / {row.quantity}</span>
                        </td>
                        {
                            isMusicProjectOwner(user!, projectId!) && (
                                <td className="p-4 border-b border-gray-200 flex gap-2">
                                    <button
                                        className="text-blue-500 hover:bg-blue-50 rounded p-1"
                                        onClick={handleEdit}
                                        type="button"
                                    >
                                        {editIcon}
                                    </button>
                                    <button
                                        className="text-red-500 hover:bg-red-50 rounded p-1"
                                        onClick={handleDelete}
                                        type="button"
                                    >
                                        {deleteIcon}
                                    </button>
                                </td>
                            )
                        }
                    </tr>
                );
            })}

            </Table>

            <EditInstrumentModal
                isOpen={isEditModalOpen}
                onClose={() => {
                    setIsEditModalOpen(false);
                    setEditingInstrument(null);
                }}
                instrument={editingInstrument}
                projectId={musicProjectId!}
                onSuccess={handleEditSuccess}
            />
        </>
    )
}

export default React.memo(InstrumentsTable)