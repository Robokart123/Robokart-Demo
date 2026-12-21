/**
 * LAB DEMO DATA — loaded from labs.json.
 * To add a lab: append an object with the same fields to "labs" in labs.json and rebuild.
 * The listing page, the lab page and every tab are generated automatically. Never add prices.
 */
import data from './labs.json'

export type BoqRow = { sr: number; item: string; specification: string; quantity: number | string; unit: string | null; group: string }
export type LabVideo = { title: string; url: string; description: string; poster?: string }
export type Installation = { client: string; city: string; state: string; year: string; labs?: string; photo: string }
export type Step = { step: number; title: string; description: string; image: string }
export type Kit = { name: string; image: string; whatItIs: string; howItWorks: string; use: string; trainingDay?: number }

export type Lab = {
  id: string
  name: string
  category: string
  icon: string
  thumbnail: string
  shortDescription: string
  fullDescription: string
  targetUsers: string[]
  features: { title: string; text: string }[]
  subjects?: { subject: string; outcome: string }[]
  videos: LabVideo[]
  boqPdf?: string
  boqNote?: string
  boqGroups?: string[]
  boq: BoqRow[]
  installations: Installation[]
  howItWorks: Step[]
  training?: { day: number; title: string; summary: string }[]
  equipment?: Kit[]
  learningOutcomes?: string[]
  images: string[]
  arCharts?: string[]
  /** Id of the matching lab in company.ts → solutions (hides its "coming soon" card). */
  solutionId?: string
  whyTitle?: string
  compact?: boolean
  galleryTitle?: string
  gallerySub?: string
}

export const labs = (data as unknown as { labs: Lab[] }).labs

export const findLab = (id: string) => labs.find((l) => l.id === id)

/** Text like "[VIDEO LINK NEEDED]" marks data still to be supplied. */
export const PLACEHOLDER = /(\[[^\]]+\])/g
export const isPlaceholder = (s?: string | null) => !s || /^\s*\[[^\]]+\]\s*$/.test(s)
