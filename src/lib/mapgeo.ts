import { OUTLINE } from '../data/outline'

export const BOUNDS = { minLat: 5.8, maxLat: 9.95, minLng: 79.45, maxLng: 82.05 } as const
export const VIEW = { w: 400, h: 640 } as const

export type MapPoint = {
  id: string
  name: string
  lat: number
  lng: number
  href?: string
  focus?: boolean
}

const r1 = (n: number) => Math.round(n * 10) / 10

export function project(lat: number, lng: number) {
  return {
    x: r1(((lng - BOUNDS.minLng) / (BOUNDS.maxLng - BOUNDS.minLng)) * VIEW.w),
    y: r1(((BOUNDS.maxLat - lat) / (BOUNDS.maxLat - BOUNDS.minLat)) * VIEW.h),
  }
}

export const inBounds = (lat: number, lng: number) =>
  lat >= BOUNDS.minLat && lat <= BOUNDS.maxLat && lng >= BOUNDS.minLng && lng <= BOUNDS.maxLng

export function outlinePath(): string {
  return OUTLINE.map(([lat, lng], i) => {
    const { x, y } = project(lat, lng)
    return `${i ? 'L' : 'M'}${x} ${y}`
  }).join(' ') + ' Z'
}
