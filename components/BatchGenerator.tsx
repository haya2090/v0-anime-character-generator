'use client'

import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { FieldGroup, FieldLabel } from '@/components/ui/field'
import { Spinner } from '@/components/ui/spinner'

export default function BatchGenerator() {
  const [count, setCount] = useState(1)
  const [isGenerating, setIsGenerating] = useState(false)
  const [results, setResults] = useState<any[]>([])

  const handleGenerate = async () => {
    setIsGenerating(true)
    try {
      const response = await fetch('/api/batch-generate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ count })
      })
      if (!response.ok) {
        throw new Error('Failed to generate batch')
      }
      const data = await response.json()
      setResults(data.results || [])
    } catch (error) {
      console.error('Error in batch generation:', error)
      alert('Batch generation failed. Please try again.')
    } finally {
      setIsGenerating(false)
    }
  }

  const handleExport = async (format: 'json' | 'txt') => {
    if (results.length === 0) {
      alert('No characters to export')
      return
    }

    try {
      const response = await fetch('/api/export', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          characterIds: results.map(r => r.id).filter(Boolean),
          format
        })
      })
      const data = await response.json()
      
      if (data.content) {
        const element = document.createElement('a')
        element.setAttribute('href', `data:text/${format};charset=utf-8,${encodeURIComponent(data.content)}`)
        element.setAttribute('download', data.filename)
        element.style.display = 'none'
        document.body.appendChild(element)
        element.click()
        document.body.removeChild(element)
      }
    } catch (error) {
      console.error('Export error:', error)
      alert('Export failed. Please try again.')
    }
  }

  return (
    <div className="space-y-8">
      <div className="bg-slate-800/50 border border-purple-500/30 rounded-lg p-8">
        <h2 className="text-2xl font-bold text-white mb-6">Batch Character Generation</h2>

        <div className="space-y-6 max-w-md">
          <FieldGroup>
            <FieldLabel className="text-white">Number of Characters to Generate</FieldLabel>
            <Input
              type="number"
              min="1"
              max="10"
              value={count}
              onChange={(e) => setCount(Math.min(10, Math.max(1, parseInt(e.target.value) || 1)))}
              className="bg-slate-700/50 border-purple-500/30 text-white"
            />
            <p className="text-sm text-purple-300 mt-2">Generate up to 10 random anime characters at once</p>
          </FieldGroup>

          <Button
            onClick={handleGenerate}
            disabled={isGenerating}
            className="w-full bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-white"
          >
            {isGenerating ? (
              <>
                <Spinner className="mr-2 h-4 w-4" />
                Generating {count} Characters...
              </>
            ) : (
              `Generate ${count} Characters`
            )}
          </Button>
        </div>
      </div>

      {results.length > 0 && (
        <div className="space-y-6">
          <div className="flex justify-between items-center">
            <h3 className="text-xl font-bold text-white">Generated Characters ({results.length})</h3>
            <div className="flex gap-2">
              <Button 
                size="sm"
                variant="outline"
                className="border-purple-500 text-purple-300"
                onClick={() => handleExport('json')}
              >
                Export JSON
              </Button>
              <Button 
                size="sm"
                variant="outline"
                className="border-purple-500 text-purple-300"
                onClick={() => handleExport('txt')}
              >
                Export Text
              </Button>
            </div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {results.map((result, idx) => (
              <div key={idx} className="bg-slate-800/50 border border-purple-500/30 rounded-lg overflow-hidden">
                {result.imageUrl && result.imageUrl.includes('placeholder') === false && (
                  <img src={result.imageUrl} alt={result.name} className="w-full h-64 object-cover" />
                )}
                <div className="p-4 space-y-3">
                  <div>
                    <h4 className="text-lg font-semibold text-white">{result.name}</h4>
                    <p className="text-xs text-purple-400 mt-1">
                      {result.hairColor} {result.hairStyle} • {result.eyeColor} eyes
                    </p>
                  </div>
                  <p className="text-sm text-purple-200">{result.clothingStyle}</p>
                  <Button className="w-full bg-gradient-to-r from-green-600 to-emerald-600 hover:from-green-700 hover:to-emerald-700">
                    Save Character
                  </Button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  )
}
