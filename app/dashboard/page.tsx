// app/dashboard/page.tsx
import { auth, signOut } from "@/auth"
import { redirect } from "next/navigation"

export default async function DashboardPage() {
  const session = await auth()

  if (!session) {
    redirect("/login")
  }

  return (
    <div className="min-h-screen bg-gray-100">
      <nav className="bg-white shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-16 items-center">
            <h1 className="text-xl font-bold">Dashboard</h1>
            <form
              action={async () => {
                "use server"
                await signOut({ redirectTo: "/login" })
              }}
            >
              <button
                type="submit"
                className="px-4 py-2 text-sm font-medium text-white bg-red-600 rounded-md hover:bg-red-700"
              >
                Cerrar sesión
              </button>
            </form>
          </div>
        </div>
      </nav>

      <main className="max-w-7xl mx-auto py-6 sm:px-6 lg:px-8">
        <div className="px-4 py-6 sm:px-0">
          <div className="bg-white shadow rounded-lg p-6">
            <h2 className="text-2xl font-bold mb-4">
              Bienvenido, {session.user?.name || session.user?.email}
            </h2>
            <div className="space-y-2">
              <p className="text-gray-600">
                <strong>Email:</strong> {session.user?.email}
              </p>
              <p className="text-gray-600">
                <strong>ID de Usuario:</strong> {session.user?.id}
              </p>
              <p className="text-sm text-gray-500 mt-4">
                Token de Strapi disponible para hacer peticiones autenticadas
              </p>
            </div>
          </div>
        </div>
      </main>
    </div>
  )
}
