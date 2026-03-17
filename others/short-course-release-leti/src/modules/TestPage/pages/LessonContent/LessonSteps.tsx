import {
  ButtonIcon,
  FunctionButton,
  DropdownMenu,
  DropdownMenuTrigger,
  DropdownMenuContent,
  DropdownMenuItem,
} from '@new_components'
import { Tabs, TabsList, TabsTrigger, TabsContent } from '@radix-ui/react-tabs'
import { Text, VideoOctagon, MessageQuestion, Add } from 'iconsax-react'
import { useLessonSteps } from './hooks/useLessonSteps'
import { VideoStep, TextStep, QuizStep } from './steps'
import { cn } from '@utils'

const iconMap = {
  VIDEO: <VideoOctagon />,
  TEXT: <Text />,
  QUIZ: <MessageQuestion />,
} as const

const stepComponentMap = {
  VIDEO: VideoStep,
  TEXT: TextStep,
  QUIZ: QuizStep,
} as const

export function LessonSteps() {
  const { steps, activeStepId, setActiveStepId, addStep, removeStep } = useLessonSteps()

  return (
    <Tabs value={activeStepId ?? ''} onValueChange={setActiveStepId} className='flex flex-col gap-[--space-x4]'>
      <TabsList className='flex flex-wrap items-center gap-x-[--space-1] gap-y-[--space-x2]'>
        {steps.map((step, index) => (
          <TabsTrigger asChild key={step.id} value={step.id}>
            <div className='relative flex flex-col gap-[--space-0-5]'>
              <span className='base-caption-1 text-center text-[--foreground-muted]'>{index + 1}</span>
              <ButtonIcon
                variant={activeStepId === step.id ? 'primary-accent' : 'secondary-neutral'}
                icon={iconMap[step.type]}
              />
            </div>
          </TabsTrigger>
        ))}
        <div className={cn('shrink-0', steps.length > 0 && 'ml-[--space-x4]')}>
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <div className='flex flex-col gap-[--space-0-5]'>
                <span className='base-caption-1 text-center text-[--foreground-muted]'>&nbsp;</span>
                <FunctionButton variant='primary' leftContent={<Add variant='Bold' />}>
                  Add step
                </FunctionButton>
              </div>
            </DropdownMenuTrigger>
            <DropdownMenuContent className='min-w-[125px]' side='bottom' sideOffset={8} align='start'>
              <DropdownMenuItem onSelect={() => addStep('TEXT')}>Text</DropdownMenuItem>
              <DropdownMenuItem onSelect={() => addStep('VIDEO')}>Video</DropdownMenuItem>
              <DropdownMenuItem onSelect={() => addStep('QUIZ')}>Quiz</DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </TabsList>

      {steps.map((step, index) => {
        const StepComponent = stepComponentMap[step.type]
        return (
          <TabsContent key={step.id} value={step.id} className='py-[--space-x4]'>
            <StepComponent stepId={step.id} stepNumber={index + 1} onRemove={removeStep} />
          </TabsContent>
        )
      })}
    </Tabs>
  )
}
