import { Link } from 'react-router-dom'
import {
  BookOpen,
  ClipboardCheck,
  HeartHandshake,
  ShieldCheck,
  Stethoscope,
  Users,
} from 'lucide-react'
import { SafetyNotice } from '@/components/SafetyNotice'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'

const pillars = [
  {
    icon: ClipboardCheck,
    title: 'Screening',
    text: 'Gentle wellbeing check-ins that help mothers share how they are feeling over time.',
  },
  {
    icon: HeartHandshake,
    title: 'Monitoring',
    text: 'A shared view for mothers, ASHA workers, and clinicians so support does not fall through the cracks.',
  },
  {
    icon: BookOpen,
    title: 'Education',
    text: 'Clear, mother-friendly resources about rest, recovery, and asking for help.',
  },
  {
    icon: Stethoscope,
    title: 'Referral support',
    text: 'When a family wants a clinician conversation, BloomHer helps coordinate the next step.',
  },
]

const audiences = [
  {
    title: 'Mothers',
    text: 'Check in on your wellbeing, review past conversations, and see follow-up or referral status.',
  },
  {
    title: 'ASHA workers',
    text: 'See the mothers you support, plan home visits, and send referrals when a family asks for more help.',
  },
  {
    title: 'Healthcare professionals',
    text: 'Review referred conversations with context — never as a substitute for clinical judgement.',
  },
]

export function LandingPage() {
  return (
    <div>
      <section className="relative overflow-hidden">
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top_right,_rgba(230,224,239,0.9),_transparent_42%),radial-gradient(circle_at_bottom_left,_rgba(243,230,227,0.8),_transparent_40%)]" />
        <div className="relative mx-auto grid max-w-6xl gap-12 px-4 py-16 sm:px-6 lg:grid-cols-[1.15fr_0.85fr] lg:py-24">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-lavender">
              BloomHer
            </p>
            <h1 className="mt-4 font-display text-4xl leading-tight text-ink sm:text-5xl lg:text-6xl">
              Supporting mothers through every stage of motherhood.
            </h1>
            <p className="mt-5 max-w-xl text-base leading-relaxed text-ink-muted sm:text-lg">
              BloomHer is an AI-assisted platform for maternal mental-health screening, monitoring,
              and early support during pregnancy and after childbirth. It helps families and care
              teams stay connected — without replacing human care.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link to="/register">
                <Button size="lg">Create a demo account</Button>
              </Link>
              <Link to="/about">
                <Button size="lg" variant="secondary">
                  How BloomHer works
                </Button>
              </Link>
            </div>
            <div className="mt-8 max-w-xl">
              <SafetyNotice />
            </div>
          </div>

          <Card className="self-center bg-white/95 p-2">
            <CardHeader>
              <CardTitle>A calm place to ask for support</CardTitle>
              <CardDescription>
                Demo navigation is ready for three roles. No medical conclusions are generated in this
                MVP.
              </CardDescription>
            </CardHeader>
            <CardContent className="grid gap-3">
              {[
                ['Mother', 'Check-ins, history, resources, follow-up status'],
                ['ASHA worker', 'Caseload, home visits, referral coordination'],
                ['Healthcare professional', 'Referred conversations awaiting review'],
              ].map(([role, detail]) => (
                <div key={role} className="rounded-2xl bg-canvas px-4 py-3">
                  <p className="text-sm font-medium">{role}</p>
                  <p className="text-sm text-ink-muted">{detail}</p>
                </div>
              ))}
              <Link to="/login" className="pt-1">
                <Button variant="sage" className="w-full">
                  Open the demo
                </Button>
              </Link>
            </CardContent>
          </Card>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-8 sm:px-6">
        <h2 className="font-display text-3xl text-ink">What BloomHer provides</h2>
        <p className="mt-2 max-w-2xl text-ink-muted">
          Four connected supports for pregnancy and the months after birth.
        </p>
        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {pillars.map((item) => (
            <Card key={item.title} className="p-5">
              <item.icon className="h-5 w-5 text-lavender" aria-hidden="true" />
              <h3 className="mt-4 font-display text-xl">{item.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-ink-muted">{item.text}</p>
            </Card>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
        <div className="grid gap-6 lg:grid-cols-3">
          {audiences.map((item) => (
            <Card key={item.title} className="p-6">
              <Users className="h-5 w-5 text-sage" aria-hidden="true" />
              <h3 className="mt-4 font-display text-2xl">{item.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-ink-muted">{item.text}</p>
            </Card>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 pb-20 sm:px-6">
        <Card className="flex flex-col gap-4 p-8 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-start gap-3">
            <ShieldCheck className="mt-0.5 h-6 w-6 text-sage" aria-hidden="true" />
            <div>
              <h2 className="font-display text-2xl">Built to support people, not to replace them</h2>
              <p className="mt-2 max-w-2xl text-sm leading-relaxed text-ink-muted">
                BloomHer can help organise check-ins and referrals. Clinical decisions stay with
                trained professionals and community health workers.
              </p>
            </div>
          </div>
          <Link to="/login">
            <Button>Try a role</Button>
          </Link>
        </Card>
      </section>
    </div>
  )
}
