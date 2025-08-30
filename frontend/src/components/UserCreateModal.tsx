"use client";

import { useState } from "react";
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

interface UserCreateModalProps {
  open: boolean;
  onClose: () => void;
  onSuccess: () => void;
  roles: Role[];
}

export function UserCreateModal({
  open,
  onClose,
  onSuccess,
  roles,
}: UserCreateModalProps) {
  const [form, setForm] = useState({
    username: "",
    password_hash: "",
    role_id: 0,
  });

  const handleChange = (key: string, value: string | number) => {
    setForm((prev) => ({ ...prev, [key]: value }));
  };

  const handleSubmit = async () => {
    try {
      await api.post("/users", form);
      toast.success("Usuario creado correctamente");
      onSuccess();
      onClose();
    } catch (err) {
      console.error(err);
      toast.error("Error al crear usuario");
    }
  };

  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent className="max-w-md">
        <DialogHeader>
          <DialogTitle>Nuevo Usuario</DialogTitle>
        </DialogHeader>

        <div className="space-y-4">
          <div>
            <Label>Usuario</Label>
            <Input
              value={form.username}
              onChange={(e) => handleChange("username", e.target.value)}
            />
          </div>

          <div>
            <Label>Contraseña</Label>
            <Input
              type="password"
              value={form.password_hash}
              onChange={(e) => handleChange("password_hash", e.target.value)}
            />
          </div>

          <div>
            <Label>Rol</Label>
            <select
              className="w-full border rounded p-2"
              value={form.role_id}
              onChange={(e) => handleChange("role_id", Number(e.target.value))}
            >
              <option value={0}>Seleccionar</option>
              {roles.map((role) => (
                <option key={role.id} value={role.id}>
                  {role.name}
                </option>
              ))}
            </select>
          </div>
        </div>

        <DialogFooter className="pt-4">
          <Button onClick={handleSubmit}>Guardar Usuario</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
