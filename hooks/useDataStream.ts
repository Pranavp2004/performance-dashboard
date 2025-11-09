'use client'
import { useEffect, useRef } from 'react'
import { DataPoint } from '@/lib/types'
import { generateTick } from '@/lib/dataGenerator'

export default function useDataStream(onPoint: (p: DataPoint)=>void, startId = 0) {
  const idRef = useRef(startId)
  useEffect(()=> {
    let running = true
    const tick = () => {
      if(!running) return
      const p = generateTick(idRef.current + 1)
      idRef.current = p.id
      onPoint(p)
      setTimeout(tick, 100)
    }
    tick()
    return ()=> { running = false }
  }, [onPoint])
}
