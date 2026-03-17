import { Badge } from '@new_components'
import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'

describe('Testing Badge', () => {
  it('Badge renders', () => {
    render(
      <Badge className='w-full' variant='primary-status-01' size='sm'>
        Test
      </Badge>,
    )

    expect(screen.getByText(/test/i)).toBeDefined()
  })

  it('Match Badge snapshot', () => {
    const snpsht = render(
      <Badge className='w-full' variant='primary-status-01' size='sm'>
        Test
      </Badge>,
    )

    expect(snpsht).toMatchSnapshot()
  })
})
