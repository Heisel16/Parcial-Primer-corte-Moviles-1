"use client"

import { ArrowLeft, Save } from "lucide-react"
import Link from "next/link"
import { useParams, useRouter } from "next/navigation"
import ProductoForm from "@/components/usuario/UsuarioForm"

export default function NuevoProductoPage() {
  const params = useParams<{ id: string }>()
  const id = params.id ? parseInt(params.id, 10) : 0
  
  return (
    <div className="min-h-screen bg-background">
      <main className="mx-auto max-w-3xl px-4 py-6">
        <div className="p-8">
          <div className="mb-6">
            <Link
              href="/usuarios"
              className="mb-4 inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground"
            >
            <ArrowLeft className="h-4 w-4" />
            <span>Volver a los Usuarios</span>
            </Link>
            <h1 className="text-2xl sm:text-3xl font-bold text-teal-900">Nuevo usuario</h1>
            <p className="text-muted-foreground">guarda este usuario en el sistema</p>
          </div>
            <div className="mx-auto max-w-3xl">
                <ProductoForm usuarioId={id} />
            </div>
        </div>
      </main>
    </div>
  )
}