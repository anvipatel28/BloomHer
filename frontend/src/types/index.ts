export const USER_ROLES = {
  mother: 'mother',
  asha: 'asha',
  professional: 'professional',
} as const

export type UserRole = (typeof USER_ROLES)[keyof typeof USER_ROLES]

export type SupportStatus =
  | 'check_in_recorded'
  | 'follow_up_planned'
  | 'community_support'
  | 'referred'
  | 'specialist_review'
  | 'support_complete'

export type PregnancyStage = 'pregnancy' | 'postpartum'

export interface DemoUser {
  id: string
  name: string
  email: string
  role: UserRole
  title?: string
  phone?: string
  location?: string
}

export interface MotherRecord {
  id: string
  name: string
  age: number
  stage: PregnancyStage
  stageLabel: string
  village: string
  ashaId: string
  ashaName: string
  lastCheckIn: string
  supportStatus: SupportStatus
  notes: string
  phone: string
}

export interface CheckInRecord {
  id: string
  motherId: string
  date: string
  sleepNote: string
  moodNote: string
  supportNote: string
  sharedWithCareTeam: boolean
}

export interface FollowUpRecord {
  id: string
  motherId: string
  motherName: string
  scheduledFor: string
  owner: string
  reason: string
  status: 'upcoming' | 'completed' | 'rescheduled'
}

export interface ReferralRecord {
  id: string
  motherId: string
  motherName: string
  referredBy: string
  assignedTo: string
  createdOn: string
  reason: string
  status: 'open' | 'in_review' | 'family_contacted' | 'closed'
}

export interface ResourceItem {
  id: string
  title: string
  topic: string
  summary: string
  minutes: number
}
