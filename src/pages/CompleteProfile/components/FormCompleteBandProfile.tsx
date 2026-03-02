import { Buttons, Inputs } from '@/components'
import AddIcon from '@assets/icons/add.svg?react'

const FormCompleteBandProfile = () => {
  return (
    <div className="mt-5">
      <h4 className="text-[#4E535C]">Adicional</h4>
      <h1 className="font-bold text-3xl my-4">
        Agrega a los integrantes de tu banda
      </h1>
      <h3 className="text-[#4E535C] mb-3">
        Invita a cada uno de tus integrantes a utilizar Altempo y mantener toda
        la organización de sus eventos en un solo lugar.
      </h3>
      <h3 className="text-[#4E535C]">
        O si lo deseas, puedes copiar y enviarles el siguiente link{' '}
        <span className="text-secondary-500">https://alt.po-312H9s/Invite</span>
      </h3>

      <div className="mt-5">
        <div className="mb-5 pb-5 border-b-[1px] border-b-gray-200 flex flex-col gap-5 md:flex-row">
          <Inputs.Text
            label="Nombre y Apellido"
            name="name"
            onChange={() => null}
            // error={requiredFieldsErrors?.name}
          />
          <Inputs.Select
            label="Rol"
            id="country"
            name="country"
            options={[
              { label: 'México', value: 'MX' },
              { label: 'Colombia', value: 'CO' },
              { label: 'Argentina', value: 'AR' }
            ]}
            onSelectChange={() => null}
            //   error={requiredFieldsErrors?.country}
            //   selectedValue={newAccount?.country}
          />
          <Inputs.Text
            label="Correo electrónico"
            name="email"
            onChange={() => null}
            // error={requiredFieldsErrors?.name}
          />
        </div>
        <div className="mb-5 pb-5 border-b-[1px] border-b-gray-200 flex flex-col gap-5 md:flex-row">
          <Inputs.Text
            label="Nombre y Apellido"
            name="name"
            onChange={() => null}
            // error={requiredFieldsErrors?.name}
          />
          <Inputs.Select
            label="Rol"
            id="country"
            name="country"
            options={[
              { label: 'México', value: 'MX' },
              { label: 'Colombia', value: 'CO' },
              { label: 'Argentina', value: 'AR' }
            ]}
            onSelectChange={() => null}
            //   error={requiredFieldsErrors?.country}
            //   selectedValue={newAccount?.country}
          />
          <Inputs.Text
            label="Correo electrónico"
            name="email"
            onChange={() => null}
            // error={requiredFieldsErrors?.name}
          />
        </div>
        <div className="mb-5 pb-5 border-b-[1px] border-b-gray-200 flex flex-col gap-5 md:flex-row">
          <Inputs.Text
            label="Nombre y Apellido"
            name="name"
            onChange={() => null}
            // error={requiredFieldsErrors?.name}
          />
          <Inputs.Select
            label="Rol"
            id="country"
            name="country"
            options={[
              { label: 'México', value: 'MX' },
              { label: 'Colombia', value: 'CO' },
              { label: 'Argentina', value: 'AR' }
            ]}
            onSelectChange={() => null}
            //   error={requiredFieldsErrors?.country}
            //   selectedValue={newAccount?.country}
          />
          <Inputs.Text
            label="Correo electrónico"
            name="email"
            onChange={() => null}
            // error={requiredFieldsErrors?.name}
          />
        </div>

        <div>
          <Buttons.OutlineButton
            className="!border-[1px] !border-gray-200 !px-5"
            type="button"
            onClick={() => null}
            // disabled={isLoading}
          >
            <AddIcon />
            <span className="paragraph-base !text-[#4E535C] !font-medium">
              Agregar integrante
            </span>
          </Buttons.OutlineButton>
        </div>
      </div>
    </div>
  )
}

export default FormCompleteBandProfile
