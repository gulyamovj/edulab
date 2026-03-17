import { Illustration1 } from '@/assets/images/illustrations'
import { COURSE_STATUS } from './CoursesTab'

type Props = {
  filter: COURSE_STATUS | 'ALL'
}

const emptyStateContent: Record<COURSE_STATUS | 'ALL', { title: string; description: string }> = {
  ALL: {
    title: 'You haven’t created any courses yet',
    description: 'Start by creating your first course to begin teaching students.',
  },
  PUBLISHED: {
    title: 'No published courses yet',
    description: 'Publish your courses to make them available for students.',
  },
  DRAFTS: {
    title: 'No drafts saved',
    description: 'Create and save courses as drafts to continue editing them later.',
  },
  ARCHIVED: {
    title: 'No archived courses',
    description: 'Archived courses will appear here after you manually move them to archive.',
  },
}

export function CoursesTabEmptyState({ filter }: Props) {
  const { title, description } = emptyStateContent[filter]
  return (
    <div className='flex h-full flex-col items-center justify-center gap-[--space-x3] rounded-lg bg-[--background-surface-1] py-[--space-x10]'>
      <Illustration1 />
      <div className='flex flex-col items-center gap-[--space-x2]'>
        <h2 className='base-title-2 text-[--foreground-default]'>{title}</h2>
        <p className='base-paragraph-1 text-[--foreground-muted]'>{description}</p>
      </div>
    </div>
  )
}
