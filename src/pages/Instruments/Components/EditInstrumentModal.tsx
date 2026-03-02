import React, { useState, useEffect } from 'react'
import { useTranslation } from 'react-i18next'
import { api } from '@/services/apiService'
import { ProjectInstrument } from '@/types/musicProject.model'

interface EditInstrumentModalProps {
    isOpen: boolean
    onClose: () => void
    instrument: ProjectInstrument | null
    projectId: number
    onSuccess: () => void
}

const EditInstrumentModal: React.FC<EditInstrumentModalProps> = ({
    isOpen,
    onClose,
    instrument,
    projectId,
    onSuccess
}) => {
    const { t } = useTranslation('instruments')
    
    const [formData, setFormData] = useState({
        brand: '',
        model: '',
        quantity: 1,
        price_per_instrument: ''
    })
    const [isSubmitting, setIsSubmitting] = useState(false)
    const [error, setError] = useState<string | null>(null)

    useEffect(() => {
        if (instrument) {
            setFormData({
                brand: instrument.brand || '',
                model: instrument.model || '',
                quantity: instrument.quantity || 1,
                price_per_instrument: instrument.price_per_instrument || ''
            })
        }
    }, [instrument])

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const { name, value } = e.target
        setFormData(prev => ({
            ...prev,
            [name]: name === 'quantity' ? parseInt(value) || 1 : value
        }))
    }

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault()
        if (!instrument) return

        setIsSubmitting(true)
        setError(null)

        try {
            await api.patch(
                `/api/musician/projects/${projectId}/instruments/${instrument.id}/`,
                formData
            )
            onSuccess()
            onClose()
        } catch (err: any) {
            setError(err.response?.data?.message || t('page.instruments.edit.error'))
        } finally {
            setIsSubmitting(false)
        }
    }

    if (!isOpen || !instrument) return null

    return (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
            <div className="bg-white rounded-lg shadow-xl w-full max-w-md p-6">
                <div className="flex justify-between items-center mb-4">
                    <h2 className="text-xl font-bold text-gray-900">
                        {t('page.instruments.edit.title')}
                    </h2>
                    <button
                        onClick={onClose}
                        className="text-gray-400 hover:text-gray-600"
                        type="button"
                    >
                        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                        </svg>
                    </button>
                </div>

                {error && (
                    <div className="mb-4 p-3 bg-red-50 border border-red-200 rounded text-red-700 text-sm">
                        {error}
                    </div>
                )}

                <form onSubmit={handleSubmit}>
                    <div className="space-y-4">
                        <div>
                            <label htmlFor="brand" className="block text-sm font-medium text-gray-700 mb-1">
                                {t('page.instruments.edit.brand')}
                            </label>
                            <input
                                type="text"
                                id="brand"
                                name="brand"
                                value={formData.brand}
                                onChange={handleChange}
                                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                            />
                        </div>

                        <div>
                            <label htmlFor="model" className="block text-sm font-medium text-gray-700 mb-1">
                                {t('page.instruments.edit.model')}
                            </label>
                            <input
                                type="text"
                                id="model"
                                name="model"
                                value={formData.model}
                                onChange={handleChange}
                                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                            />
                        </div>

                        <div>
                            <label htmlFor="quantity" className="block text-sm font-medium text-gray-700 mb-1">
                                {t('page.instruments.edit.quantity')}
                            </label>
                            <input
                                type="number"
                                id="quantity"
                                name="quantity"
                                min="1"
                                value={formData.quantity}
                                onChange={handleChange}
                                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                                required
                            />
                        </div>

                        <div>
                            <label htmlFor="price_per_instrument" className="block text-sm font-medium text-gray-700 mb-1">
                                {t('page.instruments.edit.price')}
                            </label>
                            <input
                                type="text"
                                id="price_per_instrument"
                                name="price_per_instrument"
                                value={formData.price_per_instrument}
                                onChange={handleChange}
                                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                                placeholder="0.00"
                            />
                        </div>
                    </div>

                    <div className="flex justify-end gap-3 mt-6">
                        <button
                            type="button"
                            onClick={onClose}
                            className="px-4 py-2 border border-gray-300 rounded-md text-gray-700 hover:bg-gray-50"
                            disabled={isSubmitting}
                        >
                            {t('page.instruments.edit.cancel')}
                        </button>
                        <button
                            type="submit"
                            className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed"
                            disabled={isSubmitting}
                        >
                            {isSubmitting ? t('page.instruments.edit.saving') : t('page.instruments.edit.save')}
                        </button>
                    </div>
                </form>
            </div>
        </div>
    )
}

export default EditInstrumentModal
