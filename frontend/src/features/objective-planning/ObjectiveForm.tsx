import { useState } from 'react'

interface Props {
  onSubmit: (data: { title: string; weight: number }) => void
}

export function ObjectiveForm({ onSubmit }: Props) {
  const [title, setTitle] = useState('')
  const [weight, setWeight] = useState(0)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!title) return
    onSubmit({ title, weight })
    setTitle('')
    setWeight(0)
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div>
        <label htmlFor="title" className="block text-sm font-medium text-gray-700 mb-1">Objective Title</label>
        <input 
          id="title" 
          value={title} 
          onChange={e => setTitle(e.target.value)} 
          className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
          placeholder="e.g., Increase Q1 Revenue"
        />
      </div>
      <div>
        <label htmlFor="weight" className="block text-sm font-medium text-gray-700 mb-1">Weight (%)</label>
        <input 
          id="weight" 
          type="number" 
          min="0"
          max="100"
          value={weight} 
          onChange={e => setWeight(Number(e.target.value))} 
          className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
        />
      </div>
      <div className="flex justify-end">
        <button 
            type="submit" 
            className="bg-white text-indigo-600 border border-indigo-600 px-4 py-2 rounded-md hover:bg-indigo-50 transition duration-300 font-medium"
        >
            + Add to List
        </button>
      </div>
    </form>
  )
}