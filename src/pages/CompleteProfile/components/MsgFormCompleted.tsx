import { Buttons, OptimizedImage } from '@/components'
import ProfileCompleted from '@assets/images/profile-completed.png'
import { useNavigate } from 'react-router-dom'

const MsgFormCompleted = () => {
  const navigate = useNavigate()
  return (
    <div className="flex flex-1 h-full items-center justify-center flex-col gap-5">
      <OptimizedImage
        className="card-image"
        src={ProfileCompleted}
        alt="sign-up"
        loading="lazy"
        blur
      />
      <h1 className="text-center text-lg font-bold">Perfil Completado</h1>
      <p className="text-center">
        Gracias por completar tu perfil, esto nos ayudará a poder mostrar toda
        tu experiencia y obras en nuestra plataforma.
      </p>
      <Buttons.DefaultButton
        className="!px-10 !py-3 !bg-secondary-500"
        type="button"
        onClick={() => navigate('/music')}
      >
        <span className="paragraph-base font-semibold text-white">Cerrar</span>
      </Buttons.DefaultButton>
    </div>
  )
}
export default MsgFormCompleted
