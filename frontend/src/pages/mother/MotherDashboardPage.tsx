import { Link } from 'react-router-dom'
import { BookOpen, ClipboardList, HeartPulse, Sparkles } from 'lucide-react'
import { PageHeader } from '@/components/PageHeader'
import { SafetyNotice } from '@/components/SafetyNotice'
import { StatCard } from '@/components/StatCard'
import { StatusBadge } from '@/components/StatusBadge'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { useAuth } from '@/context/AuthContext'
import { checkIns, followUps, mothers } from '@/data/mock'

export function MotherDashboardPage() {
  const { user } = useAuth()
  const mother = mothers[0]
  const nextFollowUp = followUps.find((item) => item.motherId === mother.id && item.status === 'upcoming')
  const latest = checkIns[0]

  return (
    <div>
      <PageHeader
        eyebrow="Mother dashboard"
        title={`Welcome back, ${user?.name.split(' ')[0] ?? 'there'}`}
        description="This is a private space to notice how you are doing and to see what support is already in motion. BloomHer does not decide if you have a medical condition."
        actions={
          <Link to="/mother/check-in">
            <Button>Start a check-in</Button>
          </Link>
        }
      />

      <div className="grid gap-4 md:grid-cols-3">
        <StatCard label="Last check-in" value={mother.lastCheckIn} hint="You can add another anytime." icon={HeartPulse} />
        <StatCard
          label="Next follow-up"
          value={nextFollowUp ? '21 Aug' : 'None'}
          hint={nextFollowUp?.reason}
          icon={ClipboardList}
        />
        <StatCard label="Resources ready" value="4" hint="Short reads chosen for pregnancy and postpartum." icon={BookOpen} />
      </div>

      <div className="mt-6 grid gap-4 lg:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>Your current support</CardTitle>
            <CardDescription>
              Status describes coordination, not a clinical result.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl bg-canvas px-4 py-4">
              <div>
                <p className="text-sm text-ink-muted">ASHA worker</p>
                <p className="font-medium">{mother.ashaName}</p>
              </div>
              <StatusBadge status={mother.supportStatus} />
            </div>
            <p className="text-sm leading-relaxed text-ink-muted">{mother.notes}</p>
            <Link to="/mother/follow-up">
              <Button variant="secondary" size="sm">
                View follow-up details
              </Button>
            </Link>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Latest check-in snapshot</CardTitle>
            <CardDescription>{latest.date} · shared in your own words</CardDescription>
          </CardHeader>
          <CardContent className="space-y-3 text-sm leading-relaxed text-ink-muted">
            <p>{latest.moodNote}</p>
            <p>{latest.sleepNote}</p>
            <div className="flex items-center gap-2 text-ink">
              <Sparkles className="h-4 w-4 text-lavender" aria-hidden="true" />
              No score was calculated. This remains a conversation record.
            </div>
          </CardContent>
        </Card>
      </div>

      <div className="mt-6">
        <SafetyNotice />
      </div>
    </div>
  )
}
