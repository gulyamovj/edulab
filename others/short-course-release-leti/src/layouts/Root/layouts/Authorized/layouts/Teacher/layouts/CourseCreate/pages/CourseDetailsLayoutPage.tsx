import { Outlet } from '@tanstack/react-router'
import { CourseCreationSidebar } from '@/modules/CourseCreate/components/CourseCreationSidebar'

export function CourseDetailsLayoutPage() {
  return (
    <>
      <div className='page__sidebar'>
        <CourseCreationSidebar />
      </div>
      <div className='relative flex flex-1 flex-col pb-[--space-x10]'>
        <Outlet />
      </div>
    </>
  )
}
