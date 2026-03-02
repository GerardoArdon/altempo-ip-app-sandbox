import { Table } from '@/components'
import React from 'react'
import { api } from '@/services/apiService'
import { useAuthStore } from '@/store/authStore'
import { useMembersStore } from '../store/useMembersStore'
import { ProjectMember } from '@/types/musicProject.model'
import { isMusicProjectOwner } from '@/utils/profileUtils'

interface MembersTableProps {
    headers: string[]
    data: ProjectMember[]
    totalCount: number
    itemsPerPage?: number
    onRefresh?: () => void
};

const MembersTable: React.FC<MembersTableProps> = ({ 
    headers, 
    data, 
    totalCount, 
    itemsPerPage = 10, 
    onRefresh 
}) => {
    const currentPage = useMembersStore((state) => state.currentPage)
    const setPage = useMembersStore((state) => state.setPage)

    const { user, musicProjectId } = useAuthStore()

    const totalPages = Math.ceil(totalCount / itemsPerPage)
    const paginatedData = data.slice(
        (currentPage - 1) * itemsPerPage,
        currentPage * itemsPerPage
    )

    const projectId = user?.music_project?.find((p: any) => p.id === musicProjectId)?.id

    return (
        <Table 
            headers={headers}
            totalItems={totalCount}
            itemsPerPage={itemsPerPage}
            currentPage={currentPage}
            onPageChange={(page) => {
                if (page >= 1 && page <= totalPages) {
                    setPage(page)
                }
            }}
        >
            {paginatedData.map((member) => {
                // Boxicons SVGs (edit, trash)
                // const editIcon = (
                //     <svg viewBox="0 0 24 24" fill="none" width="20" height="20" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="inline align-middle">
                //         <path d="M16.474 5.408l2.118 2.12a2 2 0 0 1 0 2.828l-8.486 8.486a2 2 0 0 1-1.414.586H5v-3.692a2 2 0 0 1 .586-1.414l8.486-8.486a2 2 0 0 1 2.828 0z"></path>
                //     </svg>
                // );
                const deleteIcon = (
                    <svg viewBox="0 0 24 24" fill="none" width="20" height="20" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="inline align-middle">
                        <path d="M3 6h18M9 6V4a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2m2 0v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6h14z"></path>
                    </svg>
                );

                const handleDelete = async () => {
                    if (!projectId || !member.id) return;
                    if (!window.confirm('¿Estás seguro de que deseas remover este miembro del grupo?')) return;
                    try {
                        await api.delete(`/api/musician/projects/${projectId}/members/${member.id}/`);
                        // Refresh the members list
                        if (onRefresh) onRefresh();
                    } catch (err) {
                        alert('Error al remover el miembro.');
                        
                    }
                };

                // const handleEdit = () => {
                //     // TODO: Open edit modal with member data
                //     alert('Funcionalidad de edición próximamente.');
                // };

                return (
                    <tr key={member.id || Math.random()} className="bg-white shadow-sm rounded-md">
                        <td className="p-4 border-b border-gray-200">
                            <div className="flex items-center space-x-3">
                                <div className="w-8 h-8 bg-gray-300 rounded-full flex items-center justify-center">
                                    <span className="text-sm font-semibold text-gray-600">
                                        {member.name ? member.name[0].toUpperCase() : '?'}
                                    </span>
                                </div>
                                <span>{member.name || 'Sin nombre'}</span>
                            </div>
                        </td>
                        <td className="p-4 border-b border-gray-200">{member.email || 'Sin email'}</td>
                        <td className="p-4 border-b border-gray-200">
                            <span className="bg-green-100 text-green-800 text-xs font-medium px-2.5 py-0.5 rounded">
                                {member.role || 'Miembro'}
                            </span>
                        </td>
                        {
                            isMusicProjectOwner(user!, projectId!) && (
                                <td className="p-4 border-b border-gray-200 flex gap-2">
                                    <button
                                        className="text-red-500 hover:bg-red-50 rounded p-1"
                                        onClick={handleDelete}
                                        type="button"
                                        title="Remover miembro"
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
    )
}

export default MembersTable
