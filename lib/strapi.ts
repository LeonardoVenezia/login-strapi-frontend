
import { auth } from "@/auth"

export async function fetchStrapi(endpoint: string, options: RequestInit = {}) {
  const session = await auth()
  
  const url = `${process.env.NEXT_PUBLIC_STRAPI_URL}${endpoint}`
  
  const headers: HeadersInit = {
    "Content-Type": "application/json",
    ...options.headers,
  }

  // Añadir token de autenticación si existe
  if (session?.user?.strapiToken) {
    headers.Authorization = `Bearer ${session.user.strapiToken}`
  }

  const response = await fetch(url, {
    ...options,
    headers,
  })

  if (!response.ok) {
    throw new Error(`Strapi request failed: ${response.statusText}`)
  }

  return response.json()
}

// Ejemplo de uso en Server Component:
// const data = await fetchStrapi("/api/articles?populate=*")
