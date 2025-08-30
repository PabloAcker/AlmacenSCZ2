"use client";

import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from "@/components/ui/dialog";
import { CashMovement } from "@/types";
import { Button } from "./ui/button";

interface Props {
  open: boolean;
  onClose: () => void;
  movements: CashMovement[];
  sessionId: number;
}

export function CajaHistorialModal({ open, onClose, movements, sessionId }: Props) {
  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent className="max-w-2xl">
        <DialogHeader>
          <DialogTitle>Historial de Movimientos - Sesión #{sessionId}</DialogTitle>
        </DialogHeader>

        <div className="overflow-auto max-h-[400px]">
          <table className="min-w-full text-sm">
            <thead className="bg-muted text-muted-foreground">
              <tr>
                <th className="p-2 text-left border-b">Fecha</th>
                <th className="p-2 text-left border-b">Tipo</th>
                <th className="p-2 text-left border-b">Monto</th>
                <th className="p-2 text-left border-b">Descripción</th>
              </tr>
            </thead>
            <tbody>
              {movements.map((m) => (
                <tr key={m.id} className="border-t">
                  <td className="p-2">{new Date(m.timestamp).toLocaleString()}</td>
                  <td className="p-2 capitalize">{m.type}</td>
                  <td className="p-2">Bs. {Number(m.amount).toFixed(2)}</td>
                  <td className="p-2">{m.description}</td>
                </tr>
              ))}
              {movements.length === 0 && (
                <tr>
                  <td colSpan={4} className="text-center py-4 text-muted-foreground">
                    No hay movimientos registrados.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        <DialogFooter className="pt-4">
          <Button onClick={onClose}>Cerrar</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
