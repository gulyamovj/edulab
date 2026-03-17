// import StudyProgress from '../Course/components/StudyProgress'
// import CourseList from '../Course/components/CourseList'

import Banner from '../components/Banner'
import PublicCourseList from '../components/PublicCourseList'

export function MainPage() {
  return (
    <div className='wrapper flex flex-col gap-[--space-x10] pb-[--space-x10]'>
      {/* Hero section with gradient background from accent/container-default to status-04/container-default */}
      <section className='__hero bg-hero-gradient py-[--space-x5] lg:py-[60px]'>
        <Banner />
      </section>

      <section className='pb-[--space-x10]'>
        <div className='container-1200'>
          <div className='flex flex-col gap-[--space-x6]'>
            <PublicCourseList />
          </div>
        </div>
      </section>
    </div>
  )
}
