import { NextRequest, NextResponse } from 'next/server';

const SESSION_COOKIE = process.env.SESSION_COOKIE_NAME ?? 'roadmaps_session';
const PUBLIC_PATHS = new Set(['/sign-in']);

export function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;
  const session = request.cookies.get(SESSION_COOKIE)?.value;
  const signedIn = Boolean(session);

  if (!signedIn && !PUBLIC_PATHS.has(pathname) && pathname !== '/') {
    const url = request.nextUrl.clone();
    url.pathname = '/sign-in';
    return NextResponse.redirect(url);
  }

  if (!signedIn && pathname === '/') {
    const url = request.nextUrl.clone();
    url.pathname = '/sign-in';
    return NextResponse.redirect(url);
  }

  if (signedIn && (pathname === '/sign-in' || pathname === '/')) {
    const url = request.nextUrl.clone();
    url.pathname = '/browse';
    return NextResponse.redirect(url);
  }

  return NextResponse.next();
}

export const config = {
  matcher: ['/((?!_next/static|_next/image|favicon.ico|.*\\..*).*)'],
};
