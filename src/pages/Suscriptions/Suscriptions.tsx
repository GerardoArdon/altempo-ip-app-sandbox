import cn from 'classnames'
import styles from './styles'
import { Buttons } from '@/components'
import { useNavigate } from 'react-router-dom'

const PLANS_MOCKUP = [
  {
    name: 'Plan Silver',
    price: 79,
    features: [
      'Pariatur quod similique',
      'Sapiente libero doloribus',
      'Vel ipsa esse repudiandae'
    ]
  },
  {
    name: 'Plan Golden',
    price: 149,
    isPopular: true,
    features: [
      'Quia rem est sed impedit magnam',
      'Dolorem vero ratione voluptates',
      'Qui sed ab doloribus voluptatem dolore',
      'Laborum commodi molestiae id et fugiat',
      'Nam ut ipsa nesciunt culpa modi dolor'
    ]
  },
  {
    name: 'Plan Ruby',
    price: 349,
    features: [
      'Pariatur quod similique',
      'Sapiente libero doloribus',
      'Vel ipsa esse repudiandae'
    ]
  }
]

const Suscriptions = () => {
  const navigate = useNavigate()

  return (
    <div className={cn(styles)}>
      <div className="container-profile">
        <div className="head-container border-b-[1px] border-b-gray-300 pb-5 mb-5">
          <h1 className="text-h_2 font-bold">
            Encuentra a los músicos que necesitas
          </h1>
          <p className="font-light">
            Selecciona uno de los siguientes planes para poder continuar con la
            búsqueda.
          </p>
        </div>

        <div className="flex flex-col md:flex-row gap-14 justify-center md:items-stretch mt-28 items-center">
          {PLANS_MOCKUP.map((plan, idx) => {
            const isPopular = plan.isPopular

            return (
              <div
                key={idx}
                className={`flex flex-col justify-between rounded-xl w-full max-w-sm bg-white transition-all duration-300
            ${
              isPopular
                ? 'scale-[1.2] shadow-xl z-10 ring-2 ring-purple-500 border-2 border-transparent'
                : 'border-2 border-gray-200 shadow-sm'
            }
          `}
              >
                {isPopular && (
                  <span className="absolute -top-3 left-1/2 -translate-x-1/2 bg-purple-600 text-white text-sm px-3 py-1 rounded-full font-semibold">
                    MÁS POPULAR
                  </span>
                )}
                <div className={isPopular ? 'pt-6 px-6 pb-6' : 'p-6'}>
                  <h3 className="text-2xl font-semibold text-center font-inter">
                    {plan.name}
                  </h3>
                  <p className="text-4xl font-bold text-center my-4">
                    ${plan.price}
                    <span className="text-sm font-normal text-gray-400">
                      /mes
                    </span>
                  </p>
                </div>
                <div className="px-6 bg-[#F9FAFB] pt-10 pb-4 rounded-b-xl border-t-2 border-r-gray-200 h-full flex flex-col justify-between">
                  <ul className="space-y-2 mb-6">
                    {plan.features.map((feat, i) => (
                      <li key={i} className="flex items-start gap-2 text-sm">
                        <span className="text-green-500 font-bold">✓</span>
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>

                  <Buttons.DefaultButton
                    className={`${
                      isPopular
                        ? '!bg-[#36DCDC]'
                        : '!bg-gray-100 !border-2 !border-[gray-300]'
                    }  !px-5 !py-3 !w-full`}
                    type="button"
                    onClick={() => navigate('/edit-profile')}
                  >
                    <span className="text-[#023939]">Empezar suscripción</span>
                  </Buttons.DefaultButton>
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </div>
  )
}

export default Suscriptions
