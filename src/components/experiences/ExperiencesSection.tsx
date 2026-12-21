import { experienceList } from '@/lib/experiences'
import { ExperiencesGallery } from './ExperiencesGallery'

export function ExperiencesSection() {
  if (experienceList.length === 0) return null
  return (
    <ExperiencesGallery
      items={experienceList.map(({ id, title, summary, scene }) => ({ id, title, summary, scene }))}
    />
  )
}
