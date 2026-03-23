"use client"

import { useState, useEffect } from "react"
import Link from "next/link"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { useRouter } from "next/navigation"
import { toast } from "react-hot-toast"
import { Label } from "@/components/ui/label"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { ArrowLeft, Save } from "lucide-react"
import { createUsuario, getUsuarios, updateUsuario, getUsurioId, type CreateUsuarioData } from "@/services/usuario"

interface UsuarioFormProps {
  usuarioId?: number
}

export default function UsuarioForm({usuarioId}:UsuarioFormProps){
  const router = useRouter();
  const isEditing = !!usuarioId

  const[formData, setFormData] = useState<CreateUsuarioData>({
    nombre: "",
    email: "",
    telefono: "",
    edad: 0,
  })

  const [loadingData, setLoadingData] = useState(isEditing)
  const[loading, setLoading] = useState(false);
  const[error, setError] = useState<string | null>(null);

  useEffect(()=>{
    if(!usuarioId) return

    const fecthUsuarios = async ()=>{
      try{
        setLoadingData(true)
        const data= await getUsurioId(usuarioId)
        setFormData({
          nombre: data.nombre,
          email: data.email,
          telefono: data.telefono,
          edad: data.edad
        })
      }catch(err:any){
        console.error("Error al cargar el usuario: ", err)
        const mensajeError = err.response?.data?.message 
        || err.message 
        || "Error al cargar"
        toast.error(mensajeError)
        router.push("/usuarios")
      }finally{
        setLoadingData(false)
      }
    }
    fecthUsuarios()
  },[usuarioId, router])

    
  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
      setFormData(prev => ({
      ...prev,
      [name]: name === "categoria" || name === "precio" 
        ? Number(value)
        : value
    }))
  }

  
  const handleSumit= async(e:React.FormEvent)=>{
    e.preventDefault();
    setError(null);
    
    if(!formData.nombre.trim()||!formData.email.trim()){
      setError("El nombre y email son obligatorios");
      return
    }
    
    if (formData.edad < 0) {
          setError("Debe ingresar una edad válida");
          return
    }
    
    try{
      setLoading(true)
      if(isEditing){
        await updateUsuario(usuarioId, formData)
        toast.success("Usuario editado correctamente")

      }else{
        await createUsuario(formData);
        toast.success("Usuario creado con éxito");
      }
      router.push("/usuarios");
    
    }catch(err: any){
      setError("Error al crear el usuario.");
      if(err.response?.data?.message){
        setError(err.response.data.message);
      }else if (err.response?.data) {
        const errores = Object.values(err.response.data).flat().join(", ")
        setError(errores)
      } else {
        setError(`Error al ${isEditing ? 'actualizar' : 'crear'} el usuario. Inténtalo de nuevo.`)
        console.error(err);
      }
      }finally{
      setLoading(false);
    }
  }

  if (loadingData) {
    return (
      <div className="flex justify-center items-center py-12">
        <div className="text-gray-600">Cargando...</div>
      </div>
    )
  }

  return(
    <div className="px-4 py-6">
      <Card>
        <CardHeader>
            <CardTitle className="text-indigo-800">Información del Usuario</CardTitle>
            <CardDescription>Completa los datos del usuario que deseas agregar</CardDescription>
        </CardHeader>

        <CardContent>
          <form className="space-y-6">
            <div className="grid gap-6 md:grid-cols-2">
              <div className="space-y-2">
                <Label htmlFor="name" className="font-bold text-slate-900 tracking-tight">Nombre del Usuario *</Label>
                  <Input 
                  type="text"
                  value={formData.nombre}
                  onChange={handleChange}
                  name="nombre"
                  disabled={loading}
                  id="name" placeholder="Ej: Juan Pérez" required />
              </div>

              <div className="space-y-2">
                <Label htmlFor="sku" className="font-bold text-slate-900 tracking-tight">Telefono</Label>
                <Input 
                type="number"
                value={formData.telefono}
                onChange={handleChange}
                name="telefono"
                disabled={loading}
                id="sku" placeholder="Ej: 1234567890" required />
              </div>
            </div>

            {/* Ajuste 1: Textarea → Input type="email" */}
            <div className="space-y-2">
              <Label htmlFor="description" className="font-bold text-slate-900 tracking-tight">Correo Electrónico</Label>
                <Input
                type="email"
                value={formData.email}
                onChange={handleChange}
                name="email"
                disabled={loading}
                id="description" placeholder="Ej: juan.perez@example.com" />
            </div>

            {/* Ajuste 4: simplificar contenedor de edad */}
            <div className="max-w-xs">
              <div className="space-y-2">
                <Label htmlFor="category" className="font-bold text-slate-900 tracking-tight">Edad *</Label>
                <Input
                type="number"
                value={formData.edad}
                onChange={handleChange}
                name="edad"
                disabled={loading}
                id="category" placeholder="Ej: 25" required />
              </div>
            </div>

            {/* Ajuste 2: botones responsivos */}
            <div className="flex flex-col sm:flex-row gap-3 pt-4">
              <Button type="submit"
              onClick={handleSumit}
              disabled={loading}
              className="w-full sm:w-auto gap-2 bg-green-600 hover:bg-green-700 text-white">
              {loading ? 'Guardando...' 
              :isEditing? 'Editar usuario':'Guardar usuario'}
              <Save className="h-4 w-4" />
              </Button>
              <Link href="/usuarios" className="w-full sm:w-auto">
                <Button className="w-full sm:w-auto bg-red-600 hover:bg-red-700 text-white"
                type="button" 
                onClick={() => router.back()}
                disabled={loading}
                variant="outline">
                    Cancelar
                </Button>
              </Link>
            </div>
          </form>
        </CardContent>
      </Card>
    </div>
  )
}