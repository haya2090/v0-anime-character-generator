'use client'

import { useEffect, useState } from 'react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { FieldGroup, FieldLabel } from '@/components/ui/field'
import { Spinner } from '@/components/ui/spinner'

interface UserProfile {
  id: string
  display_name: string
  email: string
  created_at: string
}

export default function ProfilePage() {
  const [profile, setProfile] = useState<UserProfile | null>(null)
  const [isLoading, setIsLoading] = useState(true)
  const [displayName, setDisplayName] = useState('')
  const [isSaving, setIsSaving] = useState(false)

  useEffect(() => {
    // TODO: Fetch profile from API
    setIsLoading(false)
  }, [])

  const handleSaveProfile = async () => {
    setIsSaving(true)
    try {
      // TODO: Save profile to API
      console.log('Saving profile:', { displayName })
    } catch (error) {
      console.error('Error saving profile:', error)
    } finally {
      setIsSaving(false)
    }
  }

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 flex items-center justify-center">
        <Spinner className="h-8 w-8" />
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900">
      <div className="max-w-2xl mx-auto px-4 py-8">
        <h1 className="text-3xl font-bold text-white mb-8">Profile Settings</h1>

        <div className="bg-slate-800/50 border border-purple-500/30 rounded-lg p-8 space-y-6">
          <FieldGroup>
            <FieldLabel className="text-white">Display Name</FieldLabel>
            <Input
              value={displayName}
              onChange={(e) => setDisplayName(e.target.value)}
              placeholder="Your display name"
              className="bg-slate-700/50 border-purple-500/30 text-white"
            />
          </FieldGroup>

          <FieldGroup>
            <FieldLabel className="text-white">Email</FieldLabel>
            <Input
              type="email"
              value={profile?.email || ''}
              disabled
              className="bg-slate-700/50 border-purple-500/30 text-purple-300"
            />
            <p className="text-sm text-purple-400">Email cannot be changed</p>
          </FieldGroup>

          <FieldGroup>
            <FieldLabel className="text-white">Member Since</FieldLabel>
            <p className="text-purple-200">{profile ? new Date(profile.created_at).toLocaleDateString() : 'Loading...'}</p>
          </FieldGroup>

          <div className="flex gap-4">
            <Button
              onClick={handleSaveProfile}
              disabled={isSaving}
              className="bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700"
            >
              {isSaving ? (
                <>
                  <Spinner className="mr-2 h-4 w-4" />
                  Saving...
                </>
              ) : (
                'Save Changes'
              )}
            </Button>
            <Button variant="outline" className="border-purple-500 text-purple-300">
              Cancel
            </Button>
          </div>

          <div className="border-t border-purple-500/20 pt-6">
            <h3 className="text-lg font-semibold text-white mb-4">Danger Zone</h3>
            <Button variant="outline" className="border-red-500/30 text-red-400 hover:bg-red-950/20">
              Delete Account
            </Button>
          </div>
        </div>
      </div>
    </div>
  )
}
