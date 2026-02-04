import { render, screen } from '@testing-library/react'
import { describe, it, expect } from 'vitest'
import { ObjectiveList } from '../../../src/features/objective-planning/ObjectiveList'
import type { Objective } from '../../../src/types'
import React from 'react'

const mockObjectives: Objective[] = [
  { id: '1', title: 'Goal 1', weight: 50, status: 'Draft', userId: '1', description: '', progress: 0 }
]

describe('ObjectiveList', () => {
  it('renders objectives', () => {
    render(<ObjectiveList objectives={mockObjectives} />)
    expect(screen.getByText('Goal 1')).toBeInTheDocument()
    expect(screen.getByText('50%')).toBeInTheDocument()
  })
})
