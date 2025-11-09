import { generateInitialDataset } from '@/lib/dataGenerator'
import DataProvider from '@/components/providers/DataProvider'
import dynamic from 'next/dynamic'

const LineChart = dynamic(() => import('@/components/charts/LineChart'), { ssr: false })
const ScatterPlot = dynamic(() => import('@/components/charts/ScatterPlot'), { ssr: false })
const PerformanceMonitor = dynamic(() => import('@/components/ui/PerformanceMonitor'), { ssr: false })
const DataTable = dynamic(() => import('@/components/ui/DataTable'), { ssr: false })

export default async function Page() {
  const initialData = generateInitialDataset(10000)
  return (
    <DataProvider initialData={initialData}>
      <div className="container">
        <h1 style={{marginBottom:12}}>Performance Dashboard</h1>
        <div style={{display:'grid',gridTemplateColumns:'1fr 380px',gap:12}}>
          <div style={{display:'flex',flexDirection:'column',gap:12}}>
            <div style={{height:360}}><LineChart /></div>
            <div style={{height:240}}><ScatterPlot /></div>
          </div>
          <aside style={{display:'flex',flexDirection:'column',gap:12}}>
            <PerformanceMonitor />
            <DataTable />
          </aside>
        </div>
      </div>
    </DataProvider>
  )
}
