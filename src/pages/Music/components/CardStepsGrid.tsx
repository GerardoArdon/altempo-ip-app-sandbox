import React, { useState, useRef, useEffect } from 'react'
import CardSteps from './CardSteps'
import { OnboardingStep, StepStatus } from '@/store/onboardingStore'
import { useTranslation } from 'react-i18next'

interface Card {
  title: string
  description: string | string[]
  image?: string
  onClickBtn: () => void
  stepId: OnboardingStep
}

interface CardStepsGridProps {
  cards: Card[]
  steps: Record<OnboardingStep, any>
  canAccessStep: (step: OnboardingStep) => boolean
}

const CardStepsGrid: React.FC<CardStepsGridProps> = ({ cards, steps, canAccessStep }) => {
  const { t } = useTranslation('common')
  const [currentIndex, setCurrentIndex] = useState(0)
  const carouselRef = useRef<HTMLDivElement>(null)
  const [cardWidth, setCardWidth] = useState(0)

  // Calculate card width on mount and resize
  useEffect(() => {
    const updateCardWidth = () => {
      if (carouselRef.current) {
        const firstCard = carouselRef.current.querySelector('.card-item')
        if (firstCard) {
          setCardWidth(firstCard.clientWidth)
        }
      }
    }

    updateCardWidth()
    window.addEventListener('resize', updateCardWidth)
    return () => window.removeEventListener('resize', updateCardWidth)
  }, [cards])

  // Calculate max slides (total cards - visible cards + 1)
  const maxIndex = Math.max(0, cards.length - 3)

  const handlePrevious = () => {
    setCurrentIndex((prev) => Math.max(0, prev - 1))
  }

  const handleNext = () => {
    setCurrentIndex((prev) => Math.min(maxIndex, prev + 1))
  }

  // Auto-scroll to active step on load
  useEffect(() => {
    const activeIndex = cards.findIndex((card) => {
      const stepConfig = steps[card.stepId]
      return stepConfig.status === StepStatus.IN_PROGRESS
    })
    
    if (activeIndex > 0) {
      // Center the active card if possible
      const targetIndex = Math.max(0, Math.min(activeIndex - 1, maxIndex))
      setCurrentIndex(targetIndex)
    }
  }, [cards, steps, maxIndex])

  return (
    <div className="relative w-full mt-3">
      {/* Carousel Container */}
      <div className="relative overflow-hidden">
        <div
          ref={carouselRef}
          className="flex transition-transform duration-500 ease-in-out gap-4"
          style={{
            transform: `translateX(-${currentIndex * (cardWidth + 16)}px)` // 16px = gap-4
          }}
        >
          {cards.map((card, index) => {
            const stepConfig = steps[card.stepId]
            const isCompleted = stepConfig.status === StepStatus.COMPLETED
            const isInProgress = stepConfig.status === StepStatus.IN_PROGRESS
            const isAccessible = canAccessStep(card.stepId)
            const isLocked = !isAccessible && !isCompleted

            return (
              <div
                key={index}
                className="card-item flex-shrink-0 w-full md:w-[calc(33.333%-0.67rem)]"
              >
                <CardSteps
                  currentStep={isInProgress}
                  title={card.title}
                  description={card.description}
                  image={card.image}
                  onClickBtn={card.onClickBtn}
                  completed={isCompleted}
                  locked={isLocked}
                />
              </div>
            )
          })}
        </div>
      </div>

      {/* Navigation Buttons */}
      {cards.length > 3 && (
        <>
          {/* Previous Button */}
          <button
            onClick={handlePrevious}
            disabled={currentIndex === 0}
            className={`absolute left-0 top-1/2 -translate-y-1/2 -translate-x-4 z-10
              bg-white rounded-full p-3 shadow-lg border-2 border-gray-200
              transition-all duration-200 hover:scale-110 hover:shadow-xl
              ${currentIndex === 0 
                ? 'opacity-30 cursor-not-allowed' 
                : 'opacity-90 hover:opacity-100 hover:border-purple-400'
              }`}
            aria-label={t('dashboard.musician.navigation.previousCard')}
          >
            <svg
              className="w-6 h-6 text-gray-700"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M15 19l-7-7 7-7"
              />
            </svg>
          </button>

          {/* Next Button */}
          <button
            onClick={handleNext}
            disabled={currentIndex >= maxIndex}
            className={`absolute right-0 top-1/2 -translate-y-1/2 translate-x-4 z-10
              bg-white rounded-full p-3 shadow-lg border-2 border-gray-200
              transition-all duration-200 hover:scale-110 hover:shadow-xl
              ${currentIndex >= maxIndex 
                ? 'opacity-30 cursor-not-allowed' 
                : 'opacity-90 hover:opacity-100 hover:border-purple-400'
              }`}
            aria-label={t('dashboard.musician.navigation.nextCard')}
          >
            <svg
              className="w-6 h-6 text-gray-700"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M9 5l7 7-7 7"
              />
            </svg>
          </button>
        </>
      )}

      {/* Dots Indicator */}
      {cards.length > 3 && (
        <div className="flex justify-center gap-2 mt-4">
          {Array.from({ length: maxIndex + 1 }).map((_, index) => (
            <button
              key={index}
              onClick={() => setCurrentIndex(index)}
              className={`w-2 h-2 rounded-full transition-all duration-200 
                ${index === currentIndex 
                  ? 'bg-purple-600 w-6' 
                  : 'bg-gray-300 hover:bg-gray-400'
                }`}
              aria-label={t('dashboard.musician.navigation.goToSlide', { number: index + 1 })}
            />
          ))}
        </div>
      )}
    </div>
  )
}

export default CardStepsGrid
