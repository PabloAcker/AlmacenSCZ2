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

interface CajaCierreModalProps {
  open: boolean;
  onClose: () => void;
  sessionId: number;
  totalCalculado: number;
  onSuccess: () => void;
}

export function CajaCierreModal({
  open,
  onClose,
  sessionId,
  totalCalculado,
  onSuccess,
}: CajaCierreModalProps) {
  const [finalAmount, setFinalAmount] = useState("");

  const diferencia = parseFloat(finalAmount || "0") - Number(totalCalculado || 0);

  const handleCerrarCaja = async () => {
    try {
      await api.patch(`/cash-register-sessions/${sessionId}`, {
        closing_amount: parseFloat(finalAmount),
        closed_at: new Date().toISOString(),
        difference: diferencia,
      });

      toast.success("Caja cerrada correctamente");
      onClose();
      onSuccess();
    } catch {
      toast.error("Error al cerrar caja");
    }
  };

  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent className="max-w-md">
        <DialogHeader>
          <DialogTitle>Cierre de Caja</DialogTitle>
        </DialogHeader>

        <div className="space-y-3">
          <label className="block text-sm font-medium mb-1">
            Total esperado en caja: <strong>Bs. {Number(totalCalculado).toFixed(2)}</strong>
          </label>

          <Input
            type="number"
            placeholder="Monto final en caja"
            value={finalAmount}
            onChange={(e) => setFinalAmount(e.target.value)}
          />

          <div className="text-sm">
            Diferencia:{" "}
            <span className={diferencia === 0 ? "text-green-600" : "text-red-600"}>
              Bs. {diferencia.toFixed(2)}
            </span>
          </div>
        </div>

        <DialogFooter className="pt-4">
          <Button onClick={handleCerrarCaja}>Cerrar Caja</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
