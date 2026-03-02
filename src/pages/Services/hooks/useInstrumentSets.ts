import { useState, useEffect } from 'react'
import { useAuthStore } from '@/store/authStore'
import { api } from '@/services/apiService'

export interface InstrumentSetInstrument {
  id: number
  instrument: {
    id: number
    name: string
    category?: string
  }
  quantity: number
  price_per_instrument?: number
}

export interface InstrumentSet {
  id: number
  instrument_set_name: string
  instruments: InstrumentSetInstrument[]
  total_instruments: number
  created_at: string
  updated_at: string
}

export interface UseInstrumentSetsReturn {
  instrumentSets: InstrumentSet[]
  isLoading: boolean
  error: string | null
  refetch: () => Promise<void>
  getAvailableInstruments: (setId?: number) => { value: string; label: string }[]
  getAllAvailableInstruments: () => { value: string; label: string }[]
}

export const useInstrumentSets = (): UseInstrumentSetsReturn => {
  const [instrumentSets, setInstrumentSets] = useState<InstrumentSet[]>([])
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const { musicProjectId } = useAuthStore()

  const fetchInstrumentSets = async () => {
    if (!musicProjectId) {
      setError('No music project selected')
      return
    }

    setIsLoading(true)
    setError(null)

    try {
      const response = await api.get<InstrumentSet[]>(`/musician/projects/${musicProjectId}/instrument-sets/`)
      
      setInstrumentSets(response.data || [])
    } catch (err) {
      console.error('Error fetching instrument sets:', err)
      setError('Error fetching instrument sets')
    } finally {
      setIsLoading(false)
    }
  }

  // Helper function to safely get instrument name from various data structures
  const getInstrumentName = (instrument: any): string | null => {
    // Try nested structure first (instrument.instrument.name)
    if (instrument?.instrument?.name) {
      return instrument.instrument.name
    }
    
    // Try flat structure (instrument.name)
    if (instrument?.name) {
      return instrument.name
    }
    
    // Try other common property names
    if (instrument?.instrumentName) {
      return instrument.instrumentName
    }
    
    if (instrument?.instrument_name) {
      return instrument.instrument_name
    }
    
    return null
  }

  // Get available instruments from a specific set
  const getAvailableInstruments = (setId?: number): { value: string; label: string }[] => {
    if (!setId) return []
    
    const set = instrumentSets.find(s => s.id === setId)
    if (!set || !set.instruments) return []

    return set.instruments
      .map(instrument => {
        const instrumentName = getInstrumentName(instrument)
        if (!instrumentName) return null
        
        return {
          value: instrumentName.toLowerCase().replace(/\s+/g, '-'),
          label: `${instrumentName} (${instrument.quantity || 0} disponibles)`
        }
      })
      .filter(Boolean) as { value: string; label: string }[]
  }

  // Get all available instruments from all sets (deduplicated)
  const getAllAvailableInstruments = (): { value: string; label: string }[] => {
    const instrumentMap = new Map<string, { name: string; totalQuantity: number }>()

    instrumentSets.forEach(set => {
      if (!set.instruments) return
      
      set.instruments.forEach(instrument => {
        const instrumentName = getInstrumentName(instrument)
        if (!instrumentName) {
          console.warn('Could not extract instrument name from:', instrument)
          return
        }
        
        const key = instrumentName.toLowerCase().replace(/\s+/g, '-')
        const existing = instrumentMap.get(key)
        const quantity = instrument.quantity || 0
        
        if (existing) {
          existing.totalQuantity += quantity
        } else {
          instrumentMap.set(key, {
            name: instrumentName,
            totalQuantity: quantity
          })
        }
      })
    })

    return Array.from(instrumentMap.entries()).map(([key, data]) => ({
      value: key,
      label: `${data.name} (${data.totalQuantity} disponibles en inventario)`
    }))
  }

  useEffect(() => {
    fetchInstrumentSets()
  }, [musicProjectId])

  return {
    instrumentSets,
    isLoading,
    error,
    refetch: fetchInstrumentSets,
    getAvailableInstruments,
    getAllAvailableInstruments
  }
}
