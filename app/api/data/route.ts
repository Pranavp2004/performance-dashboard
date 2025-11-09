import { NextResponse } from 'next/server'
import { generateInitialDataset, generateTick } from '@/lib/dataGenerator'

export async function GET() {
  const data = generateInitialDataset(10000)
  return NextResponse.json({ data })
}

export async function POST(req: Request) {
  const { lastId } = await req.json()
  const point = generateTick(lastId || 10000)
  return NextResponse.json({ point })
}
