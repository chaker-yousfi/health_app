import { NextResponse } from 'next/server';
import { HEALTHCARE_SERVICES } from '@/lib/constants';

export async function GET() {
  return NextResponse.json(HEALTHCARE_SERVICES);
}
