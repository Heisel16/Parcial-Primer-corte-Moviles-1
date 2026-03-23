"use client"

import { Card, CardContent, CardHeader } from '@/components/ui/card';
import {Table,TableBody,TableCell,TableHead,TableHeader,TableRow} from "@/components/ui/table"
import {Button} from "@/components/ui/button";
import { Input } from '@/components/ui/input';
import Link from 'next/link';
import { Pencil, Trash2, Search, Plus } from 'lucide-react';
import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import toast from 'react-hot-toast';
import { getUsuarios, deleteUsuario } from '@/services/usuario';


export default function UsuariosPage() {
  const [usuarios, setUsuarios] = useState<any[]>([]);
  const [searchTerm, setSearchTerm] = useState('');
  const[error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false)
  const router = useRouter();

    useEffect(()=>{
    const fecthProductos= async()=>{
      try{
        const usuario= await getUsuarios();
        console.log("Datos: ",usuario)
        setLoading(true)
        setUsuarios(usuario)
      }catch(err:any){
        console.error("Error al cargar los usuarios: ", err)
        setError(err)
      }finally{
        setLoading(false)
      }
    }
    fecthProductos()
  },[])

    const handleDelete = async(id:number)=>{
    if(!confirm("¿Estas seguro que deseas eliminar esta usuario?")){
          return
    }

    try{
      setLoading(true)
      await deleteUsuario(id)
      toast.success("usuario eliminado correctamente")

      setUsuarios(prev=>
            prev.filter(pro=>pro.id !==id)
      )

    }catch(err:any){
      toast.error("No se pudo eliminar el usuario")
      console.error(error)
    }finally{
      setLoading(false)
    }

  }
  return (
    <div className="flex h-screen bg-background">
      <main className="flex-1 overflow-y-auto">
        <div className="p-8">
          <div className="mb-8 flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold text-teal-900">Usuarios</h1>
              <p className="text-muted-foreground">Gestiona los usuarios de tu sistema</p>
            </div>
            <Link href="/usuarios/nuevo">
              <Button className="gap-2">
                <Plus className="h-4 w-4" />
                Nuevo Usuario
              </Button>
            </Link>
          </div>

          <Card>
            <CardHeader>
              <div className="flex items-center gap-4">
                <div className="relative flex-1">
                  <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                  <Input placeholder="Buscar usuarios..." className="pl-10" />
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead className='text-center font-bold'>Id</TableHead>
                    <TableHead className='text-center font-bold'>Nombre</TableHead>
                    <TableHead className='text-center font-bold'>Email</TableHead>
                    <TableHead className='text-center font-bold'>Telefono</TableHead>
                    <TableHead className='text-center font-bold'>Edad</TableHead>
                    <TableHead className="text-right font-bold">Acciones</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {usuarios.map((usuario) => (
                    <TableRow key={usuario.id}>
                      <TableCell className=" text-center font-medium">{usuario.id}</TableCell>
                      <TableCell className=" text-center font-medium">{usuario.nombre}</TableCell>
                      <TableCell className="text-center">
                        <span className="rounded-full bg-secondary px-2 py-1 text-xs font-medium text-secondary-foreground">
                          {usuario.email}
                        </span>
                      </TableCell>
                      <TableCell className="text-center">{usuario.telefono}</TableCell>
                      <TableCell className="text-center">{usuario.edad}</TableCell>
                      <TableCell className="text-right">
                        <div className="flex justify-end gap-2">
                          <Button 
                          onClick={() => router.push(`/usuarios/${usuario.id}/editar`)}
                          className="h-8 w-8 ghost">
                            <Pencil className="h-4 w-4" />
                            <span className="sr-only">Editar usuario</span>
                          </Button>
                          <Button
                           onClick={()=>handleDelete(usuario.id)}
                            className="h-8 w-8 text-destructive hover:bg-destructive/10 hover:text-destructive ghost"
                          >
                            <Trash2
                            className="h-4 w-4" />
                            <span className="sr-only">Eliminar usuario</span>
                          </Button>
                        </div>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </div>
      </main>
    </div>
  )

}

