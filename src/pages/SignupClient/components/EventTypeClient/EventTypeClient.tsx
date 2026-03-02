import classNames from 'classnames'
import { Buttons, Footer, Inputs, Loader, Navbar } from '@/components'
import { StepsProps } from '@/types'
import useEventTypeClient from './hooks/useEventTypeClient'
import styles from './styles'
import { ContentLayouts } from '@/Layouts'

const EventTypeClient: React.FC<StepsProps> = ({
  totalSteps,
  formik,
  next,
  prev
}) => {
  const { eventTypesClient, loading } = useEventTypeClient()

  const handleCategoryToggle = (categoryId: number) => {
    const isAlreadySelected = formik.values.event_type === categoryId

    if (isAlreadySelected) {
      formik.setFieldValue('event_type', 0)
    } else {
      formik.setFieldValue('event_type', categoryId)
    }
  }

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
          className={classNames(styles)}
        >
          <div className="process-container">
            <div className="user-type-client">
              <div className="process-header">
                <p>{totalSteps}</p>
                <h2>Tipo de ocasión</h2>
                <p>
                  Necesitamos selecciones las opciones que mas se parecen a lo
                  que necesitas.
                </p>
              </div>
              <div className="process-steps">
                {(eventTypesClient ?? []).map((type) => {
                  const { allow_custom_message, id, image, name } = type
                  const isChecked = formik.values.event_type === id

                  if (!allow_custom_message)
                    return (
                      <Buttons.CardCheckbox
                        key={id}
                        image={image}
                        subtitle={name}
                        id={id}
                        typeCheck
                        onChange={() => handleCategoryToggle(id)}
                        checked={isChecked}
                      />
                    )
                  else
                    return (
                      <div key={id}>
                        <Buttons.CardCheckbox
                          image={image}
                          subtitle={name}
                          id={id}
                          typeCheck
                          checked={isChecked}
                          onChange={() => handleCategoryToggle(id)}
                        />
                        <Inputs.Text
                          label="Especifícanos"
                          id="event_type_custom_message"
                          name="event_type_custom_message"
                          value={formik.values.event_type_custom_message}
                          onChange={formik.handleChange}
                          error={formik.errors.event_type_custom_message}
                          className="mt-2"
                        />
                      </div>
                    )
                })}
              </div>
              <div className="btns-actions">
                <Buttons.DefaultButton
                  className="submit-button"
                  type="submit"
                  onClick={() =>
                    !formik.values.event_type ||
                    (formik.values.event_type === 17 &&
                      !formik.values.event_type_custom_message?.trim())
                      ? null
                      : next()
                  }
                  disabled={
                    !formik.values.event_type ||
                    (formik.values.event_type === 17 &&
                      !formik.values.event_type_custom_message?.trim())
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

export default EventTypeClient
