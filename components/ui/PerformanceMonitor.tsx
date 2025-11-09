'use client'
import React, { useEffect, useState } from 'react'

export default function PerformanceMonitor() {
  const [fps, setFps] = useState(60)
  const [memory, setMemory] = useState<number|undefined>(undefined)
  useEffect(()=>{
    let frames = 0; let last = performance.now(); let raf=0
    const loop = () => {
      frames++; const now = performance.now()
      if(now-last>=1000){ setFps(Math.round((frames*1000)/(now-last))); frames=0; last=now }
      raf = requestAnimationFrame(loop)
    }
    raf = requestAnimationFrame(loop)
    const memI = setInterval(()=>{ const m = (performance as any).memory; if(m) setMemory(Math.round(m.usedJSHeapSize/1024/1024*100)/100) },1000)
    return ()=>{ cancelAnimationFrame(raf); clearInterval(memI) }
  },[])
  return (
    <div style={{padding:12,background:'#071024',borderRadius:8}}>
      <div>FPS: {fps}</div>
      <div>Memory: {memory ?? 'n/a'} MB</div>
    </div>
  )
}
