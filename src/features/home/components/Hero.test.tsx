import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'

import { Hero } from '@/features/home/components/Hero'

describe('Hero', () => {
  it('renders the candidate identity and primary calls to action', () => {
    render(<Hero />)

    expect(screen.getByRole('heading', { name: /ship hard systems/i })).toBeInTheDocument()
    expect(screen.getByRole('link', { name: /view case files/i })).toHaveAttribute('href', '#work')
    expect(screen.getByRole('link', { name: /get in touch/i })).toHaveAttribute(
      'href',
      'mailto:idansagi@gmail.com',
    )
  })
})
