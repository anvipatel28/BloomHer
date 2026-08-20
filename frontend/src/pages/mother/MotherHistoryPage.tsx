import { PageHeader } from '@/components/PageHeader'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { checkIns } from '@/data/mock'

export function MotherHistoryPage() {
  return (
    <div>
      <PageHeader
        eyebrow="Screening history"
        title="Your previous check-ins"
        description="This list is a memory of what you chose to share. It does not include clinical scores or diagnostic labels."
      />
      <div className="grid gap-4">
        {checkIns.map((item) => (
          <Card key={item.id}>
            <CardHeader>
              <CardTitle>{item.date}</CardTitle>
              <CardDescription>
                {item.sharedWithCareTeam
                  ? 'Shared with your ASHA worker'
                  : 'Kept as a personal record in this demo'}
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-2 text-sm leading-relaxed text-ink-muted">
              <p>{item.sleepNote}</p>
              <p>{item.moodNote}</p>
              <p>{item.supportNote}</p>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  )
}
