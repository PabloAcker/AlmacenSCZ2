"use client";

import { useState, useEffect } from "react";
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

interface Supplier {
  id: number;
  name: string;
  contact_name: string;
  phone: string;
  email: string;
  category: string;
}

interface ProveedorEditModalProps {
  open: boolean;
  onClose: () => void;
  onSuccess: () => void;
  supplier: Supplier;
}

export function ProveedorEditModal({
  open,
  onClose,
  onSuccess,
  supplier,
}: ProveedorEditModalProps) {
  const [form, setForm] = useState<Supplier>(supplier);

  useEffect(() => {
    if (supplier) {
      setForm(supplier);
    }
  }, [supplier]);

  const handleChange = (key: keyof Supplier, value: string) => {
    setForm((prev) => ({ ...prev, [key]: value }));
  };

  const handleSubmit = async () => {
    try {
      await api.patch(`/suppliers/${form.id}`, form);
      toast.success("Proveedor actualizado correctamente");
      onClose();
      onSuccess();
    } catch {
      toast.error("Error al actualizar proveedor");
    }
  };

  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent className="max-w-md">
        <DialogHeader>
          <DialogTitle>Editar Proveedor</DialogTitle>
        </DialogHeader>

        <div className="grid gap-4">
          <div>
            <Label>Nombre</Label>
            <Input
              value={form.name}
              onChange={(e) => handleChange("name", e.target.value)}
            />
          </div>

          <div>
            <Label>Nombre de Contacto</Label>
            <Input
              value={form.contact_name}
              onChange={(e) => handleChange("contact_name", e.target.value)}
            />
          </div>

          <div>
            <Label>Teléfono</Label>
            <Input
              value={form.phone}
              onChange={(e) => handleChange("phone", e.target.value)}
            />
          </div>

          <div>
            <Label>Correo</Label>
            <Input
              type="email"
              value={form.email}
              onChange={(e) => handleChange("email", e.target.value)}
            />
          </div>

          <div>
            <Label>Categoría</Label>
            <Input
              value={form.category}
              onChange={(e) => handleChange("category", e.target.value)}
            />
          </div>
        </div>

        <DialogFooter>
          <Button onClick={handleSubmit}>Guardar cambios</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
