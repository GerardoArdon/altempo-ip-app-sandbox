import { useEffect, useState } from "react"
import { Order } from "@/pages/Order/hooks/useOrder"
import { api } from "@/services/apiService"


function timeRelative(fechaObjetivo: Date | string): string {
  const ahora = new Date()
  const fecha = new Date(fechaObjetivo)

  const diffMs = fecha.getTime() - ahora.getTime() // diferencia en milisegundos
  const diffSec = Math.round(diffMs / 1000)

  const rtf = new Intl.RelativeTimeFormat('es', { numeric: 'auto' })

  const divisiones: { unidad: Intl.RelativeTimeFormatUnit; segundos: number }[] = [
    { unidad: 'year', segundos: 60 * 60 * 24 * 365 },
    { unidad: 'month', segundos: 60 * 60 * 24 * 30 },
    { unidad: 'week', segundos: 60 * 60 * 24 * 7 },
    { unidad: 'day', segundos: 60 * 60 * 24 },
    { unidad: 'hour', segundos: 60 * 60 },
    { unidad: 'minute', segundos: 60 },
    { unidad: 'second', segundos: 1 }
  ]

  for (const division of divisiones) {
    const cantidad = diffSec / division.segundos
    if (Math.abs(cantidad) >= 1) {
      return rtf.format(Math.round(cantidad), division.unidad)
    }
  }

  return rtf.format(0, 'second')
}

const useOrderEvents = () => {
  const [textNextEvent, setTextEvent] = useState<string>('No hay dato')
  const getNearOrder = async () => {
    try {
      const now = new Date()
      const response = await api.get<Order>(`/orders/nearest`)
      const date = new Date(response.data.event_date)
      if (date >= now) {
        setTextEvent(timeRelative(date))
      }
    } catch (error) {
      console.error(error)
    }
  }
  useEffect(() => {
    getNearOrder()
  }, [])
  return {
    textNextEvent
  }
}

export default useOrderEvents