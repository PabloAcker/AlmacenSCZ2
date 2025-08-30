'use client'

import { useEffect, useState } from 'react'
import { api } from '@/lib/axios'
import { Input } from '@/components/ui/input'
import { Button } from '@/components/ui/button'
import { Label } from '@/components/ui/label'
import { Eye, EyeOff } from 'lucide-react'
import { ClientSidebar } from '@/components/ClientSidebar'
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from '@/components/ui/dialog'

export default function PerfilPage() {
  const [user, setUser] = useState({ username: '', role: '' })
  const [password, setPassword] = useState('')
  const [showPassword, setShowPassword] = useState(false)
  const [editMode, setEditMode] = useState(false)
  const [dialogOpen, setDialogOpen] = useState(false)

  const userId =
    typeof window !== 'undefined' ? parseInt(localStorage.getItem('user_id') || '', 10) : null

  useEffect(() => {
    if (!userId || isNaN(userId)) return

    api
      .get(`/users/${userId}`)
      .then((res) => {
        setUser({
          username: res.data.username,
          role: res.data.role?.name || 'N/A',
        })
      })
      .catch((err) => {
        console.error('❌ Error al cargar datos del usuario:', err)
      })
  }, [userId])

  const handleSave = async () => {
    if (!userId || isNaN(userId)) return

    try {
      await api.patch(`/users/${userId}`, {
        password_hash: password,
      })

      setDialogOpen(true) // Abre el diálogo de confirmación
      setEditMode(false)
      setPassword('')
    } catch (err) {
      console.error('❌ Error al actualizar contraseña:', err)
      alert('Error al actualizar contraseña.')
    }
  }

  return (
    <div className="flex min-h-screen bg-[#fff9f9]">
      <ClientSidebar />
      <main className="flex-1 p-6">
        <div className="max-w-xl mx-auto mt-10 bg-white p-6 rounded-xl shadow border">
          <h1 className="text-2xl font-bold mb-4 text-center">Perfil de Usuario</h1>

          <div className="space-y-4">
            <div>
              <Label>Nombre de usuario</Label>
              <Input value={user.username} disabled />
            </div>

            <div>
              <Label>Rol</Label>
              <Input value={user.role} disabled />
            </div>

            <div>
              <Label>Contraseña</Label>
              <div className="relative">
                <Input
                  type={showPassword ? 'text' : 'password'}
                  value={editMode ? password : '********'}
                  onChange={(e) => setPassword(e.target.value)}
                  disabled={!editMode}
                />
                {editMode && (
                  <button
                    type="button"
                    className="absolute right-2 top-2 text-gray-500"
                    onClick={() => setShowPassword(!showPassword)}
                  >
                    {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
                  </button>
                )}
              </div>
            </div>

            {!editMode ? (
              <Button onClick={() => setEditMode(true)}>Editar</Button>
            ) : (
              <div className="flex gap-2">
                <Button onClick={handleSave}>Guardar cambios</Button>
                <Button
                  variant="secondary"
                  onClick={() => {
                    setEditMode(false)
                    setPassword('')
                  }}
                >
                  Cancelar
                </Button>
              </div>
            )}
          </div>
        </div>
      </main>

      <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
        <DialogContent className="max-w-sm">
          <DialogHeader>
            <DialogTitle>Contraseña actualizada</DialogTitle>
          </DialogHeader>
          <p className="text-sm text-gray-600">
            Tu contraseña fue modificada correctamente. Por favor, usa la nueva contraseña la
            próxima vez que inicies sesión.
          </p>
          <DialogFooter>
            <Button onClick={() => setDialogOpen(false)}>Cerrar</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  )
}
