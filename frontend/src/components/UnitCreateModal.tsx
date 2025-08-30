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

export function UnitCreateModal({ open, onClose, onSuccess }: Props) {
  const [name, setName] = useState("");

  const handleSubmit = async () => {
    if (!name.trim()) {
      toast.error("Ingresa un nombre");
      return;
    }
    try {
      await api.post("/units", { name });
      toast.success("Unidad creada correctamente");
      setName("");
      onClose();
      onSuccess();
    } catch {
      toast.error("Error al crear unidad");
    }
  };

  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent className="max-w-md">
        <DialogHeader>
          <DialogTitle>Nueva Unidad</DialogTitle>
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