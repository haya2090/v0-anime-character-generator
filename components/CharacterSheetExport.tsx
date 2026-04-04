'use client'

import { Button } from '@/components/ui/button'
import { exportCharacterAsJSON, exportCharacterAsText, Character } from '@/lib/db'

interface CharacterSheetExportProps {
  character: Character
}

export default function CharacterSheetExport({ character }: CharacterSheetExportProps) {
  const handleExportJSON = () => {
    const jsonData = exportCharacterAsJSON(character)
    downloadFile(jsonData, `${character.name}-character.json`, 'application/json')
  }

  const handleExportText = () => {
    const textData = exportCharacterAsText(character)
    downloadFile(textData, `${character.name}-character.txt`, 'text/plain')
  }

  const downloadFile = (content: string, filename: string, type: string) => {
    const element = document.createElement('a')
    element.setAttribute('href', `data:${type};charset=utf-8,${encodeURIComponent(content)}`)
    element.setAttribute('download', filename)
    element.style.display = 'none'
    document.body.appendChild(element)
    element.click()
    document.body.removeChild(element)
  }

  return (
    <div className="space-y-3">
      <h4 className="font-semibold text-white">Export Character Sheet</h4>
      <div className="flex gap-2">
        <Button
          onClick={handleExportText}
          variant="outline"
          size="sm"
          className="flex-1 border-purple-500 text-purple-300 hover:bg-purple-950"
        >
          Export as Text
        </Button>
        <Button
          onClick={handleExportJSON}
          variant="outline"
          size="sm"
          className="flex-1 border-purple-500 text-purple-300 hover:bg-purple-950"
        >
          Export as JSON
        </Button>
      </div>
    </div>
  )
}
