import CourseList from '@src/modules/Search/components/CourseList'
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from '@new_components'
import { useTranslation } from 'react-i18next'

function Search() {
  const { t } = useTranslation()

  return (
    <section className='pb-[--space-x8] pt-[--space-x4]'>
      <div className='wrapper flex flex-col gap-[--space-x10] pb-[--space-x10]'>
        <div className='container-1200'>
          <div className='flex flex-col gap-[--space-x8]'>
            <div className='breadcrumbs'>
              <Breadcrumb>
                <BreadcrumbList>
                  <BreadcrumbItem>
                    <BreadcrumbLink to='/main'>{t('home')}</BreadcrumbLink>
                  </BreadcrumbItem>
                  <BreadcrumbSeparator />
                  <BreadcrumbItem>
                    <BreadcrumbPage>{t('searchResult')}</BreadcrumbPage>
                  </BreadcrumbItem>
                </BreadcrumbList>
              </Breadcrumb>
            </div>
            <div className='flex flex-col gap-[--space-x6]'>
              <CourseList />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Search
