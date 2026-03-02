import React, { useRef, useState } from 'react'

interface FileUploadProps {
  onFileSelect: (file: File | null) => void
  allowedExtensions?: string[]
  maxSizeMB?: number
  label?: string
  disabled?: boolean
}

export const FileUpload: React.FC<FileUploadProps> = ({
  onFileSelect,
  allowedExtensions = [],
  maxSizeMB = 5,
  label = '+ Añadir Archivo',
  disabled = false,
}) => {
  const [selectedFile, setSelectedFile] = useState<File | null>(null)
  const [error, setError] = useState<string | null>(null)
  const fileInputRef = useRef<HTMLInputElement>(null)

  const handleContainerClick = () => {
    fileInputRef.current?.click()
  }

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0]

    if (!file) {
      return
    }

    // Validate file extension
    if (allowedExtensions.length > 0) {
      const fileExtension = `.${file.name.split('.').pop()?.toLowerCase()}`
      if (!allowedExtensions.includes(fileExtension)) {
        setError(`Tipo de archivo no válido. Permitidos: ${allowedExtensions.join(', ')}`)
        setSelectedFile(null)
        onFileSelect(null)
        event.target.value = '' // Reset input
        return
      }
    }

    // Validate file size
    const maxSizeInBytes = maxSizeMB * 1024 * 1024
    if (file.size > maxSizeInBytes) {
      setError(`El archivo excede el tamaño máximo de ${maxSizeMB}MB.`)
      setSelectedFile(null)
      onFileSelect(null)
      event.target.value = '' // Reset input
      return
    }

    // If validation passes
    setError(null)
    setSelectedFile(file)
    onFileSelect(file)
  }

  return (
    <div>
      <div
        className="flex items-center justify-center border-dashed border-2 border-gray-300 rounded-md h-32 cursor-pointer"
        onClick={handleContainerClick}
      >
        <input
          type="file"
          ref={fileInputRef}
          onChange={handleFileChange}
          className="hidden"
          accept={allowedExtensions.join(',')}
          disabled={disabled}
        />
        <span className="text-gray-500">{selectedFile ? selectedFile.name : label}</span>
      </div>
      {error && <p className="text-red-500 text-sm mt-1">{error}</p>}
    </div>
  )
}