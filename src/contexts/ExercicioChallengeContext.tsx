// src/contexts/ExercicioChallengeContext.tsx
import React, { createContext, useContext, useState, ReactNode } from 'react'

interface Exercise {
  course: string
  question: string[]
  response: string[]
  optionsButton: string[]
  image: string
  audio: string
  character: string
  module: string
  theme: string
  test: boolean
}

interface Challenge {
  visibleIn: Date
  question: string[]
  response: string[]
  image: string[]
  video: string[]
  audio: string[]
  character: string
  points: number
  timer: number
}

interface ExerciseChallengeContextType {
  exercises: Exercise[]
  challenges: Challenge[]
  addExercise: (exercise: Exercise) => void
  addChallenge: (challenge: Challenge) => void
}

const ExerciseChallengeContext = createContext<ExerciseChallengeContextType | undefined>(undefined)

export const ExerciseChallengeProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [exercises, setExercises] = useState<Exercise[]>([])
  const [challenges, setChallenges] = useState<Challenge[]>([])

  const addExercise = (exercise: Exercise) => {
    setExercises([...exercises, exercise])
  }

  const addChallenge = (challenge: Challenge) => {
    setChallenges([...challenges, challenge])
  }

  return (
    <ExerciseChallengeContext.Provider value={{ exercises, challenges, addExercise, addChallenge }}>
      {children}
    </ExerciseChallengeContext.Provider>
  )
}

export const useExerciseChallenge = () => {
  const context = useContext(ExerciseChallengeContext)
  if (!context) {
    throw new Error('useExerciseChallenge must be used within a ExerciseChallengeProvider')
  }
  return context
}
