export type StepType = 'VIDEO' | 'TEXT' | 'QUIZ'

export interface BaseStep {
  id: string
  type: StepType
}

export type Step = BaseStep

export type StepComponentProps = {
  stepId: string
  stepNumber: number
  onRemove: (id: string) => void
}
