"use client"

import { useParams } from "next/navigation"
import { ArrowLeft } from "lucide-react"
import Link from "next/link"
import ProductoForm from "@/components/usuario/UsuarioForm"

export default function EditarProductoPage() {
    const params = useParams<{ id: string }>()
    const id = params.id ? parseInt(params.id, 10) : 0
    
  return (
    <div className="flex h-screen bg-background">
        <main className="flex-1 overflow-y-auto">
            <div className="p-8">
              <div className="mb-6">
                <Link
                  href="/usuarios"
                  className="mb-4 inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground"
                >
                <ArrowLeft className="h-4 w-4" />
                <span>Volver a los usuarios</span>
                </Link>
                <h1 className="text-3xl font-bold text-teal-900">Editar Usuario</h1>
                <p className="text-muted-foreground">Edita este usuario del sistema</p>
              </div>
                <div className="mx-auto max-w-3xl">
                    <ProductoForm usuarioId={id} />
                </div>
            </div>
        </main>
    </div>
  )
}