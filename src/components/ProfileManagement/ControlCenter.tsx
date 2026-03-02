import { useAuthStore } from '@/store/authStore';
import { UserProfile } from '@/types';
import { MusicProject } from '@/types/musicProject.model';
import { isMusicProjectOwner } from '@/utils/profileUtils';
import React, { useRef, useEffect } from 'react';
import { NavLink } from 'react-router-dom';

// Import SVG icons
import CogIcon from '@/assets/icons/cog.svg?react';
import MessageQuestionMarkIcon from '@/assets/icons/message-question-mark.svg?react';
import { useTranslation } from 'react-i18next';

const LogoutIcon = () => (
    <svg width="22" height="22" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24"><path d="M16 17v1a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h7a2 2 0 0 1 2 2v1" /><path d="M7 12h14m-3-3 3 3-3 3" /></svg>
);

interface Profile {
    id: number;
    name: string;
    avatar?: string;
    type?: string;
}

interface ControlCenterProps {
    user: { name: string; avatar?: string; mainProject?: string };
    profiles: Profile[];
    currentMusicProject: MusicProject | null;
    onProfileSelect: (profileId: number) => void;
    onShowAllProfiles: () => void;
    onSettings: () => void;
    onSupport: () => void;
    onLogout: () => void;
    open: boolean;
    onClose: () => void;
}

const displayExtraInfo = (user: UserProfile, musicProjectType: string, musicProjectId: number, t: any) => {
    let extraInfo = '';

    switch (musicProjectType) {
        case 'GROUP':
            extraInfo = t('projectTypes.band');

            if (isMusicProjectOwner(user, musicProjectId)) {
                extraInfo += ` (${t('projectRoles.owner')})`;
            } else {
                extraInfo += ` (${t('projectRoles.collaborator')})`;
            }
            break;

        case 'INDIVIDUAL':
            extraInfo = t('projectTypes.personal');
            break;
    }
    return extraInfo;
}

const ControlCenter: React.FC<ControlCenterProps> = ({
    user,
    profiles,
    onProfileSelect,
    currentMusicProject,
    onShowAllProfiles,
    onSettings,
    onSupport,
    open,
    onClose
}) => {
    const ref = useRef<HTMLDivElement>(null);
    const { user: currUser } = useAuthStore();

    const { t } = useTranslation('functionality');

    useEffect(() => {
        if (!open) return;
        const handleClick = (e: MouseEvent) => {
            if (ref.current && !ref.current.contains(e.target as Node)) {
                onClose();
            }
        };
        document.addEventListener('mousedown', handleClick);
        return () => document.removeEventListener('mousedown', handleClick);
    }, [open, onClose]);

    if (!open) return null;
    return (
        <div
            ref={ref}
            //   On top of everything, of course...
            className="fixed z-[99999] bottom-20 left-32 bg-white rounded-2xl shadow-2xl p-5 w-[320px] border border-gray-100"
            style={{ minHeight: 340 }}
        >
            <div className="mb-4">
                <div className="font-semibold text-lg">{t('controlCenter.title')}</div>
                <div className="text-sm text-gray-500">{user.name}</div>
            </div>
            <div className="flex items-center justify-between gap-3 mb-2">
                <NavLink
                    to={`/profile`}
                    className="flex items-center gap-2 w-full"
                >
                    <img
                        src={currentMusicProject?.profile_image || 'https://ui-avatars.com/api/?name=' + encodeURIComponent(currentMusicProject?.name!)}
                        alt={currentMusicProject?.name}
                        className="w-12 h-12 rounded-full object-cover border"
                    />
                    <div className="flex justify-between w-full">
                        <div>
                            <div className="font-medium text-base leading-tight">{currentMusicProject?.name}</div>
                            <div className="text-xs text-gray-500">{displayExtraInfo(currUser!, currentMusicProject?.project_type?.name!, currentMusicProject?.id!, t)}</div>
                        </div>
                        <div>
                            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24"
                                fill="currentColor" viewBox="0 0 24 24" >
                                <path d="M6 13h8.09l-3.3 3.29 1.42 1.42 5.7-5.71-5.7-5.71-1.42 1.42 3.3 3.29H6z"></path>
                            </svg>
                        </div>
                    </div>
                </NavLink>
            </div>
            <hr className="my-3" />
            <div className="flex flex-col gap-2 mb-3">
                {profiles.slice(0, 3).map((p) => (
                    <button
                        key={p.id}
                        className="flex items-center gap-2 px-2 py-1 rounded hover:bg-gray-100 transition"
                        onClick={() => onProfileSelect(p.id)}
                    >
                        <img
                            src={p.avatar || 'https://ui-avatars.com/api/?name=' + encodeURIComponent(p.name)}
                            alt={p.name}
                            className="w-7 h-7 rounded-full object-cover border"
                        />
                        <div className="flex flex-col text-left">
                            <p className="text-sm font-medium">{p.name}</p>
                            <p className="text-xs text-gray-500">{displayExtraInfo(currUser!, p.type!, p.id, t)}</p>
                        </div>
                    </button>
                ))}
            </div>
            <button
                className="w-full border border-gray-300 rounded-full py-2 text-sm font-medium mb-3 hover:bg-gray-50"
                onClick={() => {
                    onShowAllProfiles();
                    onClose();
                }}
            >
                {t('controlCenter.viewAllProfiles')}
            </button>
            <button
                className="w-full bg-violet-600 hover:bg-violet-700 text-white rounded-full py-2 text-sm font-medium mb-3 transition-colors flex items-center justify-center gap-2"
                onClick={() => {
                    window.location.href = '/musician-profile-type?mode=create';
                    onClose();
                }}
            >
                <svg width="16" height="16" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M19 13h-6v6h-2v-6H5v-2h6V5h2v6h6v2z"/>
                </svg>
                {t('controlCenter.createNewProject')}
            </button>
            <hr className="my-3" />
            <div className="flex flex-col gap-1">
                <button className="flex items-center gap-2 py-2 px-2 rounded hover:bg-gray-100" onClick={onSettings}>
                    <span className="text-lg"><CogIcon width={22} height={22} /></span>
                    <span className="text-sm">{t('controlCenter.config')}</span>
                </button>
                <button className="flex items-center gap-2 py-2 px-2 rounded hover:bg-gray-100" onClick={onSupport}>
                    <span className="text-lg"><MessageQuestionMarkIcon width={22} height={22} /></span>
                    <span className="text-sm">{t('controlCenter.support')}</span>
                </button>
                <NavLink
                    to="/logout"
                    className="flex items-center gap-2 py-2 px-2 rounded hover:bg-gray-100"
                >
                    <span className="text-lg"><LogoutIcon /></span>
                    <span className="text-sm">{t('controlCenter.logout')}</span>
                </NavLink>
            </div>
        </div>
    );
};

export default ControlCenter;
