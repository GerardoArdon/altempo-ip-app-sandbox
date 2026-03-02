/* eslint-disable max-len */
import React from 'react'
import { useTranslation } from 'react-i18next'
import { Spinner } from '@/components'

interface SingleProps {
    singleId: number;
    singleTitle: string;
    albumTitle: string;
    isBottom: boolean;
    isDeleting: boolean;
    onDeleteSingle: () => void;
    onEditSingle: () => void;
}

const Single: React.FC<SingleProps> = ({ singleTitle, albumTitle, isBottom, isDeleting, onDeleteSingle, onEditSingle }) => {
    const { t } = useTranslation('common')
    const soundWaves = new Array(21).fill("")

    return (
        <div className="p-2 flex flex-row justify-between" style={{ borderBottom: isBottom ? "0px solid #e5e7eb " : "1px solid #e5e7eb " }}>

            <div className="flex flex-col">
                <h4 className="text-md">{singleTitle} <span className="text-gray-300 text-sm">de {albumTitle}</span></h4>
                <div className="flex flex-row items-center gap-2">
                    <div className="w-[20px] h-[20px] bg-violet-500 rounded-full text-white text-sm flex items-center justify-center">
                        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" className="ml-[1px]"
                            fill="currentColor" viewBox="0 0 24 24" >
                            <path d="M8 6.65v10.69c0 .64.76.99 1.24.56l6.11-5.35c.34-.3.34-.83 0-1.13L9.24 6.07C8.76 5.65 8 5.99 8 6.63Z"></path>
                        </svg>
                    </div>

                    <div className="flex flex-row gap-[1px]">
                        {soundWaves.map(() => {
                            return (<div className="w-[5px] h-[26px] bg-gray-200 rounded-lg"></div>)
                        })}
                    </div>

                    <button 
                        onClick={onEditSingle} 
                        className="rounded-full p-1 px-2 border border-gray-200 text-sm"
                        disabled={isDeleting}
                    >
                        {t('profile.editProfile.projectSection.musicCatalogue.singles.edit')}
                    </button>
                </div>
            </div>

            <button 
                onClick={onDeleteSingle} 
                className="text-red-500 disabled:opacity-50 flex items-center gap-2"
                disabled={isDeleting}
            >
                {isDeleting ? (
                    <>
                        <Spinner size="sm" />
                        {t('profile.editProfile.projectSection.musicCatalogue.singles.deleting')}
                    </>
                ) : (
                    t('profile.editProfile.projectSection.musicCatalogue.singles.delete')
                )}
            </button>
        </div>
    )
}

export default Single