export type ExperienceNote = {
  lead?: string
  expect?: string[]
  consider?: string[]
}

/** Key = experience id. Written and reviewed by your team. */
export const experienceNotes: Record<string, ExperienceNote> = {}
