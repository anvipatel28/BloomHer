import { useState, type FormEvent } from 'react'
import { PageHeader } from '@/components/PageHeader'
import { SafetyNotice } from '@/components/SafetyNotice'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Label } from '@/components/ui/label'
import { Select } from '@/components/ui/select'
import { Textarea } from '@/components/ui/textarea'

export function MotherCheckInPage() {
  const [submitted, setSubmitted] = useState(false)
  const [sleep, setSleep] = useState('')
  const [feeling, setFeeling] = useState('')
  const [support, setSupport] = useState('asha')

  function onSubmit(event: FormEvent) {
    event.preventDefault()
    setSubmitted(true)
  }

  return (
    <div>
      <PageHeader
        eyebrow="Mental-health check-in"
        title="Share how this week has felt"
        description="Answer in your own words. This check-in is a conversation starter for you and your care team. It is not a test, and it cannot tell you that you have a condition."
      />

      {submitted ? (
        <Card className="max-w-2xl p-8">
          <h2 className="font-display text-2xl">Thank you. Your check-in is recorded.</h2>
          <p className="mt-3 text-sm leading-relaxed text-ink-muted">
            BloomHer has saved what you shared for this demo. No score was generated, and no
            diagnosis was made. An ASHA worker can use this as a starting point for a follow-up
            conversation.
          </p>
          <Button className="mt-6" onClick={() => setSubmitted(false)}>
            Record another check-in
          </Button>
        </Card>
      ) : (
        <Card className="max-w-2xl">
          <CardHeader>
            <CardTitle>This week</CardTitle>
            <CardDescription>There are no right or wrong answers.</CardDescription>
          </CardHeader>
          <CardContent>
            <form className="grid gap-5" onSubmit={onSubmit}>
              <div>
                <Label htmlFor="sleep">How has rest and sleep been?</Label>
                <Textarea
                  id="sleep"
                  value={sleep}
                  onChange={(event) => setSleep(event.target.value)}
                  required
                  placeholder="For example: I am waking often, or I am resting when family helps."
                />
              </div>
              <div>
                <Label htmlFor="feeling">How have you been feeling in yourself?</Label>
                <Textarea
                  id="feeling"
                  value={feeling}
                  onChange={(event) => setFeeling(event.target.value)}
                  required
                  placeholder="Share anything you want your ASHA worker or clinician to understand."
                />
              </div>
              <div>
                <Label htmlFor="support">Would you like someone to follow up?</Label>
                <Select
                  id="support"
                  value={support}
                  onChange={(event) => setSupport(event.target.value)}
                >
                  <option value="asha">Yes — an ASHA worker visit</option>
                  <option value="family">Yes — help talking with family</option>
                  <option value="clinician">Yes — a conversation with a healthcare professional</option>
                  <option value="none">Not right now — just recording this check-in</option>
                </Select>
              </div>
              <SafetyNotice compact />
              <Button type="submit">Save check-in</Button>
            </form>
          </CardContent>
        </Card>
      )}
    </div>
  )
}
