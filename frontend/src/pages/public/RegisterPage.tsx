import { useState, type FormEvent } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { PageHeader } from '@/components/PageHeader'
import { SafetyNotice } from '@/components/SafetyNotice'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Select } from '@/components/ui/select'
import { useAuth } from '@/context/AuthContext'
import { roleHomePath } from '@/data/mock'
import type { UserRole } from '@/types'

export function RegisterPage() {
  const { signIn } = useAuth()
  const navigate = useNavigate()
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [role, setRole] = useState<UserRole>('mother')

  function onSubmit(event: FormEvent) {
    event.preventDefault()
    signIn(role, name, email)
    navigate(roleHomePath[role])
  }

  return (
    <div className="mx-auto max-w-xl px-4 py-12 sm:px-6">
      <PageHeader
        eyebrow="Registration"
        title="Create a demo profile"
        description="This form only stores a name, email, and role in your browser so you can tour the interface. No account is created on a server."
      />
      <Card className="p-6">
        <form className="grid gap-4" onSubmit={onSubmit}>
          <div>
            <Label htmlFor="name">Full name</Label>
            <Input
              id="name"
              value={name}
              onChange={(event) => setName(event.target.value)}
              required
              placeholder="Your name"
            />
          </div>
          <div>
            <Label htmlFor="email">Email</Label>
            <Input
              id="email"
              type="email"
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              required
              placeholder="you@example.com"
            />
          </div>
          <div>
            <Label htmlFor="role">I am registering as</Label>
            <Select
              id="role"
              value={role}
              onChange={(event) => setRole(event.target.value as UserRole)}
            >
              <option value="mother">Mother</option>
              <option value="asha">ASHA worker</option>
              <option value="professional">Healthcare professional</option>
            </Select>
          </div>
          <Button type="submit" className="mt-2">
            Enter BloomHer
          </Button>
        </form>
        <p className="mt-4 text-sm text-ink-muted">
          Already exploring the demo?{' '}
          <Link to="/login" className="text-lavender underline-offset-2 hover:underline">
            Sign in
          </Link>
        </p>
      </Card>
      <div className="mt-6">
        <SafetyNotice compact />
      </div>
    </div>
  )
}
