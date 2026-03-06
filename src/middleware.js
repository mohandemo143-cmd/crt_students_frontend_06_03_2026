import { NextResponse } from 'next/server'

export function middleware(request) {
  console.log("MIDDLEWARE RUNNING")

  const token = request.cookies.get('token')?.value
  const { pathname } = request.nextUrl

  const isProtected =
    pathname.startsWith('/dashboard') ||
    pathname.startsWith('/leaderboard')

  if (!token && isProtected) {
    return NextResponse.redirect(new URL('/login', request.url))
  }

  if (token && pathname === '/login') {
    return NextResponse.redirect(new URL('/dashboard', request.url))
  }

  return NextResponse.next()
}

export const config = {
  matcher: ['/dashboard/:path*', '/leaderboard/:path*', '/login'],
}