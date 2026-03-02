import cn from 'classnames'
import styles from './styles'
import { ContentLayouts } from '@/Layouts'
import { Buttons, Footer, Loader, Navbar } from '@/components'
import { StepsProps } from '@/types'
import FormEventDetailsClient from './Form/FormEventDetailsClient'
import useEventDetailsClient from './hooks/useEventDetailsClient'

const EventDetailsClient: React.FC<StepsProps> = ({
  totalSteps,
  formik,
  next,
  prev,
  dataOrder
}) => {
  const {
    data,
    loading,
    activeId,
    dataEventGoals,
    loadingEventGoals,
    dataAmbienceTypes,
    loadingAmbienceTypes,
    dataMusicalGenres,
    setActiveId
  } = useEventDetailsClient()
  return (
    <div className="w-full">
      {loading ? (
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
              <div className="process-header">
                <p>{totalSteps}</p>
                <h2>Detalles para la experiencias que buscas diseñar</h2>
                <p>Detalla las indicaciones que necesitas para tu músico</p>
              </div>
              <FormEventDetailsClient
                activeId={activeId}
                setActiveId={setActiveId}
                data={data}
                formik={formik}
                dataEventGoals={dataEventGoals}
                loadingEventGoals={loadingEventGoals}
                dataAmbienceTypes={dataAmbienceTypes}
                loadingAmbienceTypes={loadingAmbienceTypes}
                dataMusicalGenres={dataMusicalGenres}
                dataOrder={dataOrder}
              />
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
                  type="submit"
                  disabled={
                    (formik.values.has_specific_requirements === true &&
                      formik.values.specific_requirements === '') ||
                    formik.values.event_goal === 0 ||
                    formik.values.ambiance_type === 0 ||
                    formik.values.music_genre_tags?.length === 0
                  }
                  onClick={() =>
                    (formik.values.has_specific_requirements === true &&
                      formik.values.specific_requirements === '') ||
                    formik.values.event_goal === 0 ||
                    formik.values.ambiance_type === 0 ||
                    formik.values.music_genre_tags?.length === 0
                      ? null
                      : next()
                  }
                >
                  <span className="paragraph-base">Siguiente</span>
                </Buttons.DefaultButton>
              </div>
            </div>
          </div>
        </ContentLayouts.StandardLayout>
      )}
    </div>
  )
}

export default EventDetailsClient
