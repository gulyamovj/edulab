import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import { TeacherCard } from '../TeacherCard'

describe('TeacherCard rendering', () => {
  it('Teacher card testing', () => {
    render(<TeacherCard />)

    expect(screen.getByRole('heading', { level: 3, name: 'Leslie Alexander' })).toBeDefined()
  })

  it('Snapshot teacher card', () => {
    const snapshot = render(<TeacherCard />)

    expect(snapshot).toMatchSnapshot()
  })
})
