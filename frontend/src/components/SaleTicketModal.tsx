"use client";

import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Payment } from "@/types";

interface ProductItem {
  name: string;
  quantity: number;
  price: number;
}

interface SaleTicketModalProps {
  open: boolean;
  onClose: () => void;
  items: ProductItem[];
  payments: Payment[];
  total: number;
  discount?: number;
  clientName?: string;
}

export default function SaleTicketModal({
  open,
  onClose,
  items,
  payments,
  total,
  discount,
  clientName,
}: SaleTicketModalProps) {
  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent className="max-w-sm print:max-w-full print:p-0 print:shadow-none">
        <DialogHeader>
          <DialogTitle className="text-center">Ticket de Venta</DialogTitle>
        </DialogHeader>

        <div className="text-sm space-y-1">
          <p>
            <strong>Cliente:</strong> {clientName || "Sin nombre"}
          </p>
          <p>
            <strong>Fecha:</strong> {new Date().toLocaleString()}
          </p>
          <hr className="my-2" />

          <p className="font-semibold">Productos:</p>
          <ul className="space-y-1">
            {items.map((item, i) => (
              <li key={i} className="flex justify-between">
                <span>
                  {item.quantity} x {item.name}
                </span>
                <span>Bs. {(item.price * item.quantity).toFixed(2)}</span>
              </li>
            ))}
          </ul>

          <hr className="my-2" />

          <p className="font-semibold">Pagos:</p>
          <ul className="space-y-1">
            {payments.map((p, i) => (
              <li key={i} className="flex justify-between">
                <span>{p.payment_type.toUpperCase()}</span>
                <span>Bs. {p.amount.toFixed(2)}</span>
              </li>
            ))}
          </ul>

          <hr className="my-2" />
          {discount && (
            <p className="text-right">Descuento: - Bs. {discount.toFixed(2)}</p>
          )}
          {discount && <hr className="my-2" />}
          <p className="text-right font-bold">Total: Bs. {total.toFixed(2)}</p>
        </div>

        <DialogFooter className="print:hidden">
          <Button onClick={() => window.print()}>Imprimir</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
