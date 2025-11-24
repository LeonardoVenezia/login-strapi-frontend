"use client"

import { LoginForm } from "@/components/LoginForm"
import { RegisterForm } from "@/components/RegisterForm"
import { useSearchParams } from "next/navigation"
import { useState } from "react"

export default function LoginPage() {
  const searchParams = useSearchParams()
  const registered = searchParams.get("registered")
  const [isLoginView, setIsLoginView] = useState(true)
 
  return (
    <div className="min-h-screen bg-gray-50 flex flex-col justify-center py-12 sm:px-6 lg:px-8">
      <div className="sm:mx-auto sm:w-full sm:max-w-md">
        {isLoginView ? (
          <>
            <h2 className="mt-6 text-center text-3xl font-extrabold text-gray-900">
              Inicia sesión en tu cuenta
            </h2>
            <p className="mt-2 text-center text-sm text-gray-600">
              ¿No tienes cuenta?{" "}
              <button
                onClick={() => setIsLoginView(false)}
                className="font-medium text-blue-600 hover:text-blue-500 focus:outline-none"
              >
                Regístrate
              </button>
            </p>
          </>
        ) : (
          <>
            <h2 className="mt-6 text-center text-3xl font-extrabold text-gray-900">
              Crea tu cuenta
            </h2>
            <p className="mt-2 text-center text-sm text-gray-600">
              ¿Ya tienes una?{" "}
              <button
                onClick={() => setIsLoginView(true)}
                className="font-medium text-blue-600 hover:text-blue-500 focus:outline-none"
              >
                Inicia sesión
              </button>
            </p>
          </>
        )}
      </div>
 
      <div className="mt-8 sm:mx-auto sm:w-full sm:max-w-md">
        <div className="bg-white py-8 px-4 shadow sm:rounded-lg sm:px-10">
          {registered && (
            <div className="mb-4 bg-green-50 border border-green-200 text-green-600 px-4 py-3 rounded">
              ¡Registro exitoso! Por favor, inicia sesión.
            </div>
          )}
          {isLoginView ? <LoginForm /> : <RegisterForm />}
        </div>
      </div>
    </div>
  )
}
