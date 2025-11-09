'use client'
import React, { useMemo, useRef, useEffect } from 'react'
import { useData } from '@/components/providers/DataProvider'

export default function ScatterPlot() {
  const { data } = useData()
  const ref = useRef<HTMLCanvasElement|null>(null)
  const points = useMemo(()=> data.slice(-5000).map(d=>({x:d.timestamp,y:d.value})), [data])
  useEffect(()=>{
    const c = ref.current; if(!c) return
    const ctx = c.getContext('2d')!
    const pr = window.devicePixelRatio||1
    const rect = c.getBoundingClientRect()
    c.width = rect.width * pr; c.height = rect.height * pr; ctx.setTransform(pr,0,0,pr,0,0)
    ctx.clearRect(0,0,rect.width,rect.height)
    if(points.length===0) return
    const minT=points[0].x, maxT=points[points.length-1].x
    let minV=Infinity,maxV=-Infinity; points.forEach(p=>{ if(p.y<minV)minV=p.y; if(p.y>maxV)maxV=p.y })
    for(const p of points){
      const x = ((p.x-minT)/(maxT-minT))*rect.width
      const y = rect.height - ((p.y-minV)/(maxV-minV))*rect.height
      ctx.fillStyle='rgba(255,200,50,0.9)'; ctx.fillRect(x-1,y-1,3,3)
    }
  },[points])
  return <canvas ref={ref} style={{width:'100%',height:'100%',background:'#07121a',borderRadius:8}} />
}
