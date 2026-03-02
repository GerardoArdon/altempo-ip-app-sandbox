import { create } from 'zustand'
import { OrderInfo, RouteConfig } from '@/types'
import { PurchaseOrderTypes } from '@/enums/purchaseOrderTypes.enum'
import { createJSONStorage, persist } from 'zustand/middleware'

interface RouteState {
  currentRoute: RouteConfig | null
  setCurrentRoute: (route: RouteConfig) => void
}

interface PurchaseOrderState {
  currentOrderType: PurchaseOrderTypes
  currentOrder: OrderInfo | null
  setCurrentOrderType: (value: PurchaseOrderTypes) => void
  setCurrentOrder: (value: any) => void
}

export const useRouteStore = create<RouteState>((set) => ({
  currentRoute: null,
  setCurrentRoute: (route) => set({ currentRoute: route })
}))

export const usePurchaseOrderType = create<PurchaseOrderState>()(
  persist(
    (set) => ({
      currentOrderType: PurchaseOrderTypes.BLANK_ORDER,
      currentOrder: null,
      setCurrentOrderType: (value) => set({ currentOrderType: value }),
      setCurrentOrder: (value: OrderInfo) => set({ currentOrder: value })
    }),
    {
      name: 'purchase-order-storage',
      storage: createJSONStorage(() => localStorage)
    }
  )
)
