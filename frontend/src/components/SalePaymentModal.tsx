"use client";

import { useEffect, useState } from "react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Payment, PaymentType, SaleData } from "@/types";

interface SalePaymentModalProps {
  open: boolean;
  onClose: () => void;
  saleData: SaleData;
  setSaleData: React.Dispatch<React.SetStateAction<SaleData>>;
}

export default function SalePaymentModal({
  open,
  onClose,
  saleData,
  setSaleData,
}: SalePaymentModalProps) {
  const [method, setMethod] = useState<PaymentType>("cash");
  const [amount, setAmount] = useState<string>("");
  const [change, setChange] = useState(0);

  const totalPaid = saleData.payments.reduce((acc, p) => acc + p.amount, 0);
  const remaining = Math.max(0, saleData.total - totalPaid);

  const handleAddPayment = () => {
    const parsedAmount = parseFloat(amount);
    if (isNaN(parsedAmount) || parsedAmount <= 0) return;
    if (totalPaid >= saleData.total) return;

    const remainingBefore = Math.max(0, saleData.total - totalPaid);
    const paymentAmount = Math.min(parsedAmount, remainingBefore);
    const extra = parsedAmount - paymentAmount;

    const newPayments: Payment[] = [
      ...saleData.payments,
      { payment_type: method, amount: paymentAmount },
    ];

    setSaleData((prev) => ({ ...prev, payments: newPayments }));
    if (extra > 0) setChange((prev) => prev + extra);
    setAmount("");
  };

  const handleConfirm = () => {
    if (remaining <= 0) {
      onClose();
    }
  };

  useEffect(() => {
    if (!open) {
      setAmount("");
      setChange(0);
    }
  }, [open]);

  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent className="max-w-sm">
        <DialogHeader>
          <DialogTitle>Registrar Pago</DialogTitle>
        </DialogHeader>

        <div className="space-y-2">
          <Tabs value={method} onValueChange={(val) => setMethod(val as PaymentType)}>
            <TabsList className="w-full">
              <TabsTrigger value="cash" className="flex-1">
                Efectivo
              </TabsTrigger>
              <TabsTrigger value="qr" className="flex-1">
                QR
              </TabsTrigger>
              <TabsTrigger value="transfer" className="flex-1">
                Transferencia
              </TabsTrigger>
            </TabsList>
          </Tabs>

          <Input
            type="number"
            placeholder="Monto"
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
          />

          <Button onClick={handleAddPayment} className="w-full" disabled={totalPaid >= saleData.total}>
            Agregar Pago
          </Button>

          <div className="text-sm mt-2">
            <p>Total: Bs. {saleData.total.toFixed(2)}</p>
            <p>Pagado: Bs. {totalPaid.toFixed(2)}</p>
            <p>
              Faltante:{" "}
              <span className={remaining > 0 ? "text-red-500" : "text-green-600"}>
                Bs. {remaining.toFixed(2)}
              </span>
            </p>
            {change > 0 && (
              <p className="text-green-600">Cambio: Bs. {change.toFixed(2)}</p>
            )}
          </div>

          <ul className="text-xs mt-2 space-y-1">
            {saleData.payments.map((p, i) => (
              <li key={i}>
                {p.payment_type.toUpperCase()}: Bs. {p.amount.toFixed(2)}
              </li>
            ))}
          </ul>
        </div>

        <DialogFooter>
          <Button disabled={remaining > 0} onClick={handleConfirm}>
            Confirmar Pago
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
