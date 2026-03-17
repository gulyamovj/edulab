import { ChevronRight } from '@assets/icons'
import { cn } from '@utils'
import * as NavigationMenu from '@radix-ui/react-navigation-menu'

const menuData = [
  {
    category: 'Computer Science and IT',
    subcategories: [
      {
        name: 'Programming Languages',
        items: ['Python', 'SQL', 'C/C++', 'Java', 'HTML/CSS'],
      },
      {
        name: 'Basics of Programming',
        items: [
          'Introduction to Programming',
          'Algorithms and Data Structures',
          'Version Control Systems',
          'Programming Paradigms',
          'Database Systems',
        ],
      },
      {
        name: 'Frameworks and Libraries',
        items: ['Django', 'Pandas', 'React', 'Node.js', 'Flask'],
      },
      {
        name: 'Web Development',
        items: [
          'Frontend development',
          'Backend development',
          'HTML/CSS',
          'JavaScript',
          'Flask',
        ],
      },
      {
        name: 'Electronics and Hardware',
        items: ['Circuit Design', 'Microcontrollers', 'Robotics', 'Arduino'],
      },
      {
        name: 'Mobile Application Development',
        items: ['Android', 'iOS'],
      },
      {
        name: 'Data Science and Analytics',
        items: [
          'SQL',
          'Data Analysis',
          'Probability and Statistics',
          'Business Intelligence',
          'Machine Learning and Data Science',
        ],
      },
      {
        name: 'Software Testing',
        items: [],
      },
      {
        name: 'System Analysis and Design',
        items: [],
      },
      {
        name: 'User Experience Design',
        items: [],
      },
      {
        name: 'Management',
        items: [],
      },
      {
        name: 'DevOps and System Administration',
        items: [],
      },
      {
        name: 'Cybersecurity and Information Security',
        items: [],
      },
      {
        name: 'Desktop Application Development',
        items: [],
      },
      {
        name: 'Programming for Kids',
        items: [],
      },
    ],
  },
  {
    category: 'Languages',
    subcategories: [],
  },
  {
    category: 'Business and Management',
    subcategories: [],
  },
  {
    category: 'Arts, Design and Media',
    subcategories: [],
  },
  {
    category: 'Personal Development',
    subcategories: [],
  },
  {
    category: 'School subjects',
    subcategories: [],
  },
  {
    category: 'Teaching and Learning',
    subcategories: [],
  },
]

const MegaMenu = () => {
  return (
    <NavigationMenu.Sub
      className='mega-menu-shadow absolute left-0 top-full z-50 mt-4 min-h-full w-full rounded-md bg-[var(--background-surface-1)] lg:min-w-[80vw] xl:min-w-[1296px]'
      defaultValue='sub1'
    >
      <NavigationMenu.List className='relative min-h-[750px] after:absolute after:left-[324px] after:top-0 after:h-full after:w-px after:bg-[var(--border-muted)]'>
        {menuData.map((item, index) => {
          const category = item?.category
          const subcategories = item?.subcategories
          const isLast = menuData.length - 1 === index
          const isFirst = index === 0

          return (
            <NavigationMenu.Item
              key={index}
              className='flex items-start'
              value={`menu-item-${index}`}
            >
              <NavigationMenu.Trigger
                className={cn(
                  'flex w-full max-w-[324px] items-start justify-between py-2.5 pl-6 pr-3 text-left text-[var(--foreground-default)] hover:text-[var(--accent-default)]',
                  isFirst && 'pt-6',
                  isLast && 'pb-6',
                )}
              >
                <span className='base-headline-2'>{category}</span>
                <ChevronRight />
              </NavigationMenu.Trigger>
              <NavigationMenu.Content className='absolute left-[calc(100%-(100%-324px))] top-0 w-[calc(100%-324px)] flex-1'>
                <h4 className='base-title-2 px-6 pb-3 pt-5 text-[var(--foreground-default)]'>
                  {category}
                </h4>
                <div className='columns-3'>
                  {subcategories.map((subcategory, index) => (
                    <div
                      className={cn(
                        'w-full break-inside-avoid-column pl-6 pr-3',
                        subcategory.items.length > 0 ? 'pb-8' : '',
                      )}
                      key={index}
                    >
                      <h5 className='base-headline-2 py-2 text-[var(--foreground-default)]'>
                        {subcategory.name}
                      </h5>
                      <ul>
                        {subcategory.items.map((item, i) => (
                          <li
                            className='base-paragraph-2 py-1 text-[var(--foreground-default)]'
                            key={i}
                          >
                            {item}
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              </NavigationMenu.Content>
            </NavigationMenu.Item>
          )
        })}
      </NavigationMenu.List>
    </NavigationMenu.Sub>
  )
}

export { MegaMenu }
