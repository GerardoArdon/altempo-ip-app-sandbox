import { useNavigate } from 'react-router-dom'
import WelcomeStats from '../Music/components/WelcomeStats'
import cn from 'classnames'
import styles from './styles'
import {
  // Buttons,
  Loader, Tabs
} from '@/components'
import OrderSlider from '../TalentHunter/components/OrderSlider/OrderSlider'
import useStudent from '../TalentHunter/hooks/useStudent'
import TableEvents from './components/TableEvents'
import { handleDescriptionStatusOrder, handleShowStatusOrder, handleTitleStatusOrder } from '@/utils/labelsStatusOrders'
import { useAuthStore } from '@/store/authStore'
import { AccountTypes } from '@/enums/accountTypes.enum'

const Events = () => {
  const { dataOrders, loaderOrders } = useStudent()
  const navigate = useNavigate()
  const user = useAuthStore((state) => state.user)
  const isTalentHunter = user?.accountType === AccountTypes.TALENT_HUNTER

  const goToOrderScreen = (id: string) => navigate(`/order?id=${id}`)

  const TABS_DATA = [
    {
      label: 'Activas',
      content: (
        <TableEvents
          filter="active"
          goToOrderScreen={goToOrderScreen}
          // @ts-ignore
          orders={dataOrders}
          loading={loaderOrders}
        />
      )
    },
    {
      label: 'Canceladas',
      content: (
        <TableEvents
          filter='canceled'
          goToOrderScreen={goToOrderScreen}
        />
      )
    },
    {
      label: 'Finalizadas',
      content: (
        <TableEvents
          filter='finished'
          goToOrderScreen={goToOrderScreen}
        />
      )
    },
    {
      label: 'Todas',
      content: (
        <TableEvents
          filter='all'
          goToOrderScreen={goToOrderScreen}
        />
      )
    },
  ];

  return (
    <div className={cn(styles)}>
      <div className="container-profile">
        <h1 className="text-lg font-semibold mb-5">Resultados de búsqueda</h1>
        <p className="font-normal text-[#4E535C] mb-3">
          Antes de buscar lós músicos que deseas, contrata un servicio de
          suscripción
        </p>
        <WelcomeStats />

        <div className="w-full mt-5">
          {isTalentHunter && (
            <>
              <div className="flex justify-between flex-wrap pb-2">
                <h3 className="font-medium text-xl">Ordenes activas</h3>
              </div>

              <div className="">
                {
                  loaderOrders ? (
                    <Loader loading={loaderOrders} />
                  ) : dataOrders.length === 0 ? (
                    <div className="flex flex-col items-center justify-center py-10 text-center">
                      <p className="text-gray-400 text-lg font-medium">No hay órdenes activas</p>
                      <p className="text-gray-400 text-sm mt-1">Las órdenes activas aparecerán aquí</p>
                    </div>
                  ) : (
                    <OrderSlider
                      data={dataOrders.map(item => ({
                        date: item.event_date,
                        description: item.event_type?.description,
                        id: item.id,
                        location: item.event_address,
                        status: item.status,
                        tag: item.event_type?.name,
                        title: item.order_number,
                        showStatus: handleShowStatusOrder(item.status),
                        descriptionStatus: handleDescriptionStatusOrder(item.status),
                        titleStatus: handleTitleStatusOrder(item.status)
                      }))}
                      goToOrderScreen={goToOrderScreen}
                    />
                  )
                }
              </div>
            </>
          )}

          <div className="mt-5 table-custom">
            <Tabs tabs={TABS_DATA} />
          </div>
        </div>
      </div>
    </div>
  )
}

export default Events
