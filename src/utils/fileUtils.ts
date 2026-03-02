/**
 * Converts a base64 string to a File object
 * @param base64String The base64 string to convert
 * @param fileName The name to use for the file
 * @returns A File object or null if conversion fails
 */
export const base64ToFile = (base64String: string, fileName: string): File | null => {
  try {
    // Extract the MIME type and base64 data
    const mimeMatch = base64String.match(/^data:([^;]+);base64,(.+)$/)
    
    if (mimeMatch) {
      const [, mimeType, base64Data] = mimeMatch
      // Convert base64 to byte array
      const binaryString = atob(base64Data)
      const bytes = new Uint8Array(binaryString.length)
      for (let i = 0; i < binaryString.length; i++) {
        bytes[i] = binaryString.charCodeAt(i)
      }
      // Create File object
      const blob = new Blob([bytes], { type: mimeType })
      return new File([blob], fileName, { type: mimeType })
    }
    return null
  } catch (error) {
    console.error('Error converting base64 to file:', error)
    return null
  }
} 