import { describe, expect, it } from 'vitest'
import { OUTLINE } from '../data/outline'
import { BOUNDS, VIEW, inBounds, outlinePath, project } from './mapgeo'

describe('mapgeo', () => {
  it('maps the bounds corners to the view box', () => {
    expect(project(BOUNDS.maxLat, BOUNDS.minLng)).toEqual({ x: 0, y: 0 })
    expect(project(BOUNDS.minLat, BOUNDS.maxLng)).toEqual({ x: VIEW.w, y: VIEW.h })
  })
  it('puts north at the top and east at the right', () => {
    expect(project(9, 80).y).toBeLessThan(project(7, 80).y)
    expect(project(7, 81).x).toBeGreaterThan(project(7, 80).x)
  })
  it('keeps the whole outline inside the bounds and closes it', () => {
    for (const [lat, lng] of OUTLINE) expect(inBounds(lat, lng)).toBe(true)
    const d = outlinePath()
    expect(d.startsWith('M')).toBe(true)
    expect(d.endsWith('Z')).toBe(true)
  })
})
