import { PrismaAdapter } from "@auth/prisma-adapter"
import NextAuth from "next-auth"
import Google from "next-auth/providers/google"
import { prisma } from "./lib/prisma"
import { cache } from "react"

const { handlers, signIn, signOut, auth: uncachedAuth } = NextAuth({
  providers: [Google({
    clientId: process.env.AUTH_GOOGLE_ID,
    clientSecret: process.env.AUTH_GOOGLE_SECRET,
  })],
  adapter: PrismaAdapter(prisma)
})

const auth = cache(uncachedAuth)

export { handlers, signIn, signOut, auth }