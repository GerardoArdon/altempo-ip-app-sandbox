import React from 'react'
import { useTranslation } from 'react-i18next'
import { Inputs } from '@/components'

interface PersonalInfoSectionProps {
    values: {
        email?: string
        password?: string
        username: string
    }
    onChange: (field: string, value: any) => void
}

const SignInInformationSection: React.FC<PersonalInfoSectionProps> = ({ values, onChange }) => {
    const { t } = useTranslation('common')
    
    return (
        <div className="grid md:grid-cols-7 gap-6">
            <div className="col-span-3 p-4">
                <p className="text-sm mb-2 font-medium">{t('profile.editProfile.accountSection.signInInfo.title')}</p>
                <p className="text-sm text-gray-500 mb-2">{t('profile.editProfile.accountSection.signInInfo.description')}</p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 col-span-4 p-4">
                <Inputs.Text readOnly={true} label={t('profile.editProfile.accountSection.signInInfo.email')} name="email" value={values.email || ''} onChange={(e) => onChange('email', (e as React.ChangeEvent<HTMLInputElement>).currentTarget.value)} />
                <Inputs.Text readOnly={true} label="Contraseña" name="password" type="password" value="••••••••••" onChange={() => {}} />
            </div>
            <div className="col-span-7 px-4 -mt-2">
                <button className="text-sm text-main-500 hover:text-main-700 font-medium">
                    Deseo actualizar mi contraseña
                </button>
            </div>
        </div>
    )
}

export default SignInInformationSection
