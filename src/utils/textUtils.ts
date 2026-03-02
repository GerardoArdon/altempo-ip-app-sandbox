export const getFirstLetter = (fullText: string) => {
  const splitText = fullText.trim().split(' ')
  const firstWord = splitText[0]
  const secondWord = splitText[1] || ''

  const firstLetter = firstWord.charAt(0).toUpperCase()
  const secondLetter = secondWord.charAt(0).toUpperCase()

  return firstLetter + secondLetter
}

export const capitalize = (text: string) => {
  return text[0].toUpperCase() + text.slice(1).toLowerCase()
}