import { describe, it, expect, vi } from 'vitest'
import { getObjectives } from './objectiveService'

global.fetch = vi.fn()

describe('objectiveService', () => {
  it('getObjectives should return data', async () => {
    const mockData = [{ id: '1', title: 'Test' }]
    vi.mocked(fetch).mockResolvedValueOnce({
      ok: true,
      json: async () => mockData,
    } as Response)

    const result = await getObjectives()
    expect(result).toEqual(mockData)
  })
})
