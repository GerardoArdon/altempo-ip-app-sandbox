import { Buttons, Loader } from "@/components"
import { Order } from "@/pages/Order/hooks/useOrder"
import { api } from "@/services/apiService"
import { useEffect, useState } from "react"
import { IconCopy } from "@tabler/icons-react"
import { useTranslation } from "react-i18next"
import { format } from "date-fns"
import { es, enUS } from "date-fns/locale"

interface PropsTableEvents {
  category?: string;
  filter?: string;
  goToOrderScreen: (id: string) => void;
  orders?: Order[];
  loading?: boolean;
}

const TableEvents = (props: PropsTableEvents) => {
  const [loading, setLoading] = useState<boolean>(true);
  const [orders, setOrders] = useState<Order[]>([]);
  const [copiedOrder, setCopiedOrder] = useState<string | null>(null);
  const { i18n: { language }, t } = useTranslation();

  // Si recibimos orders (category === 'all'), no hacemos fetch
  const isAll = props.category === 'all' && props.orders;

  useEffect(() => {
    if (isAll) {
      setOrders(props.orders || []);
      setLoading(false);
      return;
    }
    const handleData = async () => {
      try {
        const params = new URLSearchParams();
        if (props.category) {
          params.append('category', props.category);
        }
        if (props.filter) {
          params.append('filter', props.filter);
        }
        const response = await api.get<{ results: Order[] }>(`/orders/by-category?${params.toString()}`);
        if (response.status === 200 && Array.isArray(response.data?.results)) {
          setOrders(response.data.results);
        }
      } catch (error) {
        console.error(error);
      }
      setLoading(false);
    };
    handleData();
  }, [props.category, props.filter, isAll, props.orders]);

  const handleCopy = (order_number: string) => {
    navigator.clipboard.writeText(order_number);
    setCopiedOrder(order_number);
    setTimeout(() => setCopiedOrder(null), 3000);
  };

  if (props.loading ?? loading) {
    return (
      <div>
        <Loader loading={props.loading ?? loading} />
      </div>
    );
  }

  if (orders.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-10 text-center">
        <p className="text-gray-400 text-lg font-medium">No hay eventos para mostrar</p>
        <p className="text-gray-400 text-sm mt-1">Los eventos aparecerán aquí cuando estén disponibles</p>
      </div>
    );
  }

  return (
    <div className="mt-4 w-full table-1 overflow-x-auto">
      <table className="w-full min-w-[700px]">
        <thead>
          <tr className="text-xs md:text-base">
            <td className="p-2 text-center w-[200px]">N° Orden</td>
            <td className="p-2 text-center">{t('Fecha') || 'Fecha'}</td>
            <td className="p-2 text-center">{t('Duración') || 'Duración'}</td>
            <td className="p-2 text-center">{t('Tipo de lugar') || 'Tipo de lugar'}</td>
            <td className="p-2 text-center">{t('Estado') || 'Estado'}</td>
            <td className="p-2 text-center">{t('Acciones') || 'Acciones'}</td>
          </tr>
        </thead>
        <tbody>
          {orders.map((item) => {
            const { order_number, event_date, event_duration, venue_type } = item;
            return (
              <tr
                key={order_number}
                className="hover:bg-gray-200 cursor-pointer transition-colors"
                onClick={() => props.goToOrderScreen(order_number)}
              >
                <div className="flex whitespace-nowrap items-center gap-1 justify-center py-4">
                  <td onClick={e => e.stopPropagation()}>
                    <div className="relative flex items-center justify-center">
                      <Buttons.DefaultButton
                        className="!bg-transparent !border-[1px] !px-2 !py-1 flex items-center gap-1"
                        onClick={e => { e.stopPropagation(); handleCopy(order_number); }}
                        title={t('buttons.copied')}
                      >
                        <IconCopy className="text-base" size={16} stroke={1.5} />
                      </Buttons.DefaultButton>
                      {copiedOrder === order_number && (
                        <div className="absolute left-full top-1/2 -translate-y-1/2 -ml-4 bg-gray-500 text-white text-xs rounded px-2 py-1 shadow z-50 whitespace-nowrap transition-opacity duration-200 opacity-100">
                          {t('buttons.copied')}
                        </div>
                      )}
                    </div>
                  </td>
                  <span className="text-xs">{order_number}</span>
                </div>
                <td className="text-center">
                  <p>{event_date ? format(new Date(event_date), 'PP', { locale: language === 'es' ? es : enUS }) : '-'}</p>
                </td>
                <td className="text-center">
                  <p>{event_duration ? t(`const:event_duration.${event_duration}`) : '-'}</p>
                </td>
                <td className="text-center">
                  <p>{venue_type ? t(`const:venue_type.${venue_type}`) : '-'}</p>
                </td>
                <td className="text-center">
                  <p>{item.status ? t(`const:order_status_step.${item.status}`) : '-'}</p>
                </td>
                <td
                  onClick={e => {
                    e.stopPropagation();
                    props.goToOrderScreen(order_number);
                  }}
                  className="hover:bg-gray-200 transition-colors cursor-pointer flex justify-center"
                  style={{ minWidth: 120 }}
                >
                  <Buttons.DefaultButton
                    className="!bg-transparent !border-[1px] !px-5 my-2 pointer-events-none opacity-80"
                  >
                    <span>{t('Gestionar') || 'Gestionar'}</span>
                  </Buttons.DefaultButton>
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div >
  );
}

export default TableEvents