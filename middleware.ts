import { NextRequest, NextResponse } from 'next/server'

const PIN_COOKIE = 'rm_pin_gate'
const SESSION_COOKIE = 'rm_admin_session'

export function middleware(req: NextRequest) {
  const { pathname } = req.nextUrl

  if (!pathname.startsWith('/admin')) {
    return NextResponse.next()
  }

  const hasPinCookie = Boolean(req.cookies.get(PIN_COOKIE)?.value)
  const hasSessionCookie = Boolean(req.cookies.get(SESSION_COOKIE)?.value)

  // Layer 1: Halaman /admin/pin selalu bisa diakses
  if (pathname === '/admin/pin') {
    if (hasPinCookie && hasSessionCookie) {
      return NextResponse.redirect(new URL('/admin', req.url))
    }
    return NextResponse.next()
  }

  // Layer 1 wajib lulus sebelum mengakses /admin/login atau /admin/*
  if (!hasPinCookie) {
    return NextResponse.redirect(new URL('/admin/pin', req.url))
  }

  // Layer 2: Halaman /admin/login bisa diakses setelah PIN terverifikasi
  if (pathname === '/admin/login') {
    if (hasSessionCookie) {
      return NextResponse.redirect(new URL('/admin', req.url))
    }
    return NextResponse.next()
  }

  // Semua halaman /admin/* lain butuh PIN + Session
  if (!hasSessionCookie) {
    return NextResponse.redirect(new URL('/admin/login', req.url))
  }

  return NextResponse.next()
}

export const config = {
  matcher: ['/admin/:path*']
}
