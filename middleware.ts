// middleware.ts
import { auth } from "@/auth"
import { NextResponse } from "next/server"

export default auth((req) => {
  const isLoggedIn = !!req.auth
  const isOnDashboard = req.nextUrl.pathname.startsWith("/dashboard")
  const isOnProfile = req.nextUrl.pathname.startsWith("/profile")
  const isOnLogin = req.nextUrl.pathname.startsWith("/login")
 
  // Redirigir a dashboard si ya está autenticado y va al login o registro
  if (isOnLogin && isLoggedIn) {
    return NextResponse.redirect(new URL("/dashboard", req.url))
  }
 
  // Redirigir a login si no está autenticado y va al dashboard
  if (isOnDashboard && isOnProfile &&!isLoggedIn) {
    return NextResponse.redirect(new URL("/login", req.url))
  }

  return NextResponse.next()
})

export const config = {
  matcher: ["/((?!api|_next/static|_next/image|favicon.ico).*)"],
}
