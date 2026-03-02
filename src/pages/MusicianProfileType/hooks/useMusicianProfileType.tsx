import { useState } from 'react'
import { useAuthStore } from '@/store/authStore'
import { api } from '@/services/apiService'
import { MusicProject } from '@/types/musicProject.model'

const useMusicianProfileType = () => {
    const { user, setUser, selectedServices, clearSelectedServices } = useAuthStore()
    const [isLoading, setIsLoading] = useState(false)
    const [error, setError] = useState<string | null>(null)
    const [isDone, setIsDone] = useState(false)
    const [createdProject, setCreatedProject] = useState<MusicProject | null>(null);

    const handleProfileTypeSelection = async (
        profileTypeId: number, // 1 - Individual; 2 - Group
        projectName?: string,  // Optional project name for existing users creating new projects
        services?: number[]    // Optional services array for new project creation
    ) => {
        if (!user) {
            setError('User not found')
            return
        }

        setIsLoading(true);
        setError(null);

        try {
            // Prepare the request payload with selected services
            const payload: { 
                music_project_type_id: number; 
                services?: number[];
                music_project_name?: string;
            } = {
                music_project_type_id: profileTypeId
            }

            // Include project name if provided (for existing users creating new projects)
            if (projectName) {
                payload.music_project_name = projectName
            }

            // Include selected services if any were provided OR selected during onboarding
            const servicesToUse = services || selectedServices;
            if (servicesToUse && servicesToUse.length > 0) {
                payload.services = servicesToUse
            }

            

            // send an API call to the create music project endpoint    
            const res = await api.post<MusicProject>('/music-project/', payload)

            if (res && res.data) {
                // For existing users, add to existing projects; for new users, set as first project
                const existingProjects = user.music_project || []
                const updatedProjects = [...existingProjects, res.data]
                
                setUser({ ...user, music_project: updatedProjects })
                // Store the created project for potential navigation
                setCreatedProject(res.data)
                // Clear the selected services from store since they've been submitted
                clearSelectedServices()
                setIsDone(true)
            } else {
                throw new Error('Failed to update profile type')
            }
        } catch (err: any) {
            setError(err.message || 'An error occurred while updating profile type')
        } finally {
            setIsLoading(false)
        }
    }

    return {
        isLoading,
        error,
        isDone,
        createdProject,
        handleProfileTypeSelection
    }
}

export default useMusicianProfileType
