import { useState, useEffect } from 'react'

export const useTypingEffect = (words, speed = 100, deleteSpeed = 50, delay = 2000) => {
  const [currentWordIndex, setCurrentWordIndex] = useState(0)
  const [currentText, setCurrentText] = useState('')
  const [isDeleting, setIsDeleting] = useState(false)

  useEffect(() => {
    const currentWord = words[currentWordIndex]

    const timer = setTimeout(() => {
      if (isDeleting) {
        setCurrentText(currentWord.substring(0, currentText.length - 1))

        if (currentText === '') {
          setIsDeleting(false)
          setCurrentWordIndex((prevIndex) => (prevIndex + 1) % words.length)
        }
      } else {
        setCurrentText(currentWord.substring(0, currentText.length + 1))

        if (currentText === currentWord) {
          setTimeout(() => setIsDeleting(true), delay)
        }
      }
    }, isDeleting ? deleteSpeed : speed)

    return () => clearTimeout(timer)
  }, [currentText, isDeleting, currentWordIndex, words, speed, deleteSpeed, delay])

  return currentText
}