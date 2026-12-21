import { describe, expect, it } from 'vitest'

import { cn } from '@/lib/utils'

describe('cn', () => {
  it('merges conditional classes', () => {
    expect(cn('px-2', null, undefined, 'px-4')).toBe('px-4')
  })
})
