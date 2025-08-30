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

interface Props {
  open: boolean;
  onClose: () => void;
  onSuccess: () => void;
}

export function ProductCategoryCreateModal({ open, onClose, onSuccess }: Props) {
  const [name, setName] = useState("");

  const handleSubmit = async () => {
    if (!name.trim()) {
      toast.error("Ingresa un nombre");
      return;
    }
    try {
      await api.post("/product-categories", { name });
      toast.success("Categoría creada correctamente");
      setName("");
      onClose();
      onSuccess();
    } catch {
      toast.error("Error al crear categoría");
    }
  };

  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent className="max-w-md">
        <DialogHeader>
          <DialogTitle>Nueva Categoría</DialogTitle>
        </DialogHeader>

        <div className="grid gap-4">
          <div>
            <Label>Nombre</Label>
            <Input value={name} onChange={(e) => setName(e.target.value)} />
          </div>
        </div>

        <DialogFooter>
          <Button onClick={handleSubmit}>Guardar</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}