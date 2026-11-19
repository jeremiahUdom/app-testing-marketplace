import { NextRequest, NextResponse } from "next/server"

export const customRedirect = (request: NextRequest, pathname: string, errorCode?: string) => {
  const url = request.nextUrl.clone()
  url.pathname = pathname
  url.search = ""

  if (errorCode) {
    url.searchParams.set("code", errorCode)
  }

  const response = NextResponse.redirect(url)
  response.headers.set("Cache-Control", "private, no-store")

  return response
}