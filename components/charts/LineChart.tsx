'use client'
import React, { useMemo, useRef } from 'react'
import { useData } from '@/components/providers/DataProvider'
import useChartRenderer from '@/hooks/useChartRenderer'

export default function LineChart() {
  const { data } = useData()
  const canvasRef = useRef<HTMLCanvasElement | null>(null)
  const getData = useMemo(()=>() => data.slice(-20000), [data])
  useChartRenderer(canvasRef, getData)
  return <canvas ref={canvasRef} style={{width:'100%',height:'100%',background:'#051028',borderRadius:8}} />
}
