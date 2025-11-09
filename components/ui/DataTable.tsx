'use client'
import React from 'react'
import { useData } from '@/components/providers/DataProvider'

export default function DataTable() {
  const { data } = useData()
  const rows = data.slice(-200).reverse()
  return (
    <div style={{background:'#ffffff',color:'#000',borderRadius:8,overflow:'auto',height:240}}>
      <table style={{width:'100%',fontSize:12}}>
        <thead><tr><th style={{textAlign:'left'}}>ID</th><th>Time</th><th>Value</th></tr></thead>
        <tbody>
          {rows.map(r=>(
            <tr key={r.id}>
              <td>{r.id}</td>
              <td>{new Date(r.timestamp).toLocaleTimeString()}</td>
              <td>{r.value.toFixed(2)}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
