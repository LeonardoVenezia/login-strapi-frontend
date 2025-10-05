// next-auth.d.ts
import { DefaultSession } from "next-auth"

declare module "next-auth" {
  interface Session {
    user: {
      id: string
      strapiToken: string
    } & DefaultSession["user"]
  }

  interface User {
    strapiToken?: string
  }
}

declare module "next-auth/jwt" {
  interface JWT {
    strapiToken?: string
  }
}
