'use client'

import { Character } from '@/lib/db'
import { Button } from '@/components/ui/button'
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog'
import CharacterSheetExport from './CharacterSheetExport'

interface CharacterDetailsProps {
  character: Character | null
  onClose: () => void
}

export default function CharacterDetails({ character, onClose }: CharacterDetailsProps) {
  if (!character) return null

  return (
    <Dialog open={!!character} onOpenChange={onClose}>
      <DialogContent className="max-w-2xl bg-slate-800/95 border-purple-500/30">
        <DialogHeader>
          <DialogTitle className="text-white text-2xl">{character.name}</DialogTitle>
        </DialogHeader>

        <div className="space-y-6">
          <div className="grid grid-cols-2 gap-4">
            <div className="bg-slate-700/50 p-4 rounded">
              <p className="text-purple-300 text-sm">Hair Color</p>
              <p className="text-white font-semibold">{character.hair_color}</p>
            </div>
            <div className="bg-slate-700/50 p-4 rounded">
              <p className="text-purple-300 text-sm">Hair Style</p>
              <p className="text-white font-semibold">{character.hair_style}</p>
            </div>
            <div className="bg-slate-700/50 p-4 rounded">
              <p className="text-purple-300 text-sm">Eye Color</p>
              <p className="text-white font-semibold">{character.eye_color}</p>
            </div>
            <div className="bg-slate-700/50 p-4 rounded">
              <p className="text-purple-300 text-sm">Clothing Style</p>
              <p className="text-white font-semibold">{character.clothing_style}</p>
            </div>
          </div>

          {character.personality_traits && character.personality_traits.length > 0 && (
            <div>
              <p className="text-purple-300 text-sm mb-2">Personality Traits</p>
              <div className="flex flex-wrap gap-2">
                {character.personality_traits.map((trait) => (
                  <span key={trait} className="bg-gradient-to-r from-purple-600/50 to-pink-600/50 text-white px-3 py-1 rounded-full text-sm">
                    {trait}
                  </span>
                ))}
              </div>
            </div>
          )}

          {character.background_story && (
            <div>
              <p className="text-purple-300 text-sm mb-2">Background Story</p>
              <p className="text-white bg-slate-700/50 p-4 rounded">{character.background_story}</p>
            </div>
          )}

          <div className="border-t border-purple-500/20 pt-6">
            <CharacterSheetExport character={character} />
          </div>

          <div className="flex gap-2">
            <Button 
              className="flex-1 bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700"
              onClick={onClose}
            >
              Close
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  )
}
