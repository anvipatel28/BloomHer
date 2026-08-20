import { Link } from 'react-router-dom'
import { PageHeader } from '@/components/PageHeader'
import { StatusBadge } from '@/components/StatusBadge'
import { Card } from '@/components/ui/card'
import { mothers } from '@/data/mock'

export function AshaMothersPage() {
  return (
    <div>
      <PageHeader
        eyebrow="My mothers"
        title="Families you support"
        description="This caseload is fictional demo data for Sitapur wards. Status describes next steps, not a clinical finding."
      />
      <div className="grid gap-3">
        {mothers.map((mother) => (
          <Link key={mother.id} to={`/asha/mothers/${mother.id}`}>
            <Card className="flex flex-col gap-3 p-5 transition hover:border-lavender/40 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <p className="font-medium">{mother.name}</p>
                <p className="text-sm text-ink-muted">
                  Age {mother.age} · {mother.stageLabel} · {mother.village}
                </p>
                <p className="mt-1 text-sm text-ink-muted">Last check-in {mother.lastCheckIn}</p>
              </div>
              <StatusBadge status={mother.supportStatus} />
            </Card>
          </Link>
        ))}
      </div>
    </div>
  )
}
