'use client'

import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import { FieldGroup, FieldLabel } from '@/components/ui/field'
import { Spinner } from '@/components/ui/spinner'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'

const hairColors = ['Black', 'Brown', 'Blonde', 'Red', 'Purple', 'Blue', 'Pink', 'Silver', 'Green', 'White']
const hairStyles = ['Long Straight', 'Long Curly', 'Short Bob', 'Pixie', 'Twin Tails', 'Braid', 'Wavy', 'Spiky']
const eyeColors = ['Brown', 'Blue', 'Green', 'Purple', 'Red', 'Gold', 'Violet', 'Amber']
const clothingStyles = ['School Uniform', 'Casual', 'Fantasy Outfit', 'Kimono', 'Maid Outfit', 'Warrior Armor', 'Modern Casual', 'Cyberpunk']
const personalities = ['Cheerful', 'Mysterious', 'Calm', 'Energetic', 'Shy', 'Confident', 'Rebellious', 'Kind-hearted']

export default function CharacterCreator() {
  const [formData, setFormData] = useState({
    name: '',
    hairColor: '',
    hairStyle: '',
    eyeColor: '',
    clothingStyle: '',
    personalityTraits: [] as string[],
    backgroundStory: '',
  })

  const [isGenerating, setIsGenerating] = useState(false)
  const [generatedImage, setGeneratedImage] = useState<string | null>(null)

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target
    setFormData(prev => ({ ...prev, [name]: value }))
  }

  const handleSelectChange = (name: string, value: string) => {
    setFormData(prev => ({ ...prev, [name]: value }))
  }

  const handlePersonalityToggle = (trait: string) => {
    setFormData(prev => ({
      ...prev,
      personalityTraits: prev.personalityTraits.includes(trait)
        ? prev.personalityTraits.filter(t => t !== trait)
        : [...prev.personalityTraits, trait]
    }))
  }

  const handleGenerate = async () => {
    setIsGenerating(true)
    try {
      const response = await fetch('/api/generate-image', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData)
      })
      if (!response.ok) {
        throw new Error('Failed to generate image')
      }
      const data = await response.json()
      if (data.imageUrl) {
        setGeneratedImage(data.imageUrl)
      } else if (data.error) {
        alert('Error: ' + data.error)
      }
    } catch (error) {
      console.error('Error generating image:', error)
      alert('Failed to generate image. Please check your Replicate API token.')
    } finally {
      setIsGenerating(false)
    }
  }

  return (
    <div className="space-y-8">
      <div className="grid lg:grid-cols-2 gap-8">
        {/* Form Section */}
        <div className="bg-slate-800/50 border border-purple-500/30 rounded-lg p-8 space-y-6">
          <h2 className="text-2xl font-bold text-white">Character Details</h2>

          <FieldGroup>
            <FieldLabel className="text-white">Character Name</FieldLabel>
            <Input
              name="name"
              value={formData.name}
              onChange={handleInputChange}
              placeholder="Enter character name"
              className="bg-slate-700/50 border-purple-500/30 text-white"
            />
          </FieldGroup>

          <div className="grid grid-cols-2 gap-4">
            <FieldGroup>
              <FieldLabel className="text-white">Hair Color</FieldLabel>
              <Select value={formData.hairColor} onValueChange={(value) => handleSelectChange('hairColor', value)}>
                <SelectTrigger className="bg-slate-700/50 border-purple-500/30 text-white">
                  <SelectValue placeholder="Select color" />
                </SelectTrigger>
                <SelectContent>
                  {hairColors.map(color => (
                    <SelectItem key={color} value={color}>{color}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </FieldGroup>

            <FieldGroup>
              <FieldLabel className="text-white">Hair Style</FieldLabel>
              <Select value={formData.hairStyle} onValueChange={(value) => handleSelectChange('hairStyle', value)}>
                <SelectTrigger className="bg-slate-700/50 border-purple-500/30 text-white">
                  <SelectValue placeholder="Select style" />
                </SelectTrigger>
                <SelectContent>
                  {hairStyles.map(style => (
                    <SelectItem key={style} value={style}>{style}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </FieldGroup>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <FieldGroup>
              <FieldLabel className="text-white">Eye Color</FieldLabel>
              <Select value={formData.eyeColor} onValueChange={(value) => handleSelectChange('eyeColor', value)}>
                <SelectTrigger className="bg-slate-700/50 border-purple-500/30 text-white">
                  <SelectValue placeholder="Select color" />
                </SelectTrigger>
                <SelectContent>
                  {eyeColors.map(color => (
                    <SelectItem key={color} value={color}>{color}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </FieldGroup>

            <FieldGroup>
              <FieldLabel className="text-white">Clothing Style</FieldLabel>
              <Select value={formData.clothingStyle} onValueChange={(value) => handleSelectChange('clothingStyle', value)}>
                <SelectTrigger className="bg-slate-700/50 border-purple-500/30 text-white">
                  <SelectValue placeholder="Select style" />
                </SelectTrigger>
                <SelectContent>
                  {clothingStyles.map(style => (
                    <SelectItem key={style} value={style}>{style}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </FieldGroup>
          </div>

          <FieldGroup>
            <FieldLabel className="text-white">Personality Traits (select multiple)</FieldLabel>
            <div className="grid grid-cols-2 gap-2">
              {personalities.map(trait => (
                <button
                  key={trait}
                  onClick={() => handlePersonalityToggle(trait)}
                  className={`px-3 py-2 rounded text-sm transition ${
                    formData.personalityTraits.includes(trait)
                      ? 'bg-gradient-to-r from-purple-600 to-pink-600 text-white'
                      : 'bg-slate-700/50 border border-purple-500/30 text-purple-300 hover:border-purple-500/60'
                  }`}
                >
                  {trait}
                </button>
              ))}
            </div>
          </FieldGroup>

          <FieldGroup>
            <FieldLabel className="text-white">Background Story</FieldLabel>
            <Textarea
              name="backgroundStory"
              value={formData.backgroundStory}
              onChange={handleInputChange}
              placeholder="Write a brief background story for your character..."
              className="bg-slate-700/50 border-purple-500/30 text-white min-h-24"
            />
          </FieldGroup>

          <Button
            onClick={handleGenerate}
            disabled={isGenerating || !formData.name}
            className="w-full bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-white"
          >
            {isGenerating ? (
              <>
                <Spinner className="mr-2 h-4 w-4" />
                Generating...
              </>
            ) : (
              'Generate Character'
            )}
          </Button>
        </div>

        {/* Preview Section */}
        <div className="bg-slate-800/50 border border-purple-500/30 rounded-lg p-8 flex flex-col items-center justify-center min-h-96">
          {generatedImage ? (
            <div className="w-full space-y-4">
              <img src={generatedImage} alt={formData.name} className="w-full rounded-lg" />
              <Button 
                onClick={async () => {
                  // Character is already saved in the API during generation
                  alert('Character saved successfully!')
                  // Reset form
                  setFormData({
                    name: '',
                    hairColor: '',
                    hairStyle: '',
                    eyeColor: '',
                    clothingStyle: '',
                    personalityTraits: [],
                    backgroundStory: '',
                  })
                  setGeneratedImage(null)
                }}
                className="w-full bg-gradient-to-r from-green-600 to-emerald-600 hover:from-green-700 hover:to-emerald-700"
              >
                Confirm & Next Character
              </Button>
            </div>
          ) : (
            <div className="text-center space-y-4">
              <div className="text-6xl">🎨</div>
              <p className="text-purple-200">Fill in the form and generate your character image</p>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
