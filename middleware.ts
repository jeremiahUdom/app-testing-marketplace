import { NextResponse } from "next/server"
import type { NextRequest } from "next/server"
import { auth } from "./auth" 

const protectedRoutes = ["/dashboard", "/onboarding", "/campaign/create"]

export default async function middleware(request: NextRequest) {
  const session = await auth()
  const {pathname} = request.nextUrl
  const isProtected = protectedRoutes.some((route) =>pathname.startsWith(route))

  if (isProtected && !session) {
    console.log("protected")
    return NextResponse.redirect(new URL("/auth", request.url))
  }

  return NextResponse.next()
}