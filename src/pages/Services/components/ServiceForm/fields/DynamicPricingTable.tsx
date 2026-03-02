import React, { useState, useEffect } from 'react'
import { useTranslation } from 'react-i18next'
import AddIcon from '@assets/icons/add.svg?react'
import CloseIcon from '@assets/icons/close.svg?react'
import AlertIcon from '@assets/icons/alert.svg?react'
import { Number as NumberInput } from '@/components/Inputs'
import { Inputs } from '@/components'

export interface PricingInterval {
  id: string
  duration: number
  unit: 'hours' | 'minutes'
  price: number
  isBase?: boolean
}

interface DynamicPricingTableProps {
  initialPricing?: PricingInterval[]
  onChange?: (intervals: PricingInterval[]) => void
  className?: string
}

const DynamicPricingTable: React.FC<DynamicPricingTableProps> = ({
  initialPricing = [],
  onChange,
  className = ''
}) => {
  const { t } = useTranslation('services')
  const [intervals, setIntervals] = useState<PricingInterval[]>(() => {
    // Initialize with provided intervals or create empty array
    if (initialPricing && initialPricing.length > 0) {
      return initialPricing
    }
    
    // Create a default base interval if none provided
    return [{
      id: 'base',
      duration: 1,
      unit: 'hours',
      price: 0,
      isBase: true
    }]
  })

  const [warnings, setWarnings] = useState<Record<string, string>>({})

  const unitLabels = {
    hours: t('formV2.pricing.hours'),
    minutes: t('formV2.pricing.minutes')
  }

  // Notify parent of changes when intervals change
  useEffect(() => {
    onChange?.(intervals)
  }, [intervals, onChange])

  // Separate effect for validation - run validation logic directly
  useEffect(() => {
    const newWarnings: Record<string, string> = {}
    
    // Convert all intervals to minutes for comparison
    const sortedIntervals = [...intervals].sort((a, b) => {
      const aMinutes = a.unit === 'hours' ? a.duration * 60 : a.duration
      const bMinutes = b.unit === 'hours' ? b.duration * 60 : b.duration
      return aMinutes - bMinutes
    })

    for (let i = 1; i < sortedIntervals.length; i++) {
      const current = sortedIntervals[i]
      const previous = sortedIntervals[i - 1]
      
      const currentMinutes = current.unit === 'hours' ? current.duration * 60 : current.duration
      const previousMinutes = previous.unit === 'hours' ? previous.duration * 60 : previous.duration
      const currentPricePerMinute = current.price / currentMinutes
      const previousPricePerMinute = previous.price / previousMinutes

      if (current.price > 0 && previous.price > 0 && currentPricePerMinute < previousPricePerMinute / 2) {
        const currentLabel = `${current.duration} ${unitLabels[current.unit].toLowerCase()}`
        // remove the plural for the unit
        const previousLabel = `${previous.duration} ${previous.duration === 1 ? unitLabels[previous.unit].substring(0, unitLabels[previous.unit].length - 1).toLowerCase() : unitLabels[previous.unit].toLowerCase()}`
        newWarnings[current.id] = t('formV2.pricing.lowerPriceWarning', { current: currentLabel, previous: previousLabel })
      }
    }

    setWarnings(newWarnings)
  }, [intervals])

  const addInterval = () => {
    const maxDuration = Math.max(...intervals.map(i => 
      i.unit === 'hours' ? i.duration : Math.ceil(i.duration / 60)
    ))
    const basePrice = intervals.find(i => i.isBase)?.price || 0
    const suggestedDuration = maxDuration + 1
    const suggestedPrice = basePrice * suggestedDuration

    const newInterval: PricingInterval = {
      id: `interval_${Date.now()}`,
      duration: suggestedDuration,
      unit: 'hours',
      price: suggestedPrice,
      isBase: false
    }

    setIntervals([...intervals, newInterval])
  }

  const removeInterval = (id: string) => {
    setIntervals(intervals.filter(interval => interval.id !== id))
  }

  const updateInterval = (id: string, field: keyof PricingInterval, value: any) => {
    setIntervals(intervals.map(interval => 
      interval.id === id ? { ...interval, [field]: value } : interval
    ))
  }

  const hasDuplicateDurations = () => {
    const durations = intervals.map(i => {
      const minutes = i.unit === 'hours' ? i.duration * 60 : i.duration
      return minutes
    })
    return durations.length !== new Set(durations).size
  }

  const formatDurationForPreview = (interval: PricingInterval) => {
    if (interval.unit === 'hours') {
      return interval.duration === 1 ? `1 ${t('formV2.pricing.hour')}` : `${interval.duration} ${t('formV2.pricing.hours_plural')}`
    } else {
      return interval.duration === 1 ? `1 ${t('formV2.pricing.minute')}` : `${interval.duration} ${t('formV2.pricing.minutes_plural')}`
    }
  }

  const sortedPreviewIntervals = [...intervals].sort((a, b) => {
    const aMinutes = a.unit === 'hours' ? a.duration * 60 : a.duration
    const bMinutes = b.unit === 'hours' ? b.duration * 60 : b.duration
    return aMinutes - bMinutes
  })

  return (
    <div className={`space-y-6 ${className}`}>
      {/* Instructions */}
      <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
        <p className="text-sm text-blue-800">
          {t('formV2.pricing.instructions')}
        </p>
      </div>

      {/* Pricing Table */}
      <div className="space-y-4">
        <h5 className="text-md font-medium text-gray-900">{t('formV2.pricing.pricingTable')}</h5>
        
        <div className="border border-gray-200 rounded-lg overflow-visible">
          {/* Table Header */}
          <div className="bg-gray-50 px-4 py-3 border-b border-gray-200">
            <div className="grid grid-cols-12 gap-4 text-sm font-medium text-gray-700">
              <div className="col-span-3">{t('formV2.pricing.duration')}</div>
              <div className="col-span-2">{t('formV2.pricing.unit')}</div>
              <div className="col-span-4">{t('formV2.pricing.totalPrice')}</div>
              <div className="col-span-2">{t('formV2.pricing.actions')}</div>
              <div className="col-span-1"></div>
            </div>
          </div>

          {/* Table Body */}
          <div className="divide-y divide-gray-200">
            {intervals.map((interval) => (
              <div key={interval.id} className="px-4 py-4 transition-all duration-200 ease-in-out relative" style={{ zIndex: intervals.length - intervals.findIndex(i => i.id === interval.id) + 100 }}>
                <div className="grid grid-cols-12 gap-4 items-start">
                  {/* Duration Input */}
                  <div className="col-span-3">
                    <NumberInput
                      value={interval.duration}
                      onChange={(value) => updateInterval(interval.id, 'duration', Math.max(1, Math.round(value)))}
                      min={1}
                      decimals={0}
                      className="text-sm"
                    />
                  </div>

                  {/* Unit Select */}
                  <div className="col-span-2 relative z-50">
                    <Inputs.Select
                      options={[{ value: 'hours', label: t('formV2.pricing.hours') }, { value: 'minutes', label: t('formV2.pricing.minutes') }]}
                      onSelectChange={(value) => updateInterval(interval.id, 'unit', value.value)}
                      selectedValue={{ value: interval.unit, label: unitLabels[interval.unit] }}
                      label={t('formV2.pricing.unit')}
                      className="relative z-50"
                    />
                  </div>

                  {/* Price Input */}
                  <div className="col-span-4">
                    <div className="relative">
                      <span className="absolute left-3 top-1/2 transform -translate-y-1/2 text-sm text-gray-500 z-10">
                        $
                      </span>
                      <div className="pl-8">
                        <NumberInput
                          value={interval.price}
                          onChange={(value) => updateInterval(interval.id, 'price', Math.max(0, value))}
                          min={0}
                          decimals={2}
                          className="text-sm"
                        />
                      </div>
                    </div>
                  </div>

                  {/* Actions */}
                  <div className="col-span-2">
                    {interval.isBase ? (
                      <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-blue-100 text-blue-800">
                        {t('formV2.pricing.base')}
                      </span>
                    ) : (
                      <button
                        onClick={() => removeInterval(interval.id)}
                        className="inline-flex items-center justify-center w-8 h-8 rounded-md text-gray-400 hover:text-red-600 hover:bg-red-50 transition-colors duration-200"
                        title={t('formV2.pricing.deleteInterval')}
                      >
                        <CloseIcon className="w-4 h-4" />
                      </button>
                    )}
                  </div>

                  {/* Warning Icon */}
                  <div className="col-span-1">
                    {warnings[interval.id] && (
                      <div className="relative group">
                        <AlertIcon className="w-4 h-4 text-yellow-500" />
                        <div className="absolute z-10 invisible group-hover:visible opacity-0 group-hover:opacity-100 transition-opacity duration-200 bottom-full left-1/2 transform -translate-x-1/2 mb-2 px-3 py-2 text-xs text-white bg-gray-900 rounded-lg whitespace-nowrap">
                          {warnings[interval.id]}
                          <div className="absolute top-full left-1/2 transform -translate-x-1/2 border-4 border-transparent border-t-gray-900"></div>
                        </div>
                      </div>
                    )}
                  </div>
                </div>

                {/* Warning Message */}
                {warnings[interval.id] && (
                  <div className="mt-2 p-2 bg-yellow-50 border border-yellow-200 rounded-md">
                    <div className="flex items-start">
                      <AlertIcon className="w-4 h-4 text-yellow-500 mt-0.5 mr-2 flex-shrink-0" />
                      <p className="text-sm text-yellow-800">{warnings[interval.id]}</p>
                    </div>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Validation Errors */}
        {hasDuplicateDurations() && (
          <div className="p-3 bg-red-50 border border-red-200 rounded-md">
            <div className="flex items-start">
              <AlertIcon className="w-4 h-4 text-red-500 mt-0.5 mr-2 flex-shrink-0" />
              <p className="text-sm text-red-800">
                {t('formV2.pricing.duplicateDurationsError')}
              </p>
            </div>
          </div>
        )}

        {/* Add Interval Button */}
        <button
          onClick={addInterval}
          className="inline-flex items-center px-4 py-2 border border-gray-300 rounded-md text-sm font-medium text-gray-700 bg-white hover:bg-gray-50 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors duration-200"
        >
          <AddIcon className="w-4 h-4 mr-2" />
          {t('formV2.pricing.addInterval')}
        </button>
      </div>

      {/* Preview Section */}
      <div className="space-y-3">
        <h5 className="text-md font-medium text-gray-900">{t('formV2.pricing.pricePreview')}</h5>
        <div className="bg-gray-50 border border-gray-200 rounded-lg p-4">
          {sortedPreviewIntervals.filter(i => i.price > 0).length === 0 ? (
            <p className="text-sm text-gray-500 italic">
              {t('formV2.pricing.addPricesToPreview')}
            </p>
          ) : (
            <div className="space-y-2">
              {sortedPreviewIntervals
                .filter(interval => interval.price > 0)
                .map((interval) => (
                  <div key={interval.id} className="flex justify-between items-center">
                    <span className="text-sm text-gray-700">
                      {formatDurationForPreview(interval)}
                    </span>
                    <span className="text-sm font-medium text-gray-900">
                      ${Number(interval.price).toFixed(2)}
                    </span>
                  </div>
                ))}
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

export default DynamicPricingTable
