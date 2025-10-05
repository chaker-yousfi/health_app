import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prismaClient';

interface Params { params: { id: string } }

export async function GET(
  req: NextRequest,
  { params }: { params: { id: string } } // ✅ type correct pour params
) {
  const { id } = params;

  try {
    const session = await prisma.session.findUnique({
      where: { sessionId: id },
      include: { interactions: true }
    });

    if (!session) {
      return NextResponse.json({ error: 'Session not found' }, { status: 404 });
    }

    return NextResponse.json(session);
  } catch (error) {
    console.error(error);
    return NextResponse.json({ error: 'Failed to fetch session' }, { status: 500 });
  }
}
