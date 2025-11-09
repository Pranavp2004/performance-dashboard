import { useEffect, useRef } from 'react'
import type { DataPoint } from '@/lib/types'

export default function useChartRenderer(canvasRef: React.RefObject<HTMLCanvasElement>, getData: ()=>DataPoint[]) {
  const rafRef = useRef<number | null>(null)
  useEffect(()=> {
    const canvas = canvasRef.current
    if(!canvas) return
    const ctx = canvas.getContext('2d')!
    const pixelRatio = window.devicePixelRatio || 1
    const resize = () => {
      const { width, height } = canvas.getBoundingClientRect()
      canvas.width = Math.max(1, Math.floor(width * pixelRatio))
      canvas.height = Math.max(1, Math.floor(height * pixelRatio))
      ctx.setTransform(pixelRatio,0,0,pixelRatio,0,0)
    }
    resize()
    const render = () => {
      const data = getData()
      ctx.clearRect(0,0,canvas.width, canvas.height)
      ctx.save()
      const w = canvas.width / pixelRatio
      const h = canvas.height / pixelRatio
      if(data.length>0){
        const len = data.length
        const minT = data[0].timestamp
        const maxT = data[len-1].timestamp
        let minV = Infinity, maxV = -Infinity
        for(let i=Math.max(0,len-10000); i<len; i++){ const v = data[i].value; if(v<minV) minV=v; if(v>maxV) maxV=v }
        if(minV===Infinity){ minV=0; maxV=1 }
        ctx.beginPath()
        for(let i=0;i<len;i++){
          const d = data[i]
          const x = ((d.timestamp - minT) / Math.max(1, (maxT-minT))) * w
          const y = h - ((d.value - minV)/Math.max(1e-6, maxV-minV))*h
          if(i===0) ctx.moveTo(x,y) else ctx.lineTo(x,y)
        }
        ctx.strokeStyle = 'rgba(0,150,255,0.95)'
        ctx.lineWidth = 1
        ctx.stroke()
      }
      ctx.restore()
      rafRef.current = requestAnimationFrame(render)
    }
    const onResize = () => resize()
    window.addEventListener('resize', onResize)
    rafRef.current = requestAnimationFrame(render)
    return ()=> {
      if(rafRef.current) cancelAnimationFrame(rafRef.current)
      window.removeEventListener('resize', onResize)
    }
  }, [canvasRef, getData])
}
