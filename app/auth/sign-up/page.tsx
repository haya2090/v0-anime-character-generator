import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { FieldGroup, FieldLabel } from '@/components/ui/field'

export default function SignUpPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 flex items-center justify-center px-4">
      <div className="w-full max-w-md">
        <div className="bg-slate-800/50 border border-purple-500/30 rounded-lg backdrop-blur-sm p-8 space-y-6">
          <div className="space-y-2">
            <h1 className="text-3xl font-bold text-white">Create Account</h1>
            <p className="text-purple-200">Join us to start creating anime characters</p>
          </div>

          <form className="space-y-4">
            <FieldGroup>
              <FieldLabel className="text-white">Display Name</FieldLabel>
              <Input
                type="text"
                placeholder="Your name"
                className="bg-slate-700/50 border-purple-500/30 text-white placeholder:text-purple-300/50"
              />
            </FieldGroup>

            <FieldGroup>
              <FieldLabel className="text-white">Email</FieldLabel>
              <Input
                type="email"
                placeholder="your@email.com"
                className="bg-slate-700/50 border-purple-500/30 text-white placeholder:text-purple-300/50"
              />
            </FieldGroup>

            <FieldGroup>
              <FieldLabel className="text-white">Password</FieldLabel>
              <Input
                type="password"
                placeholder="••••••••"
                className="bg-slate-700/50 border-purple-500/30 text-white placeholder:text-purple-300/50"
              />
            </FieldGroup>

            <FieldGroup>
              <FieldLabel className="text-white">Confirm Password</FieldLabel>
              <Input
                type="password"
                placeholder="••••••••"
                className="bg-slate-700/50 border-purple-500/30 text-white placeholder:text-purple-300/50"
              />
            </FieldGroup>

            <Button className="w-full bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-white">
              Create Account
            </Button>
          </form>

          <div className="relative">
            <div className="absolute inset-0 flex items-center">
              <div className="w-full border-t border-purple-500/30"></div>
            </div>
            <div className="relative flex justify-center text-sm">
              <span className="px-2 bg-slate-800/50 text-purple-300">Already have an account?</span>
            </div>
          </div>

          <Link href="/auth/login">
            <Button variant="outline" className="w-full border-purple-500 text-purple-300 hover:bg-purple-950">
              Sign In
            </Button>
          </Link>
        </div>
      </div>
    </div>
  )
}
