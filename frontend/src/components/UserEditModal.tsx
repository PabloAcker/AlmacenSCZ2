"use client";

import { useEffect, useState } from "react";
import { api } from "@/lib/axios";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { toast } from "sonner";

interface Role {
  id: number;
  name: string;
}

interface User {
  id: number;
  username: string;
  role_id: number;
}

interface UserEditModalProps {
  open: boolean;
  onClose: () => void;
  onSuccess: () => void;
  user: User;
  roles: Role[];
}

export function UserEditModal({
  open,
  onClose,
  onSuccess,
  user,
  roles,
}: UserEditModalProps) {
  const [form, setForm] = useState<User>(user);
  const [currentRole, setCurrentRole] = useState<string>("");

  useEffect(() => {
    const storedRole = localStorage.getItem("rol") || "";
    setCurrentRole(storedRole);
  }, []);

  useEffect(() => {
    setForm(user);
  }, [user]);

  const handleChange = (key: keyof User, value: string | number) => {
    setForm((prev) => ({ ...prev, [key]: value }));
  };

  const handleSubmit = async () => {
    try {
      const payload: { username: string; role_id?: number } = { username: form.username };
      if (currentRole === "admin") {
        payload.role_id = form.role_id;
      }

      await api.patch(`/users/${form.id}`, payload);

      toast.success("Usuario actualizado correctamente");
      onSuccess();
      onClose();
    } catch (err) {
      console.error(err);
      toast.error("Error al actualizar usuario");
    }
  };

  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent className="max-w-md">
        <DialogHeader>
          <DialogTitle>Editar Usuario</DialogTitle>
        </DialogHeader>

        <div className="space-y-4">
          <div>
            <Label>Nombre de usuario</Label>
            <Input
              value={form.username}
              onChange={(e) => handleChange("username", e.target.value)}
            />
          </div>

          {currentRole === "admin" && (
            <div>
              <Label>Rol</Label>
              <select
                className="w-full border rounded p-2"
                value={form.role_id}
                onChange={(e) => handleChange("role_id", Number(e.target.value))}
              >
                <option value={0} disabled>Seleccionar</option>
                {roles.map((role) => (
                  <option key={role.id} value={role.id}>
                    {role.name}
                  </option>
                ))}
              </select>
            </div>
          )}
        </div>

        <DialogFooter className="pt-4">
          <Button onClick={handleSubmit}>Guardar Cambios</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
