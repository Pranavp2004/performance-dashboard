export type DataPoint = { id: number; timestamp: number; value: number; category?: string }
export type PerformanceMetrics = { fps: number; memoryMB?: number; renderMs?: number; dataProcessMs?: number }
