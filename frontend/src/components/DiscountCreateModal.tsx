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
import { Discount } from "@/types";
import { toast } from "sonner";

interface DiscountCreateModalProps {
  open: boolean;
  onClose: () => void;
  onSelect: (discount: Discount) => void;
}

export default function DiscountCreateModal({
  open,
  onClose,
  onSelect,
}: DiscountCreateModalProps) {
  const [name, setName] = useState("");
  const [amount, setAmount] = useState("");

  const handleSubmit = async () => {
    const parsedAmount = parseFloat(amount);
    if (isNaN(parsedAmount) || parsedAmount <= 0) {
      toast.error("Ingresa un monto válido");
      return;
    }

    try {
      const res = await api.post("/discounts", {
        name: name.trim() || undefined,
        amount: parsedAmount,
      });
      toast.success("Descuento creado correctamente");
      onSelect(res.data);
      setName("");
      setAmount("");
      onClose();
    } catch {
      toast.error("Error al crear descuento");
    }
  };

  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent className="max-w-md">
        <DialogHeader>
          <DialogTitle>Nuevo Descuento</DialogTitle>
        </DialogHeader>

        <div className="grid gap-4">
          <div>
            <Label>Nombre (opcional)</Label>
            <Input value={name} onChange={(e) => setName(e.target.value)} />
          </div>
          <div>
            <Label>Monto (%)</Label>
            <Input
              type="number"
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
            />
          </div>
        </div>

        <DialogFooter>
          <Button onClick={handleSubmit}>Guardar</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
