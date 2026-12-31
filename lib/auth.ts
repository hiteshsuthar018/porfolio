import { SignJWT, jwtVerify } from 'jose';
import { cookies } from 'next/headers';
import { NextRequest } from 'next/server';

function signingSecret() {
  const value = process.env.JWT_SECRET;
  if (!value || value.length < 32) throw new Error('Configure a unique JWT_SECRET of at least 32 characters.');
  return new TextEncoder().encode(value);
}

export async function createToken(payload: { username: string; id: string }) {
  return new SignJWT(payload)
    .setProtectedHeader({ alg: 'HS256' })
    .setExpirationTime('7d')
    .setIssuedAt()
    .sign(signingSecret());
}

export async function verifyToken(token: string) {
  try {
    const { payload } = await jwtVerify(token, signingSecret(), { algorithms: ['HS256'] });
    return payload as { username: string; id: string };
  } catch {
    return null;
  }
}

export async function getSession() {
  const cookieStore = cookies();
  const token = cookieStore.get('admin_token')?.value;
  if (!token) return null;
  return verifyToken(token);
}

export async function getSessionFromRequest(req: NextRequest) {
  const token = req.cookies.get('admin_token')?.value;
  if (!token) return null;
  return verifyToken(token);
}
