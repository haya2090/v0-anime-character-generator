import { NextRequest, NextResponse } from 'next/server'
import { createClient } from '@/lib/supabase/server'

export async function POST(request: NextRequest) {
  try {
    const supabase = await createClient()
    
    const { data: { user }, error: authError } = await supabase.auth.getUser()
    if (authError || !user) {
      return NextResponse.json(
        { error: 'Unauthorized' },
        { status: 401 }
      )
    }

    const { characterIds, format } = await request.json()

    if (!characterIds || !Array.isArray(characterIds)) {
      return NextResponse.json(
        { error: 'Character IDs are required' },
        { status: 400 }
      )
    }

    // Fetch characters
    const { data: characters, error: fetchError } = await supabase
      .from('characters')
      .select('*')
      .in('id', characterIds)
      .eq('user_id', user.id)

    if (fetchError || !characters) {
      return NextResponse.json(
        { error: 'Failed to fetch characters' },
        { status: 500 }
      )
    }

    let content = ''
    const filename = `anime-characters-export.${format === 'json' ? 'json' : 'txt'}`

    if (format === 'json') {
      content = JSON.stringify(characters, null, 2)
    } else {
      // Text format
      content = characters.map((char: any) => `
ANIME CHARACTER SHEET
=====================

Name: ${char.name}
Created: ${new Date(char.created_at).toLocaleDateString()}

APPEARANCE
----------
Hair Color: ${char.hair_color}
Hair Style: ${char.hair_style}
Eye Color: ${char.eye_color}
Clothing Style: ${char.clothing_style}

PERSONALITY
-----------
Traits: ${char.personality_traits?.join(', ') || 'N/A'}

BACKGROUND
----------
${char.background_story}

=====================
`).join('\n')
    }

    return NextResponse.json({
      success: true,
      content,
      filename,
      format
    })
  } catch (error) {
    console.error('Export error:', error)
    return NextResponse.json(
      { error: 'Export failed' },
      { status: 500 }
    )
  }
}
