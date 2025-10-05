import { NextResponse } from 'next/server';

export async function POST(req: Request) {
  try {
    const { message, session_id, user_id } = await req.json();

    // Transform user_id en string si nécessaire
    const safeUserId = typeof user_id === "string" ? user_id : String(user_id);

    if (!safeUserId || !session_id || !message) {
      return NextResponse.json({ error: 'Missing required fields' }, { status: 400 });
    }

    console.log("➡️ Sending to FastAPI:", { message, session_id, user_id: safeUserId });

    // Transfert du message vers ton backend FastAPI
    const response = await fetch('http://localhost:8000/api/chat', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ message, session_id, user_id: safeUserId }),
    });

    const data = await response.json();

    if (!response.ok) {
      console.error('FastAPI error:', data);
      return NextResponse.json({ error: 'Backend error', details: data }, { status: 500 });
    }

    return NextResponse.json(data);

  } catch (error) {
    console.error('Next.js Chat API error:', error);
    return NextResponse.json({ error: 'Failed to reach backend' }, { status: 500 });
  }
}
  