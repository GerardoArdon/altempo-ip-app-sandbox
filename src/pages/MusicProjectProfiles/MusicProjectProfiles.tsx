import { useAuthStore } from '@/store/authStore';
import { useNavigate } from 'react-router-dom';
import { MusicProject } from '@/types/musicProject.model';
import { UserProfile } from '@/types';
import { isMusicProjectOwner } from '@/utils/profileUtils';

const displayExtraInfo = (user: UserProfile, musicProject: MusicProject) => {
    let extraInfo = '';

    switch (musicProject.project_type?.name) {
        case 'GROUP':
            extraInfo = "Proyecto Grupal"

            if (isMusicProjectOwner(user, musicProject.id)) {
                extraInfo += ' (Propietario)';
            } else {
                extraInfo += ' (Colaborador)';
            }
            break;

        case 'INDIVIDUAL':
            extraInfo = 'Proyecto Individual';
            break;
            
        default:
            extraInfo = musicProject.project_type?.display_name || 'Proyecto';
            break;
    }
    return extraInfo;
}

const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('es-ES', {
        year: 'numeric',
        month: 'long',
        day: 'numeric'
    });
};

const MusicProjectProfiles = () => {
    const { user, setMusicProjectId, musicProjectId } = useAuthStore();
    const navigate = useNavigate();

    const musicProjects = user?.music_project || [];

    const handleSwitchProject = (projectId: number) => {
        setMusicProjectId(projectId);
        navigate('/music');
    };

    const handleGoBack = () => {
        navigate(-1);
    };

    return (
        <div className="min-h-screen bg-gray-50 py-8">
            <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
                {/* Header */}
                <div className="mb-8">
                    <button
                        onClick={handleGoBack}
                        className="flex items-center gap-2 text-gray-600 hover:text-gray-800 mb-4 transition-colors"
                    >
                        <svg width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                            <path d="M19 12H5m7-7-7 7 7 7" />
                        </svg>
                        Volver
                    </button>
                    <h1 className="text-3xl font-bold text-gray-900">Todos los Perfiles</h1>
                    <p className="text-gray-600 mt-2">
                        Gestiona y cambia entre tus proyectos musicales
                    </p>
                </div>

                {/* Projects Grid */}
                {musicProjects.length === 0 ? (
                    <div className="text-center py-12">
                        <div className="w-24 h-24 mx-auto mb-4 bg-gray-200 rounded-full flex items-center justify-center">
                            <svg width="32" height="32" fill="currentColor" viewBox="0 0 24 24" className="text-gray-400">
                                <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z"/>
                            </svg>
                        </div>
                        <h3 className="text-lg font-medium text-gray-900 mb-2">No hay proyectos disponibles</h3>
                        <p className="text-gray-500">Aún no tienes proyectos musicales creados.</p>
                    </div>
                ) : (
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {musicProjects.map((project) => (
                            <div
                                key={project.id}
                                className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden hover:shadow-md transition-shadow h-full flex flex-col"
                            >
                                {/* Project Cover/Avatar */}
                                <div className="aspect-video bg-gradient-to-br from-cyan-400 to-violet-700 relative flex-shrink-0">
                                    {project.cover_image ? (
                                        <img
                                            src={project.cover_image}
                                            alt={project.name}
                                            className="w-full h-full object-cover"
                                        />
                                    ) : (
                                        <div className="w-full h-full flex items-center justify-center">
                                            <img
                                                src={project.profile_image || `https://ui-avatars.com/api/?name=${encodeURIComponent(project.name)}&size=120&background=random`}
                                                alt={project.name}
                                                className="w-20 h-20 rounded-full object-cover border-4 border-white shadow-lg"
                                            />
                                        </div>
                                    )}
                                </div>

                                {/* Project Info */}
                                <div className="p-6 flex flex-col flex-grow">
                                    <div className="mb-4 flex-grow">
                                        <h3 className="text-xl font-semibold text-gray-900 mb-1">
                                            {project.name}
                                        </h3>
                                        <p className="text-sm text-gray-600 mb-2">
                                            {displayExtraInfo(user!, project)}
                                        </p>
                                        {project.description && (
                                            <p className="text-sm text-gray-500 line-clamp-2">
                                                {project.description}
                                            </p>
                                        )}
                                    </div>

                                    {/* Project Details */}
                                    <div className="space-y-2 mb-6">
                                        <div className="flex items-center justify-between text-sm">
                                            <span className="text-gray-500">Fecha de creación:</span>
                                            <span className="text-gray-700 font-medium">
                                                {formatDate(project.created_at)}
                                            </span>
                                        </div>
                                        
                                        {project.music_genre_tags?.length > 0 && (
                                            <div className="flex items-start justify-between text-sm">
                                                <span className="text-gray-500">Géneros:</span>
                                                <div className="flex flex-wrap gap-1 max-w-[60%]">
                                                    {project.music_genre_tags.slice(0, 2).map((genre) => (
                                                        <span
                                                            key={genre.id}
                                                            className="inline-block px-2 py-1 text-xs bg-blue-100 text-blue-800 rounded-full"
                                                        >
                                                            {genre.name}
                                                        </span>
                                                    ))}
                                                    {project.music_genre_tags.length > 2 && (
                                                        <span className="inline-block px-2 py-1 text-xs bg-gray-100 text-gray-600 rounded-full">
                                                            +{project.music_genre_tags.length - 2}
                                                        </span>
                                                    )}
                                                </div>
                                            </div>
                                        )}

                                        {project.members?.length > 0 && (
                                            <div className="flex items-center justify-between text-sm">
                                                <span className="text-gray-500">Miembros:</span>
                                                <span className="text-gray-700 font-medium">
                                                    {project.members.length} {project.members.length === 1 ? 'miembro' : 'miembros'}
                                                </span>
                                            </div>
                                        )}
                                    </div>

                                    {/* Switch Button - Always at bottom */}
                                    <div className="mt-auto">
                                        {project.id === musicProjectId ? (
                                            <div className="w-full border-2 border-violet-500 text-violet-700 font-medium py-3 px-4 rounded-lg flex items-center justify-center gap-2">
                                                <svg width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                                                    <path d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                                                </svg>
                                                Proyecto Actual
                                            </div>
                                        ) : (
                                            <button
                                                onClick={() => handleSwitchProject(project.id)}
                                                className="w-full bg-violet-600 hover:bg-violet-700 text-white font-medium py-3 px-4 rounded-lg transition-colors flex items-center justify-center gap-2"
                                            >
                                                <svg width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                                                    <path d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                                                </svg>
                                                Cambiar a este proyecto
                                            </button>
                                        )}
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                )}
            </div>
        </div>
    );
};

export default MusicProjectProfiles;