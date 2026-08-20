import { useState, type FormEvent } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { PageHeader } from '@/components/PageHeader'
import { SafetyNotice } from '@/components/SafetyNotice'
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { useAuth } from '@/context/AuthContext'
import { demoUsers, roleHomePath } from '@/data/mock'
import type { UserRole } from '@/types'

const roleOptions: { role: UserRole; label: string; detail: string }[] = [
  { role: 'mother', label: 'Mother', detail: demoUsers.mother.name },
  { role: 'asha', label: 'ASHA worker', detail: demoUsers.asha.name },
  { role: 'professional', label: 'Healthcare professional', detail: demoUsers.professional.name },
]

export function LoginPage() {
  const { signIn } = useAuth()
  const navigate = useNavigate()
  const [email, setEmail] = useState('ananya@demo.bloomher')
  const [role, setRole] = useState<UserRole>('mother')

  function enter(nextRole: UserRole) {
    signIn(nextRole)
    navigate(roleHomePath[nextRole])
  }

  function onSubmit(event: FormEvent) {
    event.preventDefault()
    signIn(role, undefined, email)
    navigate(roleHomePath[role])
  }

  return (
    <div className="mx-auto max-w-4xl px-4 py-12 sm:px-6">
      <PageHeader
        eyebrow="Sign in"
        title="Open a demo workspace"
        description="Authentication is mocked for this stage. Choose a role to walk through that experience. Nothing here is connected to a real clinic record."
      />

      <div className="grid gap-6 lg:grid-cols-[1fr_0.9fr]">
        <Card className="p-6">
          <form className="grid gap-4" onSubmit={onSubmit}>
            <div>
              <Label htmlFor="email">Email</Label>
              <Input
                id="email"
                type="email"
                value={email}
                onChange={(event) => setEmail(event.target.value)}
                required
              />
            </div>
            <div>
              <Label htmlFor="role">Role</Label>
              <div className="grid gap-2">
                {roleOptions.map((option) => (
                  <label
                    key={option.role}
                    className={`flex cursor-pointer items-center justify-between rounded-2xl border px-4 py-3 text-sm ${
                      role === option.role ? 'border-lavender bg-lavender-mist/60' : 'border-line'
                    }`}
                  >
                    <span>
                      <span className="font-medium">{option.label}</span>
                      <span className="mt-0.5 block text-ink-muted">{option.detail}</span>
                    </span>
                    <input
                      type="radio"
                      name="role"
                      className="accent-lavender"
                      checked={role === option.role}
                      onChange={() => setRole(option.role)}
                    />
                  </label>
                ))}
              </div>
            </div>
            <Button type="submit" className="mt-2">
              Continue
            </Button>
          </form>
          <p className="mt-4 text-sm text-ink-muted">
            New here?{' '}
            <Link to="/register" className="text-lavender underline-offset-2 hover:underline">
              Create a demo profile
            </Link>
          </p>
        </Card>

        <div className="grid gap-3 content-start">
          <p className="text-sm font-medium">Quick demo entry</p>
          {roleOptions.map((option) => (
            <Card key={option.role}>
              <CardContent className="flex items-center justify-between gap-3 py-5">
                <div>
                  <p className="font-medium">{option.label}</p>
                  <p className="text-sm text-ink-muted">{option.detail}</p>
                </div>
                <Button size="sm" variant="secondary" onClick={() => enter(option.role)}>
                  Enter
                </Button>
              </CardContent>
            </Card>
          ))}
          <SafetyNotice compact />
        </div>
      </div>
    </div>
  )
}
