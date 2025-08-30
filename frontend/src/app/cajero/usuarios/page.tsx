"use client";

import { useEffect, useState } from "react";
import { api } from "@/lib/axios";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Pencil, Plus, Trash2 } from "lucide-react";
import { UserCreateModal } from "@/components/UserCreateModal";
import { UserEditModal } from "@/components/UserEditModal";
import { toast } from "sonner";
import { ClientSidebar } from "@/components/ClientSidebar";
import {
  AlertDialog,
  AlertDialogContent,
  AlertDialogHeader,
  AlertDialogFooter,
  AlertDialogCancel,
  AlertDialogAction,
  AlertDialogTitle,
  AlertDialogDescription,
} from "@/components/ui/alert-dialog";

interface Role {
  id: number;
  name: string;
}

interface User {
  id: number;
  username: string;
  role: Role | null;
  role_id: number;
  active: boolean;
}

export default function UsuariosPage() {
  const [users, setUsers] = useState<User[]>([]);
  const [roles, setRoles] = useState<Role[]>([]);
  const [filtered, setFiltered] = useState<User[]>([]);
  const [search, setSearch] = useState("");
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [editUser, setEditUser] = useState<User | null>(null);
  const [usuarioAEliminar, setUsuarioAEliminar] = useState<User | null>(null);

  const rolLocal = typeof window !== "undefined" ? localStorage.getItem("rol") : null;
  const isAdmin = rolLocal === "admin";

  const fetchUsers = async () => {
    try {
      const res = await api.get("/users");
      setUsers(res.data);
      setFiltered(res.data);
    } catch {
      toast.error("Error al obtener usuarios");
    }
  };

  const fetchRoles = async () => {
    try {
      const res = await api.get("/roles");
      setRoles(res.data);
    } catch {
      toast.error("Error al obtener roles");
    }
  };

  const handleDeleteConfirm = async () => {
    if (!usuarioAEliminar) return;

    try {
      await api.delete(`/users/${usuarioAEliminar.id}`);
      toast.success("Usuario eliminado permanentemente");
      setUsers((prev) => prev.filter((u) => u.id !== usuarioAEliminar.id));
      setUsuarioAEliminar(null);
    } catch {
      toast.error("Error al eliminar usuario");
    }
  };

  const handleToggleActive = async (user: User) => {
    const newStatus = user.active ? 0 : 1;
    try {
      await api.patch(`/users/changeStatus/${user.id}/${newStatus}`);
      toast.success(`Usuario ${newStatus === 1 ? "activado" : "suspendido"}`);
      fetchUsers();
    } catch {
      toast.error("Error al cambiar estado del usuario");
    }
  };

  useEffect(() => {
    fetchUsers();
    fetchRoles();
  }, []);

  useEffect(() => {
    const term = search.toLowerCase();
    setFiltered(
      users.filter(
        (u) =>
          u.username.toLowerCase().includes(term) ||
          u.role?.name?.toLowerCase().includes(term)
      )
    );
  }, [search, users]);

  return (
    <div className="flex min-h-screen">
      <ClientSidebar />
      <main className="flex-1 p-6 min-h-screen bg-background text-foreground">
        <h1 className="text-3xl font-bold mb-6">Gestión de Usuarios</h1>

        <div className="flex justify-between items-center mb-4 gap-4">
          <Input
            placeholder="Buscar por nombre o rol"
            className="max-w-md"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
          {isAdmin && (
            <Button onClick={() => setShowCreateModal(true)}>
              <Plus className="w-4 h-4 mr-2" />
              Añadir usuario
            </Button>
          )}
        </div>

        <div className="overflow-x-auto rounded-md border border-border">
          <table className="min-w-full text-sm">
            <thead className="bg-muted text-muted-foreground">
              <tr>
                <th className="p-3 text-left border-b">Nombre</th>
                <th className="p-3 text-left border-b">Rol</th>
                <th className="p-3 text-left border-b">Estado</th>
                {isAdmin && <th className="p-3 text-center border-b">Activar/Suspender</th>}
                <th className="p-3 text-center border-b">Editar</th>
                {isAdmin && <th className="p-3 text-center border-b">Eliminar</th>}
              </tr>
            </thead>
            <tbody>
              {filtered.map((u) => (
                <tr key={u.id} className="border-t hover:bg-muted/50">
                  <td className="p-3">{u.username}</td>
                  <td className="p-3">{u.role?.name || "N/A"}</td>
                  <td className="p-3">{u.active ? "Activo" : "Suspendido"}</td>

                  {isAdmin && (
                    <td className="p-3 text-center">
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => handleToggleActive(u)}
                      >
                        {u.active ? "Suspender" : "Activar"}
                      </Button>
                    </td>
                  )}

                  <td className="p-3 text-center">
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => setEditUser(u)}
                    >
                      <Pencil className="w-4 h-4 text-primary" />
                    </Button>
                  </td>

                  {isAdmin && (
                    <td className="p-3 text-center">
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => setUsuarioAEliminar(u)}
                      >
                        <Trash2 className="w-4 h-4 text-destructive" />
                      </Button>
                    </td>
                  )}
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {showCreateModal && (
          <UserCreateModal
            open={showCreateModal}
            onClose={() => setShowCreateModal(false)}
            onSuccess={fetchUsers}
            roles={roles}
          />
        )}

        {editUser && (
          <UserEditModal
            open={!!editUser}
            onClose={() => setEditUser(null)}
            onSuccess={() => {
              setEditUser(null);
              fetchUsers();
            }}
            roles={roles}
            user={editUser}
          />
        )}

        <AlertDialog open={!!usuarioAEliminar} onOpenChange={() => setUsuarioAEliminar(null)}>
          <AlertDialogContent>
            <AlertDialogHeader>
              <AlertDialogTitle>¿Está seguro de eliminar al usuario?</AlertDialogTitle>
              <AlertDialogDescription>
                Esta acción eliminará permanentemente al usuario del sistema. No se podrá recuperar.
              </AlertDialogDescription>
            </AlertDialogHeader>
            <AlertDialogFooter>
              <AlertDialogCancel>Cancelar</AlertDialogCancel>
              <AlertDialogAction onClick={handleDeleteConfirm}>Confirmar</AlertDialogAction>
            </AlertDialogFooter>
          </AlertDialogContent>
        </AlertDialog>
      </main>
    </div>
  );
}
