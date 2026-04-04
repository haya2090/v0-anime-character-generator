'use client'

import { useEffect, useState } from 'react'
import { Button } from '@/components/ui/button'
import { Empty } from '@/components/ui/empty'
import CharacterSheetExport from './CharacterSheetExport'
import { Spinner } from '@/components/ui/spinner'
import { Character } from '@/lib/db'

export default function CharacterGallery() {
  const [characters, setCharacters] = useState<any[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const [selectedCharacter, setSelectedCharacter] = useState<Character | null>(null)

  useEffect(() => {
    fetchCharacters()
  }, [])

  const fetchCharacters = async () => {
    try {
      const response = await fetch('/api/characters')
      const data = await response.json()
      setCharacters(data.characters || [])
    } catch (error) {
      console.error('Error fetching characters:', error)
    } finally {
      setIsLoading(false)
    }
  }

  const handleDelete = async (characterId: string) => {
    if (!confirm('Are you sure you want to delete this character?')) return

    try {
      const response = await fetch(`/api/characters?id=${characterId}`, {
        method: 'DELETE'
      })
      if (response.ok) {
        setCharacters(characters.filter(c => c.id !== characterId))
      }
    } catch (error) {
      console.error('Error deleting character:', error)
    }
  }

  if (isLoading) {
    return (
      <div className="flex items-center justify-center min-h-96">
        <Spinner className="h-8 w-8" />
      </div>
    )
  }

  if (characters.length === 0) {
    return (
      <Empty>
        <div className="text-center space-y-4">
          <div className="text-6xl">📸</div>
          <h3 className="text-xl font-semibold text-white">No Characters Yet</h3>
          <p className="text-purple-200">Create your first character to see it in the gallery</p>
        </div>
      </Empty>
    )
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {characters.map((character) => (
        <div key={character.id} className="bg-slate-800/50 border border-purple-500/30 rounded-lg overflow-hidden hover:border-purple-500/60 transition flex flex-col">
          {character.generated_images?.[0]?.image_url && (
            <img 
              src={character.generated_images[0].image_url} 
              alt={character.name} 
              className="w-full h-64 object-cover" 
            />
          )}
          <div className="p-4 space-y-3 flex-1 flex flex-col">
            <div>
              <h3 className="text-lg font-semibold text-white">{character.name}</h3>
              <p className="text-xs text-purple-400 mt-1">
                {character.hair_color} {character.hair_style} • {character.eye_color} eyes
              </p>
            </div>
            <p className="text-sm text-purple-200 flex-1">{character.background_story}</p>
            <div className="flex gap-2 pt-2">
              <Button 
                variant="outline" 
                size="sm" 
                className="flex-1 border-purple-500 text-purple-300"
                onClick={() => setSelectedCharacter(character)}
              >
                Details
              </Button>
              <Button 
                variant="outline" 
                size="sm" 
                className="flex-1 border-red-500/30 text-red-400 hover:bg-red-950/20"
                onClick={() => handleDelete(character.id)}
              >
                Delete
              </Button>
            </div>
          </div>
        </div>
      ))}
    </div>
  )
}
