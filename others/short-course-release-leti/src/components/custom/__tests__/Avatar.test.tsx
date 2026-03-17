import { Avatar } from '@components'
import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'

describe('Avatar renders', () => {
  it('Avatar testing with img', () => {
    render(<Avatar size='md' imageUrl={true} />)

    expect(screen.getByRole('img')).toBeDefined()
  })

  it('Avatar testing without img', () => {
    render(<Avatar size='md' imageUrl={false} />)

    expect(screen.getByText('FB')).toBeDefined()
  })

  it('Avatar match snapshot with img', () => {
    const snpsht = render(<Avatar size='md' imageUrl={true} />)

    expect(snpsht).toMatchSnapshot()
  })

  it('Avatar match snapshot without img', () => {
    const snpsht = render(<Avatar size='md' imageUrl={false} />)

    expect(snpsht).toMatchSnapshot()
  })
})
