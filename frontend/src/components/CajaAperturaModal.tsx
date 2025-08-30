// src/components/CajaAperturaModal.tsx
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
import { toast } from "sonner";

interface CajaAperturaModalProps {
  open: boolean;
  onClose: () => void;
  onSuccess: () => void;
}

export function CajaAperturaModal({ open, onClose, onSuccess }: CajaAperturaModalProps) {
  const [initialAmount, setInitialAmount] = useState("");

  const handleApertura = async () => {
    const userIdString = localStorage.getItem("user_id");
    const user_id = userIdString ? Number(userIdString) : 0;
    const amount = parseFloat(initialAmount);

    if (!amount || isNaN(amount) || amount <= 0 || !user_id) {
      toast.error("Debe ingresar el monto inicial y tener sesión activa");
      return;
    }

    try {
      await api.post("/cash-register-sessions", {
        opening_amount: amount,
        user_id,
      });

      toast.success("Caja abierta correctamente");
      onClose();
      onSuccess();
    } catch {
      toast.error("Error al abrir caja");
    }
  };

  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent className="max-w-md">
        <DialogHeader>
          <DialogTitle>Apertura de Caja</DialogTitle>
        </DialogHeader>

        <Input
          type="number"
          placeholder="Monto inicial"
          value={initialAmount}
          onChange={(e) => setInitialAmount(e.target.value)}
        />

        <DialogFooter className="pt-4">
          <Button onClick={handleApertura}>Abrir Caja</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
