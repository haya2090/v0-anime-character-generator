import { NextRequest, NextResponse } from 'next/server'
import { createClient } from '@/lib/supabase/server'

interface CharacterData {
  name: string
  hairColor: string
  hairStyle: string
  eyeColor: string
  clothingStyle: string
  personalityTraits: string[]
  backgroundStory: string
}

// Build prompt from character data
function buildPrompt(character: CharacterData): string {
  const traits = character.personalityTraits.join(', ')
  const prompt = `Beautiful anime character, portrait, ${character.name}, ${character.hairColor} ${character.hairStyle} hair, ${character.eyeColor} eyes, wearing ${character.clothingStyle}, ${traits} expression, detailed features, high quality, anime art style`
  return prompt
}

// Call Replicate API for image generation
async function generateImageWithReplicate(prompt: string): Promise<string> {
  const replicateToken = process.env.REPLICATE_API_TOKEN
  if (!replicateToken) {
    throw new Error('REPLICATE_API_TOKEN not set')
  }

  // Using a stable anime/manga model on Replicate
  const response = await fetch('https://api.replicate.com/v1/predictions', {
    method: 'POST',
    headers: {
      'Authorization': `Token ${replicateToken}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      version: '8afe434d46eb79b06c2fe10e03a92a20e70b4ecfa1c51b81f097dcb21e6e8ca3', // Stable Diffusion
      input: {
        prompt: prompt,
        negative_prompt: 'low quality, blurry, distorted',
        num_inference_steps: 50,
        guidance_scale: 7.5,
      }
    })
  })

  if (!response.ok) {
    throw new Error(`Replicate API error: ${response.statusText}`)
  }

  const prediction = await response.json()
  
  // Poll for completion
  let completed = false
  let imageUrl = ''
  let attempts = 0
  const maxAttempts = 60 // 2 minutes timeout

  while (!completed && attempts < maxAttempts) {
    const statusResponse = await fetch(`https://api.replicate.com/v1/predictions/${prediction.id}`, {
      headers: { 'Authorization': `Token ${replicateToken}` }
    })

    const status = await statusResponse.json()
    if (status.status === 'succeeded') {
      imageUrl = status.output?.[0] || ''
      completed = true
    } else if (status.status === 'failed') {
      throw new Error('Image generation failed')
    }

    if (!completed) {
      await new Promise(resolve => setTimeout(resolve, 2000))
      attempts++
    }
  }

  if (!completed) {
    throw new Error('Image generation timeout')
  }

  return imageUrl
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

    const character: CharacterData = await request.json()

    // Validate input
    if (!character.name) {
      return NextResponse.json(
        { error: 'Character name is required' },
        { status: 400 }
      )
    }

    // Build prompt
    const prompt = buildPrompt(character)

    // Generate image
    const imageUrl = await generateImageWithReplicate(prompt)

    // Save character and image to database
    const { data: characterData, error: charError } = await supabase
      .from('characters')
      .insert({
        user_id: user.id,
        name: character.name,
        hair_color: character.hairColor,
        hair_style: character.hairStyle,
        eye_color: character.eyeColor,
        clothing_style: character.clothingStyle,
        personality_traits: character.personalityTraits,
        background_story: character.backgroundStory,
      })
      .select()
      .single()

    if (charError) {
      console.error('Character save error:', charError)
      return NextResponse.json(
        { error: 'Failed to save character' },
        { status: 500 }
      )
    }

    // Save generated image
    const { error: imageError } = await supabase
      .from('generated_images')
      .insert({
        user_id: user.id,
        character_id: characterData.id,
        image_url: imageUrl,
        prompt_used: prompt,
      })

    if (imageError) {
      console.error('Image save error:', imageError)
    }

    return NextResponse.json({
      success: true,
      characterId: characterData.id,
      imageUrl: imageUrl,
    })
  } catch (error) {
    console.error('Image generation error:', error)
    return NextResponse.json(
      { error: 'Failed to generate image' },
      { status: 500 }
    )
  }
}
