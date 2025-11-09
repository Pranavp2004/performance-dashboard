import { DataPoint } from './types'
export function generateInitialDataset(points = 10000) {
  const start = Date.now() - 1000 * 60
  return Array.from({ length: points }, (_, i) => ({
    id: i,
    timestamp: start + i * 10,
    value: Math.sin(i / 50) * 50 + Math.random() * 10,
    category: `c${i%5}`
  }))
}
export function generateTick(lastId: number): DataPoint {
  const now = Date.now()
  return { id: lastId + 1, timestamp: now, value: Math.sin(now/500)*50 + Math.random()*20, category: `c${(lastId+1)%5}` }
}
