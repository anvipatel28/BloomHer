import { Clock } from 'lucide-react'
import { PageHeader } from '@/components/PageHeader'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { resources } from '@/data/mock'

export function MotherResourcesPage() {
  return (
    <div>
      <PageHeader
        eyebrow="Resources"
        title="Education for pregnancy and after birth"
        description="These notes are for learning and conversation. They are not treatment, and they cannot tell you whether you have a mental-health condition."
      />
      <div className="grid gap-4 md:grid-cols-2">
        {resources.map((item) => (
          <Card key={item.id}>
            <CardHeader>
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-lavender">
                {item.topic}
              </p>
              <CardTitle className="mt-2">{item.title}</CardTitle>
              <CardDescription>{item.summary}</CardDescription>
            </CardHeader>
            <CardContent className="flex items-center gap-2 text-sm text-ink-muted">
              <Clock className="h-4 w-4" aria-hidden="true" />
              About {item.minutes} minutes to read
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  )
}
