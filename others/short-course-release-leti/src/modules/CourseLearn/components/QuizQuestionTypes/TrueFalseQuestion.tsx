import { CheckboxField } from '@src/components/form-inputs'
import { Button } from '@src/new_components'
import { cn } from '@src/utils'
import { CloseCircle, TickCircle } from 'iconsax-react'
import { useTranslation } from 'react-i18next'

/* correct, incorrect, notAnswered */
const answerStatus: 'correct' | 'incorrect' | 'notAnswered' = 'notAnswered'

export function TrueFalseQuestion() {
  const { t } = useTranslation()
  return (
    <div className='flex flex-col gap-[--space-x10]'>
      <div className='variants flex flex-col gap-[--space-x2-5]'>
        <p className='base-headline-2 text-[--foreground-default]'>Select a correct answer</p>

        {answerStatus === 'correct' ? (
          <p className='base-title-3 flex items-center justify-start gap-[--space-x2] text-[--success-default]'>
            <span className='icon [&_svg]:size-[--size-24]'>
              <TickCircle variant='Bold' />
            </span>
            <span>Right!</span>
          </p>
        ) : null}

        {answerStatus === 'incorrect' ? (
          <p className='base-title-3 flex items-center justify-start gap-[--space-x2] text-[--error-default]'>
            <span className='icon [&_svg]:size-[--size-24]'>
              <CloseCircle variant='Bold' />
            </span>
            <span>Wrong. Let's try again.</span>
          </p>
        ) : null}

        <div
          className={cn(
            'rounded-lg border-2 border-[--border-muted] bg-transparent p-[--space-x4]',
            answerStatus === 'correct' && 'border-transparent bg-[--success-container-soft]',
            answerStatus === 'incorrect' && 'border-transparent bg-[--error-container-soft]',
          )}
        >
          <div className='flex flex-col items-start gap-[--space-x2-5]'>
            <CheckboxField id='answer_01' label='Usability' onChange={() => console.log('click')} />
            <CheckboxField id='answer_02' label='Accessibility' onChange={() => console.log('click')} />
          </div>
        </div>
      </div>
      <div className='buttons flex items-center justify-start gap-[--space-x2]'>
        {answerStatus === 'correct' ? (
          <>
            <Button variant='primary-success' size='lg'>
              {t('nextStep')}
            </Button>

            <Button variant='secondary-neutral' size='lg'>
              {t('solveAgain')}
            </Button>
          </>
        ) : answerStatus === 'incorrect' ? (
          <Button variant='primary-error' size='lg'>
            {t('tryAgain')}
          </Button>
        ) : (
          <Button variant='primary-accent' disabled={true} size='lg'>
            {t('submit')}
          </Button>
        )}
      </div>
    </div>
  )
}
