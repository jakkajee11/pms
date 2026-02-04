import { render, screen, fireEvent } from '@testing-library/react'
import { describe, it, expect, vi } from 'vitest'
import { ObjectiveForm } from '../../../src/features/objective-planning/ObjectiveForm'
import React from 'react'

describe('ObjectiveForm', () => {
  it('calls onSubmit with objective data', () => {
    const onSubmit = vi.fn()
    render(<ObjectiveForm onSubmit={onSubmit} />)
    
    fireEvent.change(screen.getByLabelText(/Title/i), { target: { value: 'New Goal' } })
    fireEvent.change(screen.getByLabelText(/Weight/i), { target: { value: '50' } })
    fireEvent.click(screen.getByRole('button', { name: /Add/i }))

    expect(onSubmit).toHaveBeenCalledWith(expect.objectContaining({
      title: 'New Goal',
      weight: 50
    }))
  })
})
