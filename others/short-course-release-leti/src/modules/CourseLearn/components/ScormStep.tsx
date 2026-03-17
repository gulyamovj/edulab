import { definitions } from '@schema'

export function ScormStep({
  step,
  contentOffset,
  url,
}: {
  contentOffset?: number
  step?: definitions['TopicStepForLearningInfoDTO'] | null
  url?: string
}) {
  return (
    <div style={{ height: `calc(100vh - ${contentOffset}px)` }} className='___scorm w-full'>
      <iframe name={`${step?.id}`} width='100%' height='100%' src={step?.url || url} />
    </div>
  )
}
