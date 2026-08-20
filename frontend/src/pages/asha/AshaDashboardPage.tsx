import { Link } from 'react-router-dom'
import { CalendarDays, Stethoscope, Users } from 'lucide-react'
import { PageHeader } from '@/components/PageHeader'
import { StatCard } from '@/components/StatCard'
import { StatusBadge } from '@/components/StatusBadge'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { useAuth } from '@/context/AuthContext'
import { followUps, mothers, referrals } from '@/data/mock'

export function AshaDashboardPage() {
  const { user } = useAuth()
  const upcoming = followUps.filter((item) => item.status === 'upcoming')

  return (
    <div>
      <PageHeader
        eyebrow="ASHA dashboard"
        title={`Namaste, ${user?.name.split(' ')[0] ?? 'ASHA'}`}
        description="Your caseload for this demo. Use these lists to plan visits and referrals. BloomHer does not rank mothers by illness."
      />

      <div className="grid gap-4 md:grid-cols-3">
        <StatCard label="Mothers in your area" value={String(mothers.length)} icon={Users} />
        <StatCard label="Upcoming follow-ups" value={String(upcoming.length)} icon={CalendarDays} />
        <StatCard label="Open referrals" value={String(referrals.length)} icon={Stethoscope} />
      </div>

      <Card className="mt-6">
        <CardHeader className="flex flex-row items-center justify-between">
          <CardTitle>Mothers who asked for contact</CardTitle>
          <Link to="/asha/mothers">
            <Button size="sm" variant="secondary">
              View all
            </Button>
          </Link>
        </CardHeader>
        <CardContent className="grid gap-3">
          {mothers.slice(0, 3).map((mother) => (
            <Link
              key={mother.id}
              to={`/asha/mothers/${mother.id}`}
              className="flex flex-col gap-2 rounded-2xl bg-canvas px-4 py-4 sm:flex-row sm:items-center sm:justify-between"
            >
              <div>
                <p className="font-medium">{mother.name}</p>
                <p className="text-sm text-ink-muted">
                  {mother.stageLabel} · {mother.village}
                </p>
              </div>
              <StatusBadge status={mother.supportStatus} />
            </Link>
          ))}
        </CardContent>
      </Card>
    </div>
  )
}
