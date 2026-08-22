import { useState } from 'react'
import { useAuth } from '@/context/AuthContext'
import { PageHeader } from '@/components/PageHeader'
import { SafetyNotice } from '@/components/SafetyNotice'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import type {
  ScreeningResult,
  ScreeningType,
} from '@/lib/screening'

type Question = {
  id: number
  text: string
  options: string[]
}

const PHQ9_QUESTIONS: Question[] = [
  {
    id: 1,
    text: 'Over the last 2 weeks, how often have you had this experience?',
    options: ['Not at all', 'Several days', 'More than half the days', 'Nearly every day'],
  },
  {
    id: 2,
    text: 'How often has this affected your daily wellbeing?',
    options: ['Not at all', 'Several days', 'More than half the days', 'Nearly every day'],
  },
  {
    id: 3,
    text: 'How often have you had difficulty with this?',
    options: ['Not at all', 'Several days', 'More than half the days', 'Nearly every day'],
  },
  {
    id: 4,
    text: 'How often have you experienced this feeling?',
    options: ['Not at all', 'Several days', 'More than half the days', 'Nearly every day'],
  },
  {
    id: 5,
    text: 'How often have you noticed this problem?',
    options: ['Not at all', 'Several days', 'More than half the days', 'Nearly every day'],
  },
  {
    id: 6,
    text: 'How often has this been difficult for you?',
    options: ['Not at all', 'Several days', 'More than half the days', 'Nearly every day'],
  },
  {
    id: 7,
    text: 'How often have you felt affected by this?',
    options: ['Not at all', 'Several days', 'More than half the days', 'Nearly every day'],
  },
  {
    id: 8,
    text: 'How often have you experienced this?',
    options: ['Not at all', 'Several days', 'More than half the days', 'Nearly every day'],
  },
  {
    id: 9,
    text: 'How often have you had thoughts that you would be better off dead or of hurting yourself in some way?',
    options: ['Not at all', 'Several days', 'More than half the days', 'Nearly every day'],
  },
]

const EPDS_QUESTIONS: Question[] = [
  {
    id: 1,
    text: 'Over the past 7 days, how have you generally been feeling?',
    options: ['As usual', 'Less than usual', 'Much less than usual', 'Not at all'],
  },
  {
    id: 2,
    text: 'Have you been able to laugh and see the funny side of things?',
    options: ['As much as I always could', 'Not quite so much now', 'Definitely not so much now', 'Not at all'],
  },
  {
    id: 3,
    text: 'Have you looked forward to things with enjoyment?',
    options: ['As much as I ever did', 'Rather less than I used to', 'Definitely less than I used to', 'Hardly at all'],
  },
  {
    id: 4,
    text: 'Have you blamed yourself unnecessarily when things went wrong?',
    options: ['No, never', 'Not very often', 'Yes, some of the time', 'Yes, most of the time'],
  },
  {
    id: 5,
    text: 'Have you felt scared or panicky for no very good reason?',
    options: ['No, not at all', 'Hardly ever', 'Yes, sometimes', 'Yes, quite a lot'],
  },
  {
    id: 6,
    text: 'Have things been getting on top of you?',
    options: ['No, I have been coping as well as ever', 'No, most of the time I have coped quite well', 'Yes, sometimes I have not been coping as well as usual', 'Yes, most of the time I have not been able to cope at all'],
  },
  {
    id: 7,
    text: 'Have you been so unhappy that you have had difficulty sleeping?',
    options: ['No, not at all', 'Not very often', 'Yes, sometimes', 'Yes, most of the time'],
  },
  {
    id: 8,
    text: 'Have you felt sad or miserable?',
    options: ['No, not at all', 'Not very often', 'Yes, sometimes', 'Yes, most of the time'],
  },
  {
    id: 9,
    text: 'Have you been so unhappy that you have been crying?',
    options: ['No, not at all', 'Only occasionally', 'Yes, sometimes', 'Yes, most of the time'],
  },
  {
    id: 10,
    text: 'The thought of harming myself has occurred to me:',
    options: ['Never', 'Hardly ever', 'Sometimes', 'Yes, quite often'],
  },
]

export function MotherCheckInPage() {
  const { user } = useAuth()

  const [screeningType, setScreeningType] = useState<ScreeningType | null>(null)
  const [answers, setAnswers] = useState<Record<number, number>>({})
  const [result, setResult] = useState<ScreeningResult | null>(null)

  const questions =
    screeningType === 'EPDS' ? EPDS_QUESTIONS : PHQ9_QUESTIONS

  function selectScreening(type: ScreeningType) {
    setScreeningType(type)
    setAnswers({})
    setResult(null)
  }

  function selectAnswer(questionId: number, score: number) {
    setAnswers((current) => ({
      ...current,
      [questionId]: score,
    }))
  }

async function submitScreening() {
  if (!screeningType) return

  const responses = questions.map(
    (question) => answers[question.id],
  )

  if (responses.some((answer) => answer === undefined)) {
    return
  }

  if (!user?.motherId) {
    alert('Mother profile not found for this account.')
    return
  }

  try {
    const response = await fetch(
      'http://127.0.0.1:8000/screening/submit',
      {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          mother_id: user.motherId,
          screening_type:
            screeningType === 'PHQ-9'
              ? 'PHQ9'
              : 'EPDS',
          answers: responses.map((answer, index) => ({
            question_number: index + 1,
            answer_value: answer,
          })),
        }),
      },
    )

    if (!response.ok) {
      const errorData = await response.json().catch(() => null)

      throw new Error(
        errorData?.detail ||
          'Failed to submit screening.',
      )
    }

    const data = await response.json()

    const calculated: ScreeningResult = {
      type:
        data.screening_type === 'PHQ9'
          ? 'PHQ-9'
          : 'EPDS',
      score: data.score,
      maxScore: data.max_score,
      severity: data.severity,
      needsFollowUp: data.needs_follow_up,
      selfHarmSignal: data.self_harm_signal,
    }

    setResult(calculated)
  } catch (error) {
    console.error(
      'Screening submission failed:',
      error,
    )

    alert(
      error instanceof Error
        ? error.message
        : 'Failed to submit screening.',
    )
  }
}

  if (result) {
    return (
      <div>
        <PageHeader
          eyebrow="Screening complete"
          title="Your screening result"
          description="This result is a screening signal, not a diagnosis. BloomHer uses it to support timely follow-up and conversations with care teams."
        />

        <Card className="max-w-2xl">
          <CardHeader>
            <CardTitle>{result.type}</CardTitle>
            <CardDescription>
              Your responses have been scored automatically.
            </CardDescription>
          </CardHeader>

          <CardContent className="grid gap-6">
            <div className="rounded-2xl bg-lavender-soft p-6 text-center">
              <p className="text-sm text-ink-muted">Total score</p>
              <p className="mt-2 font-display text-5xl">
                {result.score}
                <span className="text-2xl text-ink-muted">
                  /{result.maxScore}
                </span>
              </p>
              <p className="mt-2 text-sm font-medium">
                {result.severity}
              </p>
            </div>

            {result.selfHarmSignal && (
              <div className="rounded-2xl border border-red-200 bg-red-50 p-5">
                <h3 className="font-semibold text-red-900">
                  Immediate support is important
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-red-800">
                  Your response indicates that a safety-focused follow-up is
                  needed. Please reach out to a trusted person or healthcare
                  professional and seek urgent help if you are in immediate
                  danger.
                </p>
              </div>
            )}

            <div className="rounded-2xl border border-border bg-surface-soft p-5">
              <h3 className="font-semibold">What happens next?</h3>

              <p className="mt-2 text-sm leading-relaxed text-ink-muted">
                {result.needsFollowUp
                  ? 'BloomHer recommends a follow-up conversation with an appropriate care team member.'
                  : 'You can continue checking in regularly and use BloomHer resources whenever you need support.'}
              </p>
            </div>

            <SafetyNotice compact />

            <div className="flex gap-3">
              <Button
                onClick={() => {
                  setScreeningType(null)
                  setAnswers({})
                  setResult(null)
                }}
              >
                Start another screening
              </Button>

              <Button
                variant="secondary"
                onClick={() => {
                  window.location.href = '/mother'
                }}
              >
                Back to dashboard
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    )
  }

  if (!screeningType) {
    return (
      <div>
        <PageHeader
          eyebrow="Mental-health screening"
          title="How would you like to check in?"
          description="Choose a screening questionnaire. Your responses are scored automatically to help guide appropriate follow-up. This is not a diagnostic tool."
        />

        <div className="grid max-w-3xl gap-5 md:grid-cols-2">
          <Card
            className="cursor-pointer transition hover:-translate-y-1 hover:shadow-md"
            onClick={() => selectScreening('EPDS')}
          >
            <CardHeader>
              <CardTitle>EPDS</CardTitle>
              <CardDescription>
                Edinburgh Postnatal Depression Scale
              </CardDescription>
            </CardHeader>

            <CardContent>
              <p className="text-sm leading-relaxed text-ink-muted">
                10-item screening questionnaire commonly used in
                pregnancy and the postpartum period.
              </p>

              <Button className="mt-6 w-full">
                Start EPDS
              </Button>
            </CardContent>
          </Card>

          <Card
            className="cursor-pointer transition hover:-translate-y-1 hover:shadow-md"
            onClick={() => selectScreening('PHQ-9')}
          >
            <CardHeader>
              <CardTitle>PHQ-9</CardTitle>
              <CardDescription>
                Patient Health Questionnaire-9
              </CardDescription>
            </CardHeader>

            <CardContent>
              <p className="text-sm leading-relaxed text-ink-muted">
                9-item screening questionnaire with an overall
                severity score and dedicated safety handling.
              </p>

              <Button className="mt-6 w-full">
                Start PHQ-9
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>
    )
  }

  return (
    <div>
      <PageHeader
        eyebrow={`${screeningType} screening`}
        title="Take a moment to check in"
        description="Choose the response that best describes your experience. You must answer every question before submitting."
      />

      <Card className="max-w-3xl">
        <CardHeader>
          <CardTitle>
            {screeningType === 'EPDS'
              ? 'Edinburgh Postnatal Depression Scale'
              : 'Patient Health Questionnaire-9'}
          </CardTitle>

          <CardDescription>
            Question {Object.keys(answers).length} of {questions.length}
          </CardDescription>
        </CardHeader>

        <CardContent className="grid gap-8">
          {questions.map((question, index) => (
            <div
              key={question.id}
              className="rounded-2xl border border-border p-5"
            >
              <p className="font-medium leading-relaxed">
                {index + 1}. {question.text}
              </p>

              <div className="mt-4 grid gap-2">
                {question.options.map((option, optionIndex) => (
                  <label
                    key={option}
                    className={`flex cursor-pointer items-center gap-3 rounded-xl border p-4 transition ${
                      answers[question.id] === optionIndex
                        ? 'border-primary bg-lavender-soft'
                        : 'border-border hover:bg-surface-soft'
                    }`}
                  >
                    <input
                      type="radio"
                      name={`question-${question.id}`}
                      checked={answers[question.id] === optionIndex}
                      onChange={() =>
                        selectAnswer(question.id, optionIndex)
                      }
                    />

                    <span className="text-sm">{option}</span>
                  </label>
                ))}
              </div>
            </div>
          ))}

          <SafetyNotice compact />

          <div className="flex gap-3">
            <Button
              variant="secondary"
              onClick={() => {
                setScreeningType(null)
                setAnswers({})
              }}
            >
              Back
            </Button>

            <Button
              className="flex-1"
              onClick={submitScreening}
              disabled={Object.keys(answers).length !== questions.length}
            >
              Submit screening
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}