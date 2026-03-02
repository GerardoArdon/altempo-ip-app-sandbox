/* eslint-disable react-hooks/exhaustive-deps */
import { useNavigate } from 'react-router-dom'
import cn from 'classnames'
import styles from './styles'
import { ContentLayouts } from '@/Layouts'
import { Buttons, Footer, Loader, Navbar, OptimizedImage } from '@/components'
import { StepsProps } from '@/types'
import FormSiteEventClient from './Form/FormSiteEventClient'
import useSiteLogisticEvent from './hooks/useSiteLogisticEvent'
import { usePurchaseOrderType } from '@/store/routeStore'
import { PurchaseOrderTypes } from '@/enums/purchaseOrderTypes.enum'
import CardInfoOrder from './components/CardInfoOrder'
import ImgOrderCreated from '@assets/images/order-created-succesfully.png'

const SiteLogisticEvent: React.FC<StepsProps> = ({
  loading,
  totalSteps,
  formik,
  showMsgSuccessfully,
  infoOrderCreated,
  prev,
  dataOrder
}) => {
  const navigate = useNavigate()
  const { dataModality, loadingModality, dataEquipment, referralSources } =
    useSiteLogisticEvent()
  const { currentOrderType, currentOrder } = usePurchaseOrderType()

  const IS_PACK_PURCHASE =
    currentOrderType === PurchaseOrderTypes.TEMPLATE_ORDER

  const isValid =
    formik.values.modality === 0 ||
    formik.values.latitude === 0 ||
    formik.values.longitude === 0 ||
    formik.values.event_city === '' ||
    formik.values.event_address === '' ||
    formik.values.venue_type === '' ||
    formik.values.sound_setup === '' ||
    formik.values.estimated_capacity === '' ||
    !formik.values.visit.visit_date ||
    !formik.values.event_date ||
    formik.values.event_duration === '' ||
    formik.values.event_duration === 0
  return (
    <div className="w-full">
      {showMsgSuccessfully ? (
        <div className="min-h-[97vh] pt-[50px] bg-white p-5 rounded-xl">
          <OptimizedImage
            className="card-image block mx-auto"
            src={ImgOrderCreated}
            alt="sign-up"
            loading="lazy"
            blur
          />
          <div className="-mt-20">
            <h1 className="heading-3 text-main-500 text-center">
              {infoOrderCreated?.message}
            </h1>
            <p className="font-bold text-center">¡Proyecto conceptualizado!</p>
            {
              dataOrder ? (
                <p className="text-secondary-400 text-center font-semibold pb-10">
                  Orden ID: #{dataOrder.order_number}
                </p>
              ) : (
                <p className="text-secondary-400 text-center font-semibold pb-10">
                  Orden ID: #{infoOrderCreated?.order_id}
                </p>
              )
            }
            {
              dataOrder ? (
                <p className="text-gray-500 text-center">
                  Felicidades se ha actualizado la orden
                </p>
              ) : (
                <p className="text-gray-500 text-center">
                  Felicidades has estructurado un nuevo
                </p>
              )
            }
            
            <p className="text-center text-4xl text-main-500 font-bold">
              Evento
            </p>
            {
              dataOrder ? (
                <Buttons.DefaultButton
                  className="submit-button !bg-[#36DCDC] block w-fit mx-auto !px-5 !py-4 !mt-5"
                  type="button"
                  onClick={() => navigate(`/order?id=${dataOrder.order_number}`)}
                >
                  <span className="paragraph-base">Ver concepto</span>
                </Buttons.DefaultButton>
              ) : (
                <Buttons.DefaultButton
                  className="submit-button !bg-[#36DCDC] block w-fit mx-auto !px-5 !py-4 !mt-5"
                  type="button"
                  onClick={() => navigate(`/order?id=${infoOrderCreated?.order_id}`)}
                >
                  <span className="paragraph-base">Ver concepto</span>
                </Buttons.DefaultButton>
              )
            }
          </div>
        </div>
      ) : loading ? (
        <div className="flex flex-1 justify-center items-center w-full h-full">
          <Loader loading={loading} />
        </div>
      ) : (
        <ContentLayouts.StandardLayout
          navbarContent={<Navbar backAction={prev} />}
          footerContent={<Footer />}
          className={cn(styles)}
        >
          <div className="process-container">
            <div className="user-type-client">
              {IS_PACK_PURCHASE && currentOrder && (
                <CardInfoOrder
                  description={currentOrder.description}
                  image={currentOrder.image}
                  name={currentOrder.name}
                >
                  <ul className="list-disc pl-4">
                    <li>
                      {currentOrder.idea}
                    </li>
                    <li>
                      {currentOrder.personalization}
                    </li>
                  </ul>
                </CardInfoOrder>
              )}
              {!showMsgSuccessfully && (
                <div className="process-header">
                  {!IS_PACK_PURCHASE && <p>{totalSteps}</p>}
                  <h2>Lugar y logística</h2>
                  <p>
                    Necesitamos selecciones las opciones que mas se parecen a lo
                    que necesitas.
                  </p>
                </div>
              )}
              {loading ? (
                <Loader loading={loading} />
              ) : (
                <FormSiteEventClient
                  formik={formik}
                  dataModality={dataModality}
                  loadingModality={loadingModality}
                  dataEquipment={dataEquipment}
                  referralSources={referralSources}
                />
              )}
              {!showMsgSuccessfully && (
                <div className="btns-actions">
                  <Buttons.OutlineButton
                    className="cancel-button"
                    type="button"
                    onClick={prev}
                  >
                    <span className="paragraph-base">Anterior</span>
                  </Buttons.OutlineButton>
                  <Buttons.DefaultButton
                    className="submit-button"
                    type="button"
                    disabled={isValid}
                    onClick={() => (isValid ? alert("Verifique si sus datos ingresados están correctos") : formik.submitForm())}
                  >
                    <span className="paragraph-base">
                      {
                        dataOrder ? 'Actualizar orden' : 'Buscar profesionales'
                      }
                      
                    </span>
                  </Buttons.DefaultButton>
                </div>
              )}
            </div>
          </div>
        </ContentLayouts.StandardLayout>
      )}
    </div>
  )
}

export default SiteLogisticEvent
