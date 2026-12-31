import crypto from 'crypto'

export const PIN_COOKIE_NAME = 'rm_pin_gate'
export const SESSION_COOKIE_NAME = 'rm_admin_session'

const PIN_TTL_MS = 30 * 60 * 1000 // 30 menit
const SESSION_TTL_MS = 12 * 60 * 60 * 1000 // 12 jam

function getSecret(): string {
  const secret = process.env.AUTH_SECRET
  if (!secret || secret.length < 16) {
    throw new Error('AUTH_SECRET wajib diset di environment (minimal 16 karakter).')
  }
  return secret
}

export function signToken(payload: Record<string, unknown>, ttlMs: number): string {
  const exp = Date.now() + ttlMs
  const data = Buffer.from(JSON.stringify({ ...payload, exp })).toString('base64url')
  const sig = crypto.createHmac('sha256', getSecret()).update(data).digest('base64url')
  return `${data}.${sig}`
}

export function verifyToken<T extends Record<string, unknown>>(token: string | undefined): T | null {
  if (!token) return null
  const parts = token.split('.')
  if (parts.length !== 2) return null
  const [data, sig] = parts
  const expected = crypto.createHmac('sha256', getSecret()).update(data).digest('base64url')
  const sigBuf = Buffer.from(sig)
  const expBuf = Buffer.from(expected)
  if (sigBuf.length !== expBuf.length) return null
  if (!crypto.timingSafeEqual(sigBuf, expBuf)) return null

  try {
    const parsed = JSON.parse(Buffer.from(data, 'base64url').toString('utf8'))
    if (typeof parsed.exp !== 'number' || Date.now() > parsed.exp) return null
    return parsed as T
  } catch {
    return null
  }
}

export function verifyAdminPin(inputPin: string): boolean {
  const configured = process.env.ADMIN_PIN || ''
  if (!/^\d{6}$/.test(configured)) return false
  const a = Buffer.from(inputPin)
  const b = Buffer.from(configured)
  if (a.length !== b.length) return false
  return crypto.timingSafeEqual(a, b)
}

export function createPinCookieValue(): string {
  return signToken({ layer: 'pin_verified' }, PIN_TTL_MS)
}

export function createSessionCookieValue(userId: string, email: string): string {
  return signToken({ layer: 'admin_session', userId, email }, SESSION_TTL_MS)
}

export function getCookieOptions(maxAgeSec: number) {
  return {
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    sameSite: 'strict' as const,
    path: '/',
    maxAge: maxAgeSec
  }
}

// Simple in-memory rate limit & lockout for single-instance deployment
const attempts = new Map<string, { count: number; lockUntil: number }>()

export function checkPinRateLimit(ip: string): { allowed: boolean; retryAfterSec?: number } {
  const now = Date.now()
  const rec = attempts.get(ip)
  if (rec && rec.lockUntil > now) {
    return { allowed: false, retryAfterSec: Math.ceil((rec.lockUntil - now) / 1000) }
  }
  return { allowed: true }
}

export function recordPinFailure(ip: string): { locked: boolean; remaining: number } {
  const now = Date.now()
  const rec = attempts.get(ip) || { count: 0, lockUntil: 0 }
  if (rec.lockUntil > 0 && rec.lockUntil <= now) {
    rec.count = 0
    rec.lockUntil = 0
  }
  rec.count += 1
  if (rec.count >= 5) {
    rec.lockUntil = now + 15 * 60 * 1000 // lockout 15 menit
    attempts.set(ip, rec)
    return { locked: true, remaining: 0 }
  }
  attempts.set(ip, rec)
  return { locked: false, remaining: 5 - rec.count }
}

export function clearPinFailures(ip: string) {
  attempts.delete(ip)
}
