"use client";

import { useEffect, useState, useMemo } from "react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { SaleData } from "@/types";

interface SaleSummaryProps {
  saleData: SaleData;
  onConfirm: () => void;
  onReset: () => void;
}

export default function SaleSummary({
  saleData,
  onConfirm,
  onReset,
}: SaleSummaryProps) {
  const [totalPagado, setTotalPagado] = useState(0);
  const [faltante, setFaltante] = useState(0);

  const subtotal = useMemo(
    () => saleData.items.reduce((acc, i) => acc + i.price * i.quantity, 0),
    [saleData.items]
  );
  const discountPercent = saleData.discount?.amount ?? 0;
  const discountAmount = Math.max(0, subtotal - saleData.total);

  useEffect(() => {
    const pagado = saleData.payments.reduce((acc, p) => acc + p.amount, 0);
    setTotalPagado(pagado);
    setFaltante(Math.max(0, saleData.total - pagado));
  }, [saleData]);

  return (
    <div className="p-4 rounded-md border shadow-sm bg-white space-y-4">
      <h2 className="text-xl font-bold">Resumen de la Venta</h2>

      <div className="space-y-2">
        {saleData.items.map((item, idx) => (
          <div key={idx} className="flex justify-between text-sm">
            <span>
              {item.quantity} x {item.name ?? "Producto"}
            </span>
            <span>Bs. {(item.price * item.quantity).toFixed(2)}</span>
          </div>
        ))}
      </div>

      <hr />

      <div className="text-sm space-y-1">
        {saleData.discount && (
          <>
            <div className="flex justify-between">
              <span>Subtotal:</span>
              <span>Bs. {subtotal.toFixed(2)}</span>
            </div>
            <div className="flex justify-between">
              <span>Descuento ({discountPercent}%):</span>
              <span>- Bs. {discountAmount.toFixed(2)}</span>
            </div>
          </>
        )}
        <div className="flex justify-between font-medium">
          <span>Total:</span>
          <span>Bs. {saleData.total.toFixed(2)}</span>
        </div>
        <div className="flex justify-between">
          <span>Pagado:</span>
          <span>Bs. {totalPagado.toFixed(2)}</span>
        </div>
        <div className="flex justify-between">
          <span>Faltante:</span>
          <span className={faltante > 0 ? "text-red-500" : "text-green-600"}>
            Bs. {faltante.toFixed(2)}
          </span>
        </div>
      </div>

      <div className="flex flex-wrap gap-2">
        {saleData.payments.map((p, idx) => (
          <Badge key={idx} variant="outline">
            {p.payment_type.toUpperCase()}: Bs. {p.amount.toFixed(2)}
          </Badge>
        ))}
      </div>

      <div className="flex gap-2">
        <Button variant="secondary" onClick={onConfirm}>
          Generar Ticket
        </Button>
        <Button variant="destructive" onClick={onReset}>
          Reiniciar Venta
        </Button>
      </div>
    </div>
  );
}
