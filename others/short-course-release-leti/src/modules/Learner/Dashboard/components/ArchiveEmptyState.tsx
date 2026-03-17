import { Illustration1 } from '@src/assets/images/illustrations'

export default function ArchiveEmptyState() {
  return (
    <div className='mx-auto flex max-w-[428px] flex-col items-center justify-center gap-[--space-x5] py-[--space-x10] text-center'>
      <span className='icon max-w-[170px]'>
        <Illustration1 />
      </span>
      <h3 className='base-title-2 text-[--foreground-default]'>Your archived courses will appear here</h3>
    </div>
  )
}
