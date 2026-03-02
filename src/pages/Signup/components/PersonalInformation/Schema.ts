import * as yup from 'yup'
const PWS_REGEX =
  /^(?=.*[A-Z])(?=.*\d)(?=.*[!@#$%^&*(),.?":{}|<>[\]\\/~`_\-+=;']).{8,}$/

export const formLoginSchema = yup.object().shape({
  name: yup.string().required('El campo nombre completo es obligatorio'),
  username: yup.string().required('El campo username es obligatorio'),
  email: yup
    .string()
    .email('Debe ser un correo válido')
    .required('El campo email es obligatorio'),

  password1: yup
    .string()
    .min(8, 'Asegúrate de cumplir con 8 carácteres mínimo.')
    .matches(
      PWS_REGEX,
      'Debe contener una mayúscula, un número y un carácter especial'
    )
    .required('El campo contraseña es obligatorio'),

  password2: yup
    .string()
    .oneOf([yup.ref('password1')], 'Las contraseñas deben coincidir')
    .min(8, 'Asegúrate de cumplir con 8 carácteres mínimo.')
    .matches(
      PWS_REGEX,
      'Debe contener una mayúscula, un número y un carácter especial'
    )
    .required('El campo confirmar contraseña es obligatorio'),

  country: yup
    .object()
    .shape({
      value: yup.string().required('Debes seleccionar un país'),
      label: yup.string().required()
    })
    .required('El campo país de residencia es obligatorio')
    .test('is-selected', 'El campo país de residencia es obligatorio', (value) => {
      return value?.value !== '' && value?.value !== undefined && value?.value !== null
    }),

  gender: yup
    .object()
    .shape({
      value: yup.string().required('Debes seleccionar un género'),
      label: yup.string().required()
    })
    .required('El campo género es obligatorio')
    .test('is-selected', 'El campo género es obligatorio', (value) => {
      return value?.value !== '' && value?.value !== undefined && value?.value !== null
    }),

  birth_date: yup
    .date()
    .required('La fecha de nacimiento es obligatoria')
    .max(new Date(), 'La fecha de nacimiento no puede ser en el futuro')
    .test('age', 'Debes tener al menos 13 años', function(value) {
      if (!value) return false
      
      const birthDate = new Date(value)
      const today = new Date()
      
      // Normalize to midnight for accurate day-based comparison
      today.setHours(0, 0, 0, 0)
      birthDate.setHours(0, 0, 0, 0)
      
      // Calculate age accurately
      let age = today.getFullYear() - birthDate.getFullYear()
      const monthDiff = today.getMonth() - birthDate.getMonth()
      const dayDiff = today.getDate() - birthDate.getDate()
      
      // Adjust age if birthday hasn't occurred this year
      if (monthDiff < 0 || (monthDiff === 0 && dayDiff < 0)) {
        age--
      }
      
      return age >= 13
    })
})
