import StudyProgress from '@/modules/Course/components/StudyProgress'
import CourseList from '@/modules/Search/components/CourseList'

export default function LearnerMain() {
  return (
    <div className='wrapper flex flex-col gap-[--space-x10] pb-[--space-x10]'>
      <section className='bg-[--background-surface-3] py-[--space-x8]'>
        <StudyProgress />
      </section>
      <section>
        <div className='container-1200'>
          <div className='flex flex-col gap-[--space-x6]'>
            <CourseList />
          </div>
        </div>
      </section>
    </div>
  )
}
