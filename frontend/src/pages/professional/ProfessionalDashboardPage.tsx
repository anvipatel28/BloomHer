import { Link } from 'react-router-dom'
import { ClipboardList, MessagesSquare, Users } from 'lucide-react'
import { PageHeader } from '@/components/PageHeader'
import { SafetyNotice } from '@/components/SafetyNotice'
import { StatCard } from '@/components/StatCard'
import { Badge } from '@/components/ui/badge'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { useAuth } from '@/context/AuthContext'
import { referrals } from '@/data/mock'

const labels = {
  open: 'Open',
  in_review: 'In review',
  family_contacted: 'Family contacted',
  closed: 'Closed',
} as const

export function ProfessionalDashboardPage() {
  const { user } = useAuth()

  return (
    <div>
      <PageHeader
        eyebrow="Professional dashboard"
        title={`Hello, ${user?.name ?? 'Doctor'}`}
        description="These are families who asked for a clinician conversation. Review context, then use your own clinical judgement. BloomHer does not diagnose."
      />

      <div className="grid gap-4 md:grid-cols-3">
        <StatCard label="Referred cases" value={String(referrals.length)} icon={ClipboardList} />
        <StatCard label="Awaiting review" value="1" hint="Demo queue for this workspace." icon={MessagesSquare} />
        <StatCard label="Families contacted" value="1" icon={Users} />
      </div>

      <Card className="mt-6">
        <CardHeader className="flex flex-row items-center justify-between">
          <CardTitle>Latest referrals</CardTitle>
          <Link to="/professional/cases" className="text-sm text-lavender hover:underline">
            View all
          </Link>
        </CardHeader>
        <CardContent className="grid gap-3">
          {referrals.map((item) => (
            <Link
              key={item.id}
              to={`/professional/cases/${item.id}`}
              className="flex flex-col gap-2 rounded-2xl bg-canvas px-4 py-4 sm:flex-row sm:items-center sm:justify-between"
            >
              <div>
                <p className="font-medium">{item.motherName}</p>
                <p className="text-sm text-ink-muted">Referred by {item.referredBy}</p>
              </div>
              <Badge>{labels[item.status]}</Badge>
            </Link>
          ))}
        </CardContent>
      </Card>

      <div className="mt-6">
        <SafetyNotice />
      </div>
    </div>
  )
}
