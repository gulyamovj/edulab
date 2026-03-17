import { definitions } from '@schema'

export function TextStep({ step }: { step?: definitions['TopicStepForLearningInfoDTO'] | null }) {
  return (
    <div className='container-720'>
      <div className='text-[--foreground-default]'>
        <p>{step?.description || ''}</p>
        <div dangerouslySetInnerHTML={{ __html: step?.text || '' }} />
      </div>
    </div>
  )
}
