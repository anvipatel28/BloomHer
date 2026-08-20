import { Badge } from '@/components/ui/badge'
import type { SupportStatus } from '@/types'

const labels: Record<SupportStatus, { text: string; tone: 'lavender' | 'blush' | 'sage' | 'neutral' }> = {
  check_in_recorded: { text: 'Check-in recorded', tone: 'lavender' },
  follow_up_planned: { text: 'Follow-up planned', tone: 'blush' },
  community_support: { text: 'Community support', tone: 'sage' },
  referred: { text: 'Referred for conversation', tone: 'blush' },
  specialist_review: { text: 'Clinician reviewing', tone: 'lavender' },
  support_complete: { text: 'Support complete', tone: 'neutral' },
}

export function StatusBadge({ status }: { status: SupportStatus }) {
  const item = labels[status]
  return <Badge tone={item.tone}>{item.text}</Badge>
}
