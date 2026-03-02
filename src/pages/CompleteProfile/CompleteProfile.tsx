import { useState } from 'react'
import cn from 'classnames'
import { CommonPageProps, UserProfile } from '@/types'
import { ContentLayouts } from '@/Layouts'
import { Buttons, Footer, Navbar, OptimizedImage, Stepper } from '@/components'
import Discography from '@assets/icons/discography.svg?react'
import ProffesionalData from '@assets/icons/proffesional-data.svg?react'
import MusicianAccountType from '@assets/images/musician-account.webp'
import FormCompleteProfile from './components/FormCompleteProfile'
import MsgFormCompleted from './components/MsgFormCompleted'
import styles from './styles'
import { useNavigate } from 'react-router-dom'
import { combinedProfile } from './types'
import { useAuthStore } from '@/store/authStore'
import { api } from '@/services/apiService'
import AuthApi from '@/services/authServices'
import { getPermissionsByAccountType, isGroupMusicProject } from '@/utils/profileUtils'

const initialProfile: combinedProfile = {
  albums: [],
  singles: [],
  eps: [],
  interests: {
    availability: { id: 0, label: '' },
    manager_name: '',
    manager_number: ''
  }
}

const CompleteProfile: React.FC<CommonPageProps> = () => {
  const navigate = useNavigate()
  // Initialize with the correct structure
  const [userFormData, setUserFormData] = useState<combinedProfile>(initialProfile)

  const [signupFormProcessSteps] = useState([
    {
      id: 'signup',
      title: 'Discografía',
      description: 'Compártenos tu trayectoria',
      iconComponent: <Discography />,
      isActive: true,
      completed: true
    },
    {
      id: 'signup3',
      title: 'Datos Profesionales',
      description: 'Información de tu trabajo',
      iconComponent: <ProffesionalData />,
      isActive: true,
      completed: true
    }
  ])
  const [step, setStep] = useState(1)

  const renderStep = () => {
    switch (step) {
      case 1:
        return (
          <FormCompleteProfile
            formData={userFormData}
            setFormData={setUserFormData}
          />
        )
      case 2:
        return <MsgFormCompleted />
      default:
        return (
          <FormCompleteProfile
            formData={userFormData}
            setFormData={setUserFormData}
          />
        )
    }
  }

  const { musicProjectId, setUser } = useAuthStore();

  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // Move all submit logic here
  const uploadAlbumOrEP = async (album: any) => {
    const formDataAlbum = new FormData();
    formDataAlbum.append('title', album.name);
    formDataAlbum.append('url_link', album.link);
    formDataAlbum.append('type', 'ALBUM');
    if (album.cover_image && album.cover_image[0]) {
      const coverFile = await import('@/utils/fileUtils').then(m => m.base64ToFile(album.cover_image[0], `album-cover-${album.name}.jpg`));
      formDataAlbum.append('cover_image', coverFile!);
    }
    await api.postFormData(`/musician/projects/${musicProjectId}/albums/`, formDataAlbum);
  };

  const uploadSingle = async (single: any) => {
    await api.post(`/api/musician/projects/${musicProjectId}/singles/`, {
      title: single.name,
      url_link: single.link
    });
  };

  const updateManagerInfo = async () => {
    await api.patch(`/api/musician/projects/${musicProjectId}`, {
      manager_name: userFormData.interests.manager_name,
      manager_number: userFormData.interests.manager_number,
      availability_for: userFormData.interests.availability.label,
    });
  };

  const markProfileInfoCompleted = async () => {
    await api.patch(`/api/musician/projects/${musicProjectId}`, {
      isProfileInfoCompleted: true
    });
  };

  const handleSaveUserProfile = async () => {
    setIsLoading(true);
    setError(null);
    try {
      await Promise.all((userFormData.albums || []).map(uploadAlbumOrEP));
      await Promise.all((userFormData.singles || []).map(uploadSingle));
      await updateManagerInfo();
      await markProfileInfoCompleted();

      // Fetch latest user info and update Zustand store
      const updatedUser = await api.get<UserProfile>('/auth/profile');
      if (updatedUser) {
        const userData = updatedUser.data
        const currentProjectId = musicProjectId || userData?.music_project?.[0]?.id || 0
        const permissions = getPermissionsByAccountType(
          userData.accountType,
          false,
          isGroupMusicProject(userData, currentProjectId),
        );
        AuthApi.getUserProfile().then(
          (res) => {
            setUser(res?.data!, permissions);
          }
        )
      }

      setStep(step + 1);
    } catch (error) {
      setError('Error al guardar el perfil. Intenta de nuevo.');
    } finally {
      setIsLoading(false);
    }
  };
  // Remove stray closing brace

  return (
    <ContentLayouts.TwoColumn
      className={cn(styles, '!bg-none')}
      leftChild={
        <ContentLayouts.StandardLayout
          className="signup-form-layout"
          navbarContent={<Navbar backAction={() => navigate(-1)} />}
          footerContent={<Footer />}
        >
          <div className="form-container">
            {step !== 2 && (
              <div className="stepper-container">
                <Stepper steps={signupFormProcessSteps} />
              </div>
            )}

            <form>
              {renderStep()}
              {error && <div className="text-red-500 mt-2">{error}</div>}
              {step !== 2 && (
                <div className="actions">
                  <Buttons.OutlineButton
                    className="cancel-button"
                    type="button"
                    onClick={() => navigate(-1)}
                  >
                    <span className="paragraph-base">
                      {step === 1 ? 'Cancelar' : 'Omitir'}
                    </span>
                  </Buttons.OutlineButton>
                  <Buttons.DefaultButton
                    className="submit-button"
                    type="button"
                    onClick={handleSaveUserProfile}
                    disabled={isLoading}
                  >
                    <span className="paragraph-base">{isLoading ? 'Guardando...' : 'Continuar'}</span>
                  </Buttons.DefaultButton>
                </div>
              )}
            </form>
          </div>
        </ContentLayouts.StandardLayout>
      }
      rightChild={
        <div className="video-card-container">
          <OptimizedImage
            className="card-image"
            src={MusicianAccountType}
            alt="sign-up"
            loading="lazy"
            blur
          />
          <div className="card-items">
            <div className="items">
              <div className="selected-profile">
                <span className="paragraph-base">Perfil seleccionado</span>
                <h1 className="heading-3">Usuario músico</h1>
              </div>
            </div>
          </div>
          <div className="bottom-gradient" />
        </div>
      }
    />
  )
}

export default CompleteProfile
