import { Buttons } from '..'
import { useTranslation } from 'react-i18next'

const AvailabilityToggle = () => {
    const { t } = useTranslation('common')
    
    return (
        <div className="bg-gray-100 md:flex justify-between gap-5 p-3 rounded-xl w-full mb-6">
            <p>{t('dashboard.musician.availability.toggleDescription')}</p>
            <Buttons.ToggleButton defaultChecked={true} />
        </div>
    )
}

export default AvailabilityToggle