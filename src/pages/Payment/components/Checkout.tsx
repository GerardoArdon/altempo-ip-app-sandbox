import React, { useEffect, useState } from 'react'
import { useTranslation } from 'react-i18next'
import { api } from '@/services/apiService'

interface CheckoutProps {
  order_code: string | null
  setPaymentId: (id: number) => void // Nueva prop para actualizar el payment_id
}

interface CheckoutResponse {
  payment_id: number
  pricing_detail: {
    subtotal: number
    scouting_price: number
    musician_price: number
    platform_fee: number
    total: number
  }
  // Add other properties if needed
}

const Checkout: React.FC<CheckoutProps> = ({ order_code, setPaymentId }) => {
  const { t } = useTranslation(['payment'])
  const [checkoutData, setCheckoutData] = useState<CheckoutResponse | null>(null)

  const formatCurrency = (value: number | string) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
    }).format(Number(value))
  }

  const getCheckout = async () => {
    if (!order_code) return
    try {
      const response = await api.post<CheckoutResponse>(`/orders/${order_code}/checkout/`)
      setCheckoutData(response?.data) // Guarda los datos en el estado
      setPaymentId(response?.data.payment_id) // Actualiza el payment_id en Payment.tsx
    } catch (error) {
      console.error('Error fetching checkout data:', error)
    }
  }

  useEffect(() => {
    getCheckout()
  }, [order_code])

  if (!checkoutData) {
    return (
      <div className="flex justify-center items-center py-10">
        <span className="text-gray-500">{t('common:loading', 'Cargando...')}</span>
      </div>
    )
  }

  if (!checkoutData.pricing_detail) {
    return (
      <div className="flex justify-center items-center py-10">
        <span className="text-gray-500">No hay información de pago disponible para esta orden.</span>
      </div>
    )
  }

  return (
    <div className="p-4 border border-gray-200 rounded-lg mb-6">
      <h3 className="text-lg font-semibold mb-4">{t('payment:checkoutSummary', 'Resumen del Checkout')}</h3>
      <table className="w-full text-sm text-left text-gray-500">
        <tbody>
          <tr className="border-b">
            <td className="py-2 font-medium text-gray-900">{t('payment:subtotal', 'Subtotal')}</td>
            <td className="py-2 text-right">{formatCurrency(checkoutData.pricing_detail.subtotal)}</td>
          </tr>
          <tr className="border-b">
            <td className="py-2 font-medium text-gray-900">{t('payment:scoutingPrice', 'Precio de scouting')}</td>
            <td className="py-2 text-right">{formatCurrency(checkoutData.pricing_detail.scouting_price)}</td>
          </tr>
          <tr className="border-b">
            <td className="py-2 font-medium text-gray-900">{t('payment:musicianPrice', 'Precio de músicos')}</td>
            <td className="py-2 text-right">{formatCurrency(checkoutData.pricing_detail.musician_price)}</td>
          </tr>
          <tr className="border-b">
            <td className="py-2 font-medium text-gray-900">{t('payment:platformFee', 'Tarifa de plataforma')}</td>
            <td className="py-2 text-right">{formatCurrency(checkoutData.pricing_detail.platform_fee)}</td>
          </tr>
          <tr>
            <td className="py-2 font-bold text-gray-900">{t('payment:total', 'Total')}</td>
            <td className="py-2 text-right font-bold">{formatCurrency(checkoutData.pricing_detail.total)}</td>
          </tr>
        </tbody>
      </table>
    </div>
  )
}

export default Checkout