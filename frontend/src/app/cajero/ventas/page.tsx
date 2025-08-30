"use client";

import { useEffect, useState, useRef } from "react";
import { api } from "@/lib/axios";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import SaleCreateForm from "@/components/SaleCreateForm";
import SaleSummary from "@/components/SaleSummary";
import SalePaymentModal from "@/components/SalePaymentModal";
import SaleTicketModal from "@/components/SaleTicketModal";
import { ClientSidebar } from "@/components/ClientSidebar";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { SaleData } from "@/types";

interface Sale {
  id: number;
  total: number;
  sale_date: string;
  client: { id: number; name: string } | null;
}

interface SaleItem {
  product: string;
  quantity: number;
}

export default function VentasPage() {
  const [showPaymentModal, setShowPaymentModal] = useState(false);
  const [showTicketModal, setShowTicketModal] = useState(false);
  const [saleData, setSaleData] = useState<SaleData>({
    user_id: 0,
    client: null,
    items: [],
    total: 0,
    discount: null, // amount = porcentaje
    payments: [],
  });

  const [allSales, setAllSales] = useState<Sale[]>([]);
  const [sales, setSales] = useState<Sale[]>([]);
  const [startDate, setStartDate] = useState(() => {
    const today = new Date();
    return today.toISOString().slice(0, 10);
  });

  const [showDetailModal, setShowDetailModal] = useState(false);
  const [saleDetails, setSaleDetails] = useState<SaleItem[]>([]);
  const [selectedSaleId, setSelectedSaleId] = useState<number | null>(null);

  const [topHeight, setTopHeight] = useState(450);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    document.title = "POS - Nueva Venta";
    fetchSales();
  }, []);

  const fetchSales = async () => {
    try {
      const res = await api.get("/sales");
      setAllSales(res.data);
      const today = new Date().toISOString().slice(0, 10);
      setSales(res.data.filter((s: Sale) => s.sale_date.slice(0, 10) === today));
    } catch {
      toast.error("Error al obtener ventas");
    }
  };

  const handleFilter = (targetDate?: string) => {
    const date = targetDate || startDate;
    if (!date) return;
    setSales(allSales.filter((s) => s.sale_date.slice(0, 10) === date));
  };

  const changeDateBy = (days: number) => {
    const current = new Date(startDate);
    current.setDate(current.getDate() + days);
    const newDate = current.toISOString().slice(0, 10);
    setStartDate(newDate);
    handleFilter(newDate);
  };

  const handleMouseDown = (e: React.MouseEvent) => {
    e.preventDefault();
    const startY = e.clientY;
    const startHeight = topHeight;

    const handleMouseMove = (moveEvent: MouseEvent) => {
      const delta = moveEvent.clientY - startY;
      const newHeight = Math.max(100, Math.min(window.innerHeight - 100, startHeight + delta));
      setTopHeight(newHeight);
    };

    const handleMouseUp = () => {
      document.removeEventListener("mousemove", handleMouseMove);
      document.removeEventListener("mouseup", handleMouseUp);
    };

    document.addEventListener("mousemove", handleMouseMove);
    document.addEventListener("mouseup", handleMouseUp);
  };

  const openSaleDetails = async (saleId: number) => {
    try {
      const res = await api.get(`/sale-items/view?sale_id=${saleId}`);
      setSaleDetails(res.data);
      setSelectedSaleId(saleId);
      setShowDetailModal(true);
    } catch (err) {
      console.error(err);
      toast.error("Error al obtener detalle de la venta");
    }
  };

  const subtotal = saleData.items.reduce(
    (acc, item) => acc + item.price * item.quantity,
    0
  );
  const discountAmount = Math.max(0, subtotal - saleData.total);

  return (
    <div className="flex h-screen overflow-hidden bg-[#f9f9f9] text-foreground" ref={containerRef}>
      <div className="h-full">
        <ClientSidebar />
      </div>

      <main className="flex-1 flex flex-col h-full">
        {/* Top Section */}
        <div className="p-6 overflow-y-auto" style={{ height: `${topHeight}px` }}>
          <div className="flex items-center justify-between mb-6">
            <h1 className="text-2xl font-semibold">Nueva Venta</h1>
            <Button onClick={() => setShowPaymentModal(true)}>Registrar Pago</Button>
          </div>

          <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
            <div className="xl:col-span-2">
              <SaleCreateForm saleData={saleData} setSaleData={setSaleData} />
            </div>

            <div>
              <SaleSummary
                saleData={saleData}
                onConfirm={() => setShowTicketModal(true)}
                onReset={() =>
                  setSaleData({
                    user_id: Number(localStorage.getItem("user_id")) || 0,
                    client: null,
                    items: [],
                    total: 0,
                    discount: null,
                    payments: [],
                  })
                }
              />
            </div>
          </div>
        </div>

        {/* Divider */}
        <div
          className="h-1 bg-black cursor-row-resize flex items-center justify-center text-white text-xs select-none"
          onMouseDown={handleMouseDown}
        >
          ▲▼
        </div>

        {/* Bottom Section */}
        <div className="flex-1 min-h-0 overflow-y-auto bg-gray-100 p-6 border-t border-black">
          <div className="bg-white rounded-xl shadow-md p-4 h-fit">
            <div className="flex justify-between items-center mb-4">
              <h2 className="text-xl font-semibold">Historial de Ventas</h2>
              <div className="flex gap-2">
                <Button variant="outline" onClick={() => changeDateBy(-1)}>⬅️</Button>
                <Input
                  type="date"
                  value={startDate}
                  onChange={(e) => setStartDate(e.target.value)}
                />
                <Button variant="outline" onClick={() => changeDateBy(1)}>➡️</Button>
                <Button onClick={() => handleFilter()}>Buscar</Button>
              </div>
            </div>

            <div className="overflow-x-auto rounded-md border border-border">
              <table className="min-w-full text-sm">
                <thead className="bg-muted text-muted-foreground">
                  <tr>
                    <th className="p-3 text-left border-b">ID</th>
                    <th className="p-3 text-left border-b">Cliente</th>
                    <th className="p-3 text-left border-b">Fecha</th>
                    <th className="p-3 text-left border-b">Total</th>
                    <th className="p-3 text-left border-b">Acciones</th>
                  </tr>
                </thead>
                <tbody>
                  {sales.map((s) => (
                    <tr key={s.id} className="border-t hover:bg-muted/50">
                      <td className="p-3">{s.id}</td>
                      <td className="p-3">{s.client?.name || "N/A"}</td>
                      <td className="p-3">{new Date(s.sale_date).toLocaleDateString()}</td>
                      <td className="p-3">Bs. {Number(s.total).toFixed(2)}</td>
                      <td className="p-3">
                        <Button variant="outline" size="sm" onClick={() => openSaleDetails(s.id)}>
                          Detalles
                        </Button>
                      </td>
                    </tr>
                  ))}
                  {sales.length === 0 && (
                    <tr>
                      <td colSpan={5} className="p-3 text-center text-muted-foreground">
                        No hay ventas registradas.
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </main>

      {/* Modales */}
      <SalePaymentModal
        open={showPaymentModal}
        onClose={() => setShowPaymentModal(false)}
        saleData={saleData}
        setSaleData={setSaleData}
      />

      <SaleTicketModal
        open={showTicketModal}
        onClose={() => setShowTicketModal(false)}
        items={saleData.items.map((item) => ({
          name: item.name || "",
          quantity: item.quantity,
          price: item.price,
        }))}
        payments={saleData.payments}
        total={saleData.total}
        // ahora enviamos el monto descontado (no el %)
        discount={discountAmount}
        clientName={saleData.client?.name}
      />

      {/* Modal de Detalle */}
      <Dialog open={showDetailModal} onOpenChange={setShowDetailModal}>
        <DialogContent className="max-w-md">
          <DialogHeader>
            <DialogTitle>Detalle de la Venta #{selectedSaleId}</DialogTitle>
          </DialogHeader>
          <div className="space-y-2">
            {saleDetails.length === 0 ? (
              <p>No hay productos registrados.</p>
            ) : (
              <ul className="list-disc ml-5 text-sm">
                {saleDetails.map((item, index) => (
                  <li key={index}>
                    {item.product} — {item.quantity} unidad{item.quantity > 1 ? "es" : ""}
                  </li>
                ))}
              </ul>
            )}
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}
