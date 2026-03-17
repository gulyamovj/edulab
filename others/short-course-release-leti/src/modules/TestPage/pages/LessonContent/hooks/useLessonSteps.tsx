import { useState } from 'react'
import { Step, StepType } from '../types'
import { nanoid } from 'nanoid'

export function useLessonSteps() {
  const [steps, setSteps] = useState<Step[]>([])
  const [activeStepId, setActiveStepId] = useState<string | null>(null)

  const addStep = (type: StepType) => {
    const id = nanoid()
    const newStep: Step = { id, type }
    setSteps((prev) => [...prev, newStep])
    setActiveStepId(id)
  }

  const removeStep = (id: string) => {
    setSteps((prevSteps) => {
      const index = prevSteps.findIndex((s) => s.id === id)
      const updated = prevSteps.filter((s) => s.id !== id)

      if (id === activeStepId) {
        let fallbackStepId: string | null = null

        if (updated.length > 0) {
          const nextStep = updated[index] ?? updated[index - 1]
          fallbackStepId = nextStep?.id ?? null
        }

        setActiveStepId(fallbackStepId)
      }

      return updated
    })
  }

  return {
    steps,
    activeStepId,
    setActiveStepId,
    addStep,
    removeStep,
  }
}
