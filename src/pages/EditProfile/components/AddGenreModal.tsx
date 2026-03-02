import React, { useState } from 'react'
import { InfoModal } from '@/components/Modals'
import { Inputs, Spinner } from '@/components'
import { DefaultButton } from '@/components/Buttons'
import { MusicGenreTag } from '@/types/musicProject.model'
import { MUSICAL_GENRES } from '@/utils/musicalGenres'
import { capitalize } from '@/utils/textUtils'

interface AddGenreModalProps {
  isOpen: boolean
  onClose: () => void
  onSave: (genreId: number) => void
  existingGenres: MusicGenreTag[]
  loading?: boolean
}

const AddGenreModal: React.FC<AddGenreModalProps> = ({ isOpen, onClose, onSave, existingGenres, loading = false }) => {
  const [selectedGenre, setSelectedGenre] = useState<number | null>(null)

  const availableGenres = MUSICAL_GENRES.filter(
    (genre) => !existingGenres.some((existing) => existing.name.toLowerCase() === genre.name.toLowerCase())
  )

  const handleSave = () => {
    if (selectedGenre) {
      onSave(selectedGenre)
      // Don't close immediately - let the loading state handle it
    }
  }

  const handleClose = () => {
    if (!loading) {
      onClose()
      setSelectedGenre(null)
    }
  }

  return (
    <InfoModal isOpen={isOpen} onClose={handleClose} title="Añadir Género Musical">
      <div className="flex flex-col gap-4">
        <Inputs.Select
          options={availableGenres.map((genre) => ({
            value: genre.id,
            label: genre.name
          }))}
          label="Selecciona un género"
          selectedValue={{ label: availableGenres.find((genre) => genre.id === selectedGenre)?.name || '', value: selectedGenre as number }}
          onSelectChange={(value) => setSelectedGenre(value.value as number)}
          disabled={loading}
        >
          <option value="" disabled>Elige un género</option>
          {availableGenres.map((genre) => (
            <option key={genre.id} value={genre.id}>
              {capitalize(genre.name)}
            </option>
          ))}
        </Inputs.Select>
        
        {loading && (
          <div className="flex items-center justify-center gap-2 py-4">
            <Spinner size="sm" />
            <span>Añadiendo género...</span>
          </div>
        )}
        
        <div className="flex justify-end gap-2 mt-4">
          <DefaultButton onClick={handleClose} disabled={loading}>
            Cancelar
          </DefaultButton>
          <DefaultButton 
            onClick={handleSave} 
            disabled={!selectedGenre || loading} 
            style={{ 
              backgroundColor: (!selectedGenre || loading) ? 'gray' : '#36DCDC', 
              padding: "8px 16px" 
            }}
          >
            {loading ? 'Guardando...' : 'Guardar'}
          </DefaultButton>
        </div>
      </div>
    </InfoModal>
  )
}

export default AddGenreModal
