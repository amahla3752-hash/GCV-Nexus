import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { bearerToken, piRequest } from '@/lib/pi';

export const runtime = 'nodejs';

export async function POST(request: Request) {
  try {
    const token = bearerToken(request);
    if (!token) return NextResponse.json({ error: 'Sign in with Pi first.' }, { status: 401 });
    const identity = await piRequest('/me', {}, 'bearer', token);
    if (!identity?.uid || !identity?.username) return NextResponse.json({ error: 'Pi identity could not be verified.' }, { status: 401 });
    const user = await prisma.user.upsert({
      where: { piUid: identity.uid },
      update: { username: identity.username, lastLoginAt: new Date() },
      create: { piUid: identity.uid, username: identity.username, lastLoginAt: new Date() },
    });
    // Fixed-price sandbox demonstration. Replace with server-priced cart items before production.
    const order = await prisma.order.create({ data: { buyerId: user.id, totalPi: '0.01', memo: 'GCV Nexus sandbox checkout demonstration' } });
    return NextResponse.json({ orderId: order.id, amount: '0.01', memo: order.memo });
  } catch (error) {
    return NextResponse.json({ error: error instanceof Error ? error.message : 'Could not create demo order.' }, { status: 502 });
  }
}
