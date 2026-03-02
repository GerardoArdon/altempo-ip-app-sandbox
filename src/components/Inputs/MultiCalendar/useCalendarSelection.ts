import { useState, useCallback } from 'react'

export type Modality = 'on_site' | 'virtual'

export interface DateScheduleEntry {
  date: string // YYYY-MM-DD format
  modality: Modality
}

export interface ModalityDates {
  on_site: Date[]
  virtual: Date[]
}

export interface CalendarSelectionHook {
  selectedDates: ModalityDates
  initialDates: ModalityDates // Track initially loaded dates
  currentModality: Modality
  setCurrentModality: (modality: Modality) => void
  addDate: (date: Date, modality?: Modality) => void
  removeDate: (date: Date, modality?: Modality) => void
  toggleDate: (date: Date, modality?: Modality) => void
  setDates: (dates: Date[], modality?: Modality) => void
  addDateRange: (startDate: Date, endDate: Date, modality?: Modality) => void
  clearDates: (modality?: Modality) => void
  clearAllDates: () => void
  isDateSelected: (date: Date, modality?: Modality) => boolean
  isDateSelectedInBothModalities: (date: Date) => boolean
  isDateSelectedInAnyModality: (date: Date) => boolean
  getDateModalities: (date: Date) => Modality[]
  getFormattedDates: (modality?: Modality) => string[]
  getSelectedCount: (modality?: Modality) => number
  getTotalSelectedCount: () => number
  getCurrentModalityDates: () => Date[]
  getApiPayload: () => DateScheduleEntry[]
  loadFromApiData: (dayScheduleData: DateScheduleEntry[]) => void
}

export const useCalendarSelection = (initialDates?: ModalityDates): CalendarSelectionHook => {
  const [selectedDates, setSelectedDates] = useState<ModalityDates>(
    initialDates || { on_site: [], virtual: [] }
  )
  const [initialLoadedDates, setInitialLoadedDates] = useState<ModalityDates>(
    { on_site: [], virtual: [] }
  )
  const [currentModality, setCurrentModality] = useState<Modality>('on_site')

  const addDate = useCallback((date: Date, modality?: Modality) => {
    const targetModality = modality || currentModality
    setSelectedDates(prev => {
      const modalityDates = prev[targetModality]
      const isAlreadySelected = modalityDates.some(d => d.getTime() === date.getTime())
      
      if (isAlreadySelected) return prev
      
      return {
        ...prev,
        [targetModality]: [...modalityDates, date]
      }
    })
  }, [currentModality])

  const removeDate = useCallback((date: Date, modality?: Modality) => {
    const targetModality = modality || currentModality
    setSelectedDates(prev => ({
      ...prev,
      [targetModality]: prev[targetModality].filter(d => d.getTime() !== date.getTime())
    }))
  }, [currentModality])

  const toggleDate = useCallback((date: Date, modality?: Modality) => {
    const targetModality = modality || currentModality
    setSelectedDates(prev => {
      const modalityDates = prev[targetModality]
      const isSelected = modalityDates.some(d => d.getTime() === date.getTime())
      
      // Allow overlapping modalities - don't remove from other modality
      return {
        ...prev,
        [targetModality]: isSelected 
          ? modalityDates.filter(d => d.getTime() !== date.getTime())
          : [...modalityDates, date]
      }
    })
  }, [currentModality])

  const setDates = useCallback((dates: Date[], modality?: Modality) => {
    const targetModality = modality || currentModality
    setSelectedDates(prev => ({
      ...prev,
      [targetModality]: dates
    }))
  }, [currentModality])

  const addDateRange = useCallback((startDate: Date, endDate: Date, modality?: Modality) => {
    const targetModality = modality || currentModality
    const start = new Date(startDate)
    const end = new Date(endDate)
    
    // Ensure start is before end
    const [earlierDate, laterDate] = start <= end ? [start, end] : [end, start]
    
    // Generate all dates in the range
    const datesInRange: Date[] = []
    const currentDate = new Date(earlierDate)
    
    while (currentDate <= laterDate) {
      datesInRange.push(new Date(currentDate))
      currentDate.setDate(currentDate.getDate() + 1)
    }
    
    // Add all dates in range to the selected dates
    setSelectedDates(prev => {
      const existingDates = prev[targetModality]
      const newDates = [...existingDates]
      
      datesInRange.forEach(date => {
        const isAlreadySelected = existingDates.some(d => d.getTime() === date.getTime())
        if (!isAlreadySelected) {
          newDates.push(date)
        }
      })
      
      return {
        ...prev,
        [targetModality]: newDates
      }
    })
  }, [currentModality])

  const clearDates = useCallback((modality?: Modality) => {
    const targetModality = modality || currentModality
    setSelectedDates(prev => ({
      ...prev,
      [targetModality]: []
    }))
  }, [currentModality])

  const clearAllDates = useCallback(() => {
    setSelectedDates({ on_site: [], virtual: [] })
  }, [])

  const isDateSelected = useCallback((date: Date, modality?: Modality) => {
    const targetModality = modality || currentModality
    return selectedDates[targetModality].some(d => d.getTime() === date.getTime())
  }, [selectedDates, currentModality])

  const getFormattedDates = useCallback((modality?: Modality) => {
    const targetModality = modality || currentModality
    return selectedDates[targetModality]
      .sort((a, b) => a.getTime() - b.getTime())
      .map(date => date.toLocaleDateString('es-ES', {
        day: 'numeric',
        month: 'short'
      }))
  }, [selectedDates, currentModality])

  const getSelectedCount = useCallback((modality?: Modality) => {
    const targetModality = modality || currentModality
    return selectedDates[targetModality].length
  }, [selectedDates, currentModality])

  const getTotalSelectedCount = useCallback(() => {
    return selectedDates.on_site.length + selectedDates.virtual.length
  }, [selectedDates])

  const getCurrentModalityDates = useCallback(() => {
    return selectedDates[currentModality]
  }, [selectedDates, currentModality])

  const isDateSelectedInBothModalities = useCallback((date: Date) => {
    return selectedDates.on_site.some(d => d.getTime() === date.getTime()) &&
           selectedDates.virtual.some(d => d.getTime() === date.getTime())
  }, [selectedDates])

  const isDateSelectedInAnyModality = useCallback((date: Date) => {
    return selectedDates.on_site.some(d => d.getTime() === date.getTime()) ||
           selectedDates.virtual.some(d => d.getTime() === date.getTime())
  }, [selectedDates])

  const getDateModalities = useCallback((date: Date): Modality[] => {
    const modalities: Modality[] = []
    if (selectedDates.on_site.some(d => d.getTime() === date.getTime())) {
      modalities.push('on_site')
    }
    if (selectedDates.virtual.some(d => d.getTime() === date.getTime())) {
      modalities.push('virtual')
    }
    return modalities
  }, [selectedDates])

  const getApiPayload = useCallback((): DateScheduleEntry[] => {
    const payload: DateScheduleEntry[] = []
    
    // Add on_site dates
    selectedDates.on_site.forEach(date => {
      payload.push({
        date: date.toISOString().split('T')[0], // YYYY-MM-DD format
        modality: 'on_site'
      })
    })
    
    // Add virtual dates
    selectedDates.virtual.forEach(date => {
      payload.push({
        date: date.toISOString().split('T')[0], // YYYY-MM-DD format
        modality: 'virtual'
      })
    })
    
    return payload.sort((a, b) => a.date.localeCompare(b.date))
  }, [selectedDates])

  const loadFromApiData = useCallback((dayScheduleData: DateScheduleEntry[]) => {
    const newSelectedDates: ModalityDates = { on_site: [], virtual: [] }
    
    if (!dayScheduleData || !Array.isArray(dayScheduleData)) {
      console.warn('Invalid dayScheduleData provided to loadFromApiData:', dayScheduleData)
      setSelectedDates(newSelectedDates)
      setInitialLoadedDates(newSelectedDates) // Track initial dates
      return
    }
    
    dayScheduleData.forEach((entry, index) => {
      try {
        // Validate entry structure
        if (!entry || typeof entry !== 'object') {
          console.warn(`Invalid entry at index ${index}:`, entry)
          return
        }
        
        if (!entry.date || !entry.modality) {
          console.warn(`Missing required fields in entry at index ${index}:`, entry)
          return
        }
        
        // Validate and normalize modality
        const modality = entry.modality.toLowerCase()
        let normalizedModality: Modality
        
        if (modality === 'on_site' || modality === 'presencial') {
          normalizedModality = 'on_site'
        } else if (modality === 'virtual' || modality === 'remoto') {
          normalizedModality = 'virtual'
        } else {
          console.warn(`Unknown modality "${entry.modality}" in entry at index ${index}, skipping`)
          return
        }
        
        const date = new Date(entry.date)
        
        // Validate date
        if (isNaN(date.getTime())) {
          console.warn(`Invalid date "${entry.date}" in entry at index ${index}`)
          return
        }
        
        // Include all future dates (not just current month)
        const today = new Date()
        today.setHours(0, 0, 0, 0)
        if (date >= today) {
          newSelectedDates[normalizedModality].push(date)
        }
      } catch (error) {
        console.error(`Error processing entry at index ${index}:`, entry, error)
      }
    })
    
    setSelectedDates(newSelectedDates)
    setInitialLoadedDates({ ...newSelectedDates }) // Track which dates were initially loaded
  }, [])

  return {
    selectedDates,
    initialDates: initialLoadedDates,
    currentModality,
    setCurrentModality,
    addDate,
    removeDate,
    toggleDate,
    setDates,
    addDateRange,
    clearDates,
    clearAllDates,
    isDateSelected,
    isDateSelectedInBothModalities,
    isDateSelectedInAnyModality,
    getDateModalities,
    getFormattedDates,
    getSelectedCount,
    getTotalSelectedCount,
    getCurrentModalityDates,
    getApiPayload,
    loadFromApiData
  }
}
