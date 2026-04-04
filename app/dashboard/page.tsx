'use client'

import { useState } from 'react'
import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import CharacterCreator from '@/components/CharacterCreator'
import CharacterGallery from '@/components/CharacterGallery'
import BatchGenerator from '@/components/BatchGenerator'

export default function Dashboard() {
  const [activeTab, setActiveTab] = useState('create')

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900">
      {/* Navigation */}
      <nav className="border-b border-purple-500/20 bg-slate-900/50 backdrop-blur-sm">
        <div className="max-w-7xl mx-auto px-4 py-4 flex items-center justify-between">
          <h1 className="text-2xl font-bold bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
            Anime Generator
          </h1>
          <div className="flex gap-4">
            <Link href="/dashboard/profile">
              <Button variant="outline" size="sm">
                Profile
              </Button>
            </Link>
            <Button variant="outline" size="sm">
              Sign Out
            </Button>
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 py-8">
        <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
          <TabsList className="grid w-full max-w-md grid-cols-3 bg-slate-800/50 border border-purple-500/30">
            <TabsTrigger value="create" className="data-[state=active]:bg-gradient-to-r data-[state=active]:from-purple-600 data-[state=active]:to-pink-600">
              Create Character
            </TabsTrigger>
            <TabsTrigger value="gallery" className="data-[state=active]:bg-gradient-to-r data-[state=active]:from-purple-600 data-[state=active]:to-pink-600">
              Gallery
            </TabsTrigger>
            <TabsTrigger value="batch" className="data-[state=active]:bg-gradient-to-r data-[state=active]:from-purple-600 data-[state=active]:to-pink-600">
              Batch
            </TabsTrigger>
          </TabsList>

          <div className="mt-8">
            <TabsContent value="create">
              <CharacterCreator />
            </TabsContent>

            <TabsContent value="gallery">
              <CharacterGallery />
            </TabsContent>

            <TabsContent value="batch">
              <BatchGenerator />
            </TabsContent>
          </div>
        </Tabs>
      </div>
    </div>
  )
}
