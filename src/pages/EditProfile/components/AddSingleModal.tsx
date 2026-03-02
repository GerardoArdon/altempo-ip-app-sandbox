import React, { useState, useEffect } from 'react'
import { InfoModal } from '@/components/Modals'
import { Inputs, Spinner } from '@/components'
import { DefaultButton } from '@/components/Buttons'
import { Album, Single } from '@/types/discography.model'
import { useDiscographyStore } from '../store/useDiscographyStore'

// Tooltip component for displaying help information
const InfoTooltip: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [isVisible, setIsVisible] = useState(false)

  return (
    <div className="relative inline-block">
      <button
        type="button"
        className="inline-flex items-center justify-center w-4 h-4 ml-1 text-gray-400 hover:text-gray-600 transition-colors"
        onMouseEnter={() => setIsVisible(true)}
        onMouseLeave={() => setIsVisible(false)}
        onClick={(e) => {
          e.preventDefault()
          setIsVisible(!isVisible)
        }}
      >
        <svg
          className="w-4 h-4"
          fill="currentColor"
          viewBox="0 0 20 20"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            fillRule="evenodd"
            d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z"
            clipRule="evenodd"
          />
        </svg>
      </button>

      {isVisible && (
        <div className="absolute z-50 left-0 top-6 w-80 bg-white border border-gray-200 rounded-lg shadow-lg p-4">
          <div className="text-sm text-gray-700">
            {children}
          </div>
        </div>
      )}
    </div>
  )
}

interface AddSingleModalProps {
  isOpen: boolean
  onClose: () => void
  onSave: (title: string, url: string, albumId: number | null) => void
  albums: Album[]
  singleToEdit: Single | null
}

const AddSingleModal: React.FC<AddSingleModalProps> = ({
  isOpen,
  onClose,
  onSave,
  albums,
  singleToEdit
}) => {
  const [title, setTitle] = useState('')
  const [url, setUrl] = useState('')
  const [albumId, setAlbumId] = useState<number | null>(null)
  const { loading } = useDiscographyStore()

  useEffect(() => {
    if (singleToEdit) {
      setTitle(singleToEdit.title)
      setUrl(singleToEdit.url_link)
      setAlbumId(singleToEdit.album?.id || null)
    }
  }, [singleToEdit])

  const handleSave = () => {
    onSave(title, url, albumId)
  }

  const handleClose = () => {
    if (!loading) {
      onClose()
      setTitle('')
      setUrl('')
      setAlbumId(null)
    }
  }

  return (
    <InfoModal isOpen={isOpen} onClose={handleClose} title={singleToEdit ? 'Editar Single' : 'Nuevo Single'}>
      <div className="flex flex-col gap-4">
        <Inputs.Text
          label="Título del Single"
          value={title}
          onChange={(e: React.ChangeEvent<HTMLInputElement>) => setTitle(e.target.value)}
          disabled={loading}
        />
        
        <div>
          <div className="flex items-center mb-1">
            <label className="text-sm font-medium text-gray-700">
              URL del Single
            </label>
            <InfoTooltip>
              <div className="space-y-3">
                <p className="font-semibold text-gray-900">Formatos aceptados:</p>
                
                <div>
                  <p className="font-medium text-violet-600 mb-1">Spotify URLs:</p>
                  <div className="bg-gray-50 p-2 rounded text-xs font-mono break-all mb-1">
                    https://open.spotify.com/track/6rqhFgbbKwnb9MLmUQDhG6
                  </div>
                  <div className="bg-gray-50 p-2 rounded text-xs font-mono break-all">
                    https://open.spotify.com/album/ALBUM_ID
                  </div>
                </div>
                
                <div>
                  <p className="font-medium text-violet-600 mb-1">Spotify URIs:</p>
                  <div className="bg-gray-50 p-2 rounded text-xs font-mono break-all mb-1">
                    spotify:track:6rqhFgbbKwnb9MLmUQDhG6
                  </div>
                  <div className="bg-gray-50 p-2 rounded text-xs font-mono break-all">
                    spotify:album:ALBUM_ID
                  </div>
                </div>
                
                <div>
                  <p className="font-medium text-orange-600 mb-1">SoundCloud URLs:</p>
                  <div className="bg-gray-50 p-2 rounded text-xs font-mono break-all">
                    https://soundcloud.com/artist/track-name
                  </div>
                </div>
                
                <p className="text-xs text-gray-500 italic pt-2 border-t border-gray-200">
                  Tip: Copia el enlace directamente desde Spotify o SoundCloud
                </p>
              </div>
            </InfoTooltip>
          </div>
          
          <Inputs.Text
            label=""
            value={url}
            onChange={(e: React.ChangeEvent<HTMLInputElement>) => setUrl(e.target.value)}
            disabled={loading}
            placeholder="https://open.spotify.com/track/... o spotify:track:..."
          />
          <p className="text-xs text-gray-500 mt-1">
            Soportamos enlaces de Spotify (URL o URI) y SoundCloud
          </p>
        </div>
        <Inputs.Select
          label="Álbum (Opcional)"
          selectedValue={{ label: albumId ? albums.find(album => album.id === albumId)?.title! : 'Sin álbum', value: albumId! }}
          onSelectChange={(selected) => setAlbumId(selected.value as number)}
          options={albums.map(album => ({ label: album.title, value: album.id }))}
          disabled={loading}
        >
          <option value="">Sin álbum</option>
          {albums.map((album) => (
            <option key={album.id} value={album.id}>
              {album.title}
            </option>
          ))}
        </Inputs.Select>
        
        {loading && (
          <div className="flex items-center justify-center gap-2 py-4">
            <Spinner size="sm" />
            <span>{singleToEdit ? 'Actualizando' : 'Guardando'} single...</span>
          </div>
        )}
        
        <div className="flex justify-end gap-2 mt-4">
          <DefaultButton onClick={handleClose} disabled={loading}>
            Cancelar
          </DefaultButton>
          <DefaultButton 
            onClick={handleSave} 
            disabled={!title || !url || loading}
          >
            {loading ? (singleToEdit ? 'Actualizando...' : 'Guardando...') : 'Guardar'}
          </DefaultButton>
        </div>
      </div>
    </InfoModal>
  )
}

export default AddSingleModal
