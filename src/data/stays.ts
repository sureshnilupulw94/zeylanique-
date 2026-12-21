import { isPublishable, type Stay } from '../lib/stays'

/**
 * Empty on purpose. Add a stay only after your team has verified the property.
 * Required: verified, verifiedOn, a real photograph with alt text, a summary you wrote.
 * Do not describe a relationship (partnership, preferred status) unless it exists.
 */
export const stays: Stay[] = []

export const visibleStays = () => stays.filter(isPublishable)
export const stayById = (id: string) => visibleStays().find((s) => s.id === id)
export const staysAt = (destinationId: string) => visibleStays().filter((s) => s.destinationId === destinationId)
