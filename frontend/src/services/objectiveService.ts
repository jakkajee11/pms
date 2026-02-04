import type { Objective } from '../types'

const API_URL = 'http://localhost:5002/api'

export async function getObjectives(): Promise<Objective[]> {
  const response = await fetch(`${API_URL}/objectives`)
  if (!response.ok) {
    throw new Error('Failed to fetch objectives')
  }
  return response.json()
}

export async function submitObjectives(objectives: Objective[]): Promise<Objective[]> {
  const response = await fetch(`${API_URL}/objectives`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(objectives),
  })
  if (!response.ok) {
    throw new Error('Failed to submit objectives')
  }
  return response.json()
}
