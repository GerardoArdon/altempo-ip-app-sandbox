import React from 'react'
import { useTranslation } from 'react-i18next'
import Albums from './Albums'
import Singles from './Singles'
import MusicVideos from './MusicVideos'

interface MusicCatalogueSectionProps {
    values: {
        music_catalogue: any[]
        singles: any[]
    }
    onChange: (field: string, value: any) => void
}

const MusicCatalogueSection: React.FC<MusicCatalogueSectionProps> = ({ values }) => {
    const { t } = useTranslation('common')
    
    return (
        <div className="grid md:grid-cols-7 gap-6">
            <div className="col-span-3 p-4">
                <p className="text-sm mb-2 font-medium">{t('profile.editProfile.projectSection.musicCatalogue.title')}</p>
                <p className="text-sm text-gray-500 mb-2">{t('profile.editProfile.projectSection.musicCatalogue.description')}</p>
            </div>

            <div className="flex flex-col md:grid-cols-2 gap-4 col-span-4 p-4">
                <Albums type={"Album"} albums={values.music_catalogue.filter(item => item.type === 'ALBUM')} />
                <Singles singles={values.singles} albums={values.music_catalogue.filter(item => item.type === 'ALBUM')} />
                <Albums type={"EP"} albums={values.music_catalogue.filter(item => item.type === 'EP')} />
                <MusicVideos />
            </div>

        </div>
    )
}

export default MusicCatalogueSection