// auth.ts
import NextAuth from "next-auth"
import Google from "next-auth/providers/google"
import Credentials from "next-auth/providers/credentials"

export const { handlers, signIn, signOut, auth } = NextAuth({
  providers: [
    Google({
      clientId: process.env.GOOGLE_CLIENT_ID,
      clientSecret: process.env.GOOGLE_CLIENT_SECRET,
    }),
    Credentials({
      name: "Credentials",
      credentials: {
        email: { label: "Email", type: "email" },
        password: { label: "Password", type: "password" }
      },
      async authorize(credentials) {
        if (!credentials?.email || !credentials?.password) {
          return null
        }

        try {
          // Autenticar con Strapi
          const strapiResponse = await fetch(
            `${process.env.NEXT_PUBLIC_STRAPI_URL}/api/auth/local`,
            {
              method: "POST",
              headers: {
                "Content-Type": "application/json",
              },
              body: JSON.stringify({
                identifier: credentials.email,
                password: credentials.password,
              }),
            }
          )

          if (!strapiResponse.ok) {
            return null
          }

          const data = await strapiResponse.json()

          // Retornar usuario
          return {
            id: data.user.id.toString(),
            email: data.user.email,
            name: data.user.username,
            strapiToken: data.jwt,
          }
        } catch (error) {
          console.error("Error en autenticación:", error)
          return null
        }
      },
    }),
  ],
  callbacks: {
    async signIn({ user, account, profile }) {
      // Si es login con Google, crear/actualizar usuario en Strapi
      if (account?.provider === "google") {
        try {
          const strapiResponse = await fetch(
            `${process.env.NEXT_PUBLIC_STRAPI_URL}/api/auth/google/callback?access_token=${account.access_token}`
          )

          if (strapiResponse.ok) {
            const data = await strapiResponse.json()
            user.strapiToken = data.jwt
            user.id = data.user.id.toString()
          }
        } catch (error) {
          console.error("Error conectando con Strapi:", error)
          return false
        }
      }
      return true
    },
    async jwt({ token, user, account }) {
      // Añadir strapiToken al JWT
      if (user) {
        token.strapiToken = user.strapiToken
        token.id = user.id
      }
      return token
    },
    async session({ session, token }) {
      // Añadir datos al session
      if (token) {
        session.user.id = token.id as string
        session.user.strapiToken = token.strapiToken as string
      }
      return session
    },
  },
  pages: {
    signIn: "/login",
  },
  session: {
    strategy: "jwt",
  },
})
