import { NextRequest, NextResponse } from 'next/server'
import { createClient } from '@/lib/supabase/server'

const hairColors = ['Black', 'Brown', 'Blonde', 'Red', 'Purple', 'Blue', 'Pink', 'Silver']
const hairStyles = ['Long Straight', 'Long Curly', 'Short Bob', 'Twin Tails', 'Braid', 'Wavy', 'Spiky']
const eyeColors = ['Brown', 'Blue', 'Green', 'Purple', 'Red', 'Gold']
const clothingStyles = ['School Uniform', 'Casual', 'Fantasy Outfit', 'Kimono', 'Modern Casual']
const personalities = ['Cheerful', 'Mysterious', 'Calm', 'Energetic', 'Shy']
const names = ['Yuki', 'Sakura', 'Hana', 'Kenji', 'Takeshi', 'Aiko', 'Emiko', 'Haruka']

function getRandomItem(arr: string[]): string {
  return arr[Math.floor(Math.random() * arr.length)]
}

function generateRandomCharacter() {
  return {
    name: getRandomItem(names),
    hairColor: getRandomItem(hairColors),
    hairStyle: getRandomItem(hairStyles),
    eyeColor: getRandomItem(eyeColors),
    clothingStyle: getRandomItem(clothingStyles),
    personalityTraits: [getRandomItem(personalities), getRandomItem(personalities)],
    backgroundStory: 'A character generated through batch creation with unique characteristics.',
  }
}

export async function POST(request: NextRequest) {
  try {
    const supabase = await createClient()
    
    // Get authenticated user
    const { data: { user }, error: authError } = await supabase.auth.getUser()
    if (authError || !user) {
      return NextResponse.json(
        { error: 'Unauthorized' },
        { status: 401 }
      )
    }

    const { count } = await request.json()
    const validCount = Math.min(10, Math.max(1, count || 1))

    const results = []

    // Generate random characters
    for (let i = 0; i < validCount; i++) {
      const character = generateRandomCharacter()
      results.push({
        name: character.name,
        imageUrl: 'https://via.placeholder.com/400x500?text=' + character.name, // Placeholder
        ...character
      })
    }

    return NextResponse.json({
      success: true,
      count: validCount,
      results: results,
    })
  } catch (error) {
    console.error('Batch generation error:', error)
    return NextResponse.json(
      { error: 'Failed to generate batch' },
      { status: 500 }
    )
  }
}
