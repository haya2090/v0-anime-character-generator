import { createClient } from '@/lib/supabase/server'

export interface Character {
  id: string
  user_id: string
  name: string
  hair_color: string
  hair_style: string
  eye_color: string
  clothing_style: string
  personality_traits: string[]
  background_story: string
  created_at: string
  updated_at: string
}

export interface GeneratedImage {
  id: string
  user_id: string
  character_id: string
  image_url: string
  prompt_used: string
  replicate_id?: string
  created_at: string
}

// Fetch user's characters
export async function getUserCharacters(userId: string): Promise<Character[]> {
  const supabase = await createClient()
  
  const { data, error } = await supabase
    .from('characters')
    .select('*')
    .eq('user_id', userId)
    .order('created_at', { ascending: false })

  if (error) {
    console.error('Error fetching characters:', error)
    return []
  }

  return data || []
}

// Fetch character with images
export async function getCharacterWithImages(characterId: string) {
  const supabase = await createClient()
  
  const { data, error } = await supabase
    .from('characters')
    .select(`
      *,
      generated_images (*)
    `)
    .eq('id', characterId)
    .single()

  if (error) {
    console.error('Error fetching character:', error)
    return null
  }

  return data
}

// Save character
export async function saveCharacter(character: Omit<Character, 'id' | 'created_at' | 'updated_at'>) {
  const supabase = await createClient()
  
  const { data, error } = await supabase
    .from('characters')
    .insert([character])
    .select()
    .single()

  if (error) {
    console.error('Error saving character:', error)
    throw error
  }

  return data
}

// Update character
export async function updateCharacter(id: string, updates: Partial<Character>) {
  const supabase = await createClient()
  
  const { data, error } = await supabase
    .from('characters')
    .update(updates)
    .eq('id', id)
    .select()
    .single()

  if (error) {
    console.error('Error updating character:', error)
    throw error
  }

  return data
}

// Delete character
export async function deleteCharacter(id: string) {
  const supabase = await createClient()
  
  const { error } = await supabase
    .from('characters')
    .delete()
    .eq('id', id)

  if (error) {
    console.error('Error deleting character:', error)
    throw error
  }
}

// Save generated image
export async function saveGeneratedImage(image: Omit<GeneratedImage, 'id' | 'created_at'>) {
  const supabase = await createClient()
  
  const { data, error } = await supabase
    .from('generated_images')
    .insert([image])
    .select()
    .single()

  if (error) {
    console.error('Error saving image:', error)
    throw error
  }

  return data
}

// Export character as JSON
export function exportCharacterAsJSON(character: Character) {
  return JSON.stringify(character, null, 2)
}

// Export character as text sheet
export function exportCharacterAsText(character: Character): string {
  return `
ANIME CHARACTER SHEET
=====================

Name: ${character.name}
Created: ${new Date(character.created_at).toLocaleDateString()}

APPEARANCE
----------
Hair Color: ${character.hair_color}
Hair Style: ${character.hair_style}
Eye Color: ${character.eye_color}
Clothing Style: ${character.clothing_style}

PERSONALITY
-----------
Traits: ${character.personality_traits.join(', ')}

BACKGROUND
----------
${character.background_story}

=====================
Generated at: ${new Date().toLocaleString()}
`
}
