import AddIcon from '@assets/icons/add.svg?react'
import { Inputs } from '@/components'
import AddButton from '@/components/Buttons/AddButton'
import RemoveButton from '@/components/Buttons/RemoveButton'

const ScrolledStackFormInput: React.FC<any> = ({
  title,
  button_element,
  elementList,
  setElementList,
  basic_structure,
  show_fields
}) => {
  const handleAddButton = (e: React.MouseEvent) => {
    e.preventDefault()
    setElementList([...elementList, basic_structure])
  }

  const handleNameChange = (index: number, value: string) => {
    const updatedList = [...elementList]
    updatedList[index].name = value
    setElementList(updatedList)
  }

  const handleLinkChange = (index: number, value: string) => {
    const updatedList = [...elementList]
    updatedList[index].link = value
    setElementList(updatedList)
  }

  const handleRemoveButton = (e: React.MouseEvent) => {
    e.preventDefault()
    setElementList(elementList.slice(0, -1))
  }

  const handleAlbumCoverChange = (
    index: number,
    event: React.ChangeEvent<HTMLInputElement>
  ) => {
    if (event.target.files && event.target.files.length > 0) {
      const file = event.target.files[0]
      const reader = new FileReader()

      reader.onloadend = () => {
        const updatedAlbumsList = [...elementList]

        // Initialize cover_image array if it doesn't exist
        if (!updatedAlbumsList[index].cover_image) {
          updatedAlbumsList[index].cover_image = []
        }

        // Save file as base64 string
        const base64String = reader.result as string
        updatedAlbumsList[index].cover_image[0] = base64String

        setElementList(updatedAlbumsList)
      }

      reader.readAsDataURL(file)
    }
  }

  return (
    <div className="">
      {elementList.length > 0 && (
        <>
          <div className="w-full md:w-1/2">
            <p className="text-main-500 font-semibold">{title}</p>
          </div>

          {elementList.map((element: any, index: number) => (
            <div key={index}>
              {show_fields.includes('album_cover') && (
                <div className="w-full md:w-1/2 mb-2 mt-2">
                  <p className="text-main-500 font-semibold mt-4 mb-2">
                    Álbum {index + 1}
                  </p>
                  <label
                    htmlFor={`album-cover-${index}`}
                    className="border-2 border-dashed border-gray-200 rounded-2xl px-4 py-10 mt-3 justify-center flex flex-col items-center gap-5 hover:cursor-pointer hover:border-main-300"
                  >
                    <input
                      type="file"
                      id={`album-cover-${index}`}
                      className="hidden"
                      onChange={(e) => handleAlbumCoverChange(index, e)}
                      accept="image/*"
                    />
                    {elementList[index].cover_image &&
                    elementList[index].cover_image[0] ? (
                      <img
                        src={elementList[index].cover_image[0]}
                        alt={`Cover for ${
                          elementList[index].name || `Album ${index + 1}`
                        }`}
                        className="w-32 h-32 object-cover rounded-md"
                      />
                    ) : (
                      <>
                        <AddIcon style={{ width: '40px', height: '40px' }} />
                        <p className="text-center text-gray-400 text-sm">
                          Añade la portada de tu álbum para poder cargarlo a la
                          plataforma.
                        </p>
                      </>
                    )}
                  </label>
                </div>
              )}

              {show_fields.includes('name') && (
                <div
                  className={`form-row mt-2 mb-2 p-3 rounded-lg overflow-hidden ${
                    index % 2 === 0 ? 'border-2 border-gray-200/50' : ''
                  }`}
                >
                  <div className="w-full md:w-1/2 bg-black">
                    <Inputs.Text
                      label="Nombre"
                      name="name"
                      value={element?.name}
                      onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
                        handleNameChange(index, e.target.value)
                      }
                      // error={requiredFieldsErrors?.name}
                    />
                  </div>
                  <Inputs.Text
                    label="Link"
                    name="link"
                    value={element?.link}
                    onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
                      handleLinkChange(index, e.target.value)
                    }
                    // error={requiredFieldsErrors?.name}
                  />
                </div>
              )}
            </div>
          ))}
        </>
      )}

      <div className="flex gap-4 mb-3 mt-3">
        <AddButton onClick={handleAddButton}>Añadir {button_element}</AddButton>
        <RemoveButton onClick={handleRemoveButton}>
          Quitar {button_element}
        </RemoveButton>
      </div>
    </div>
  )
}

export default ScrolledStackFormInput
