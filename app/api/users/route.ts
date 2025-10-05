import { prisma } from '@/lib/prismaClient';
import { NextResponse } from 'next/server';

export async function POST(req: Request) {
  try {
    const { email, firstName, lastName } = await req.json();

    // Vérifier si l'utilisateur existe déjà
    let user = await prisma.user.findUnique({ where: { email } });
    if (!user) {
      user = await prisma.user.create({
        data: { email, firstName, lastName }
      });
    }

    return NextResponse.json({ userId: user.id });
  } catch (error) {
    console.error(error);
    return NextResponse.json({ error: 'Failed to create user' }, { status: 500 });
  }
}
