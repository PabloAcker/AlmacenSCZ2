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

interface MovimientoFormProps {
  open: boolean;
  onClose: () => void;
  sessionId: number;
  onSuccess: () => void;
  type: "income" | "expense";
}

export function MovimientoForm({
  open,
  onClose,
  sessionId,
  onSuccess,
  type,
}: MovimientoFormProps) {
  const [amount, setAmount] = useState("");
  const [description, setDescription] = useState("");

  const handleSubmit = async () => {
    try {
      await api.post("/cash-movements", {
        amount: parseFloat(amount),
        description,
        type,
        session_id: sessionId,
      });

      toast.success("Movimiento registrado correctamente");
      onClose();
      onSuccess();
    } catch {
      toast.error("Error al registrar movimiento");
    }
  };

  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent className="max-w-md">
        <DialogHeader>
          <DialogTitle>
            {type === "income" ? "Registrar Ingreso" : "Registrar Egreso"}
          </DialogTitle>
        </DialogHeader>

        <div className="space-y-4">
          <div>
            <Label>Monto</Label>
            <Input
              type="number"
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
            />
          </div>

          <div>
            <Label>Descripción</Label>
            <Input
              type="text"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
            />
          </div>
        </div>

        <DialogFooter className="pt-4">
          <Button onClick={handleSubmit}>Guardar</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
