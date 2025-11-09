'use client'
import React, { createContext, useContext, useEffect, useMemo, useRef, useState } from 'react'
import type { DataPoint } from '@/lib/types'
import useDataStream from '@/hooks/useDataStream'

type Context = { data: DataPoint[]; pushPoint: (p:DataPoint)=>void; lastId: number }
const DataContext = createContext<Context | null>(null)

export default function DataProvider({ initialData, children }: { initialData: DataPoint[]; children: React.ReactNode }) {
  const [data, setData] = useState<DataPoint[]>(initialData)
  const lastId = useRef(initialData.length ? initialData[initialData.length-1].id : 0)
  const pushPoint = (p: DataPoint) => {
    lastId.current = p.id
    setData(d => {
      const cap = 200000
      const nd = d.length > cap ? d.slice(d.length - 100000) : d
      nd.push(p)
      return nd
    })
  }
  useDataStream(pushPoint, lastId.current)
  const ctx = useMemo(()=>({ data, pushPoint, lastId: lastId.current }), [data])
  return <DataContext.Provider value={ctx}>{children}</DataContext.Provider>
}

export function useData() {
  const c = useContext(DataContext)
  if(!c) throw new Error('useData must be used inside provider')
  return c
}
