export const dynamic = 'force-dynamic';

import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { getSessionFromRequest } from '@/lib/auth';

export async function GET(req: NextRequest) {
  if (!(await getSessionFromRequest(req))) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  try {
    const about = await prisma.about.findFirst();
    return NextResponse.json(about);
  } catch {
    return NextResponse.json({ error: 'Failed to fetch about' }, { status: 500 });
  }
}

export async function PUT(req: NextRequest) {
  const session = await getSessionFromRequest(req);
  if (!session) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });

  try {
    const body = await req.json();
    const existing = await prisma.about.findFirst();

    let about;
    if (existing) {
      about = await prisma.about.update({ where: { id: existing.id }, data: body });
    } else {
      about = await prisma.about.create({ data: { id: 'default', ...body } });
    }

    return NextResponse.json(about);
  } catch {
    return NextResponse.json({ error: 'Failed to update about' }, { status: 500 });
  }
}
