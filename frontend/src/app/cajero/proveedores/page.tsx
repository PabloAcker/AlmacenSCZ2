"use client";

import { useEffect, useState } from "react";
import { api } from "@/lib/axios";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Pencil, Plus, Trash2, Building2 } from "lucide-react";
import { toast } from "sonner";
import { ClientSidebar } from "@/components/ClientSidebar";
import { ProveedorCreateModal } from "@/components/ProveedorCreateModal";
import { ProveedorEditModal } from "@/components/ProveedorEditModal";
import { CompraCreateModal } from "@/components/CompraCreateModal";

interface Supplier {
  id: number;
  name: string;
  contact_name: string;
  phone: string;
  email: string;
  category: string;
}

interface Product {
  id: number;
  name: string;
}

interface PurchaseItem {
  id?: number;
  product?: Product | null;
  quantity: number;
  unit_price?: number;
}

interface Purchase {
  supplier: Supplier | null;
  id: number;
  supplier_id: number;
  total_amount: number;
  purchase_date: string;
  purchaseItems?: PurchaseItem[] | null;
}

export default function ProveedoresPage() {
  const [suppliers, setSuppliers] = useState<Supplier[]>([]);
  const [search, setSearch] = useState("");
  const [filtered, setFiltered] = useState<Supplier[]>([]);
  const [editSupplier, setEditSupplier] = useState<Supplier | null>(null);
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [purchases, setPurchases] = useState<Purchase[]>([]);
  const [showCompraModal, setShowCompraModal] = useState(false);

  const fetchSuppliers = async () => {
    try {
      const res = await api.get("/suppliers");
      setSuppliers(res.data);
      setFiltered(res.data);
    } catch {
      toast.error("Error al obtener proveedores");
    }
  };

  const fetchPurchases = async () => {
    try {
      const res = await api.get("/purchases");
      setPurchases(res.data);
    } catch {
      toast.error("Error al obtener compras");
    }
  };

  const handleDelete = async (id: number) => {
    if (!confirm("¿Deseas eliminar este proveedor?")) return;
    try {
      await api.delete(`/suppliers/${id}`);
      toast.success("Proveedor eliminado");
      fetchSuppliers();
    } catch {
      toast.error("Error al eliminar proveedor");
    }
  };

  useEffect(() => {
    fetchSuppliers();
    fetchPurchases();
  }, []);

  useEffect(() => {
    const lower = search.toLowerCase();
    setFiltered(
      suppliers.filter(
        (s) =>
          s.name.toLowerCase().includes(lower) ||
          s.contact_name.toLowerCase().includes(lower)
      )
    );
  }, [search, suppliers]);

  const renderProductNames = (items?: PurchaseItem[] | null) => {
    if (!items || items.length === 0) return "—";
    return items.map((it) => it.product?.name ?? "¿Producto?").join(", ");
  };

  const renderQuantities = (items?: PurchaseItem[] | null) => {
    if (!items || items.length === 0) return "—";
    return items.map((it) => `${it.quantity}`).join(", ");
  };

  return (
    <div className="flex min-h-screen bg-[#f9f9f9] text-foreground">
      <ClientSidebar />
      <main className="flex-1 p-6">
        <div className="flex justify-between items-center mb-6">
          <h1 className="text-3xl font-bold flex items-center gap-2">
            <Building2 className="w-6 h-6 text-primary" />
            Proveedores
          </h1>
        </div>

        <div className="flex justify-between items-center mb-4 gap-4">
          <Input
            placeholder="Buscar proveedor por nombre o contacto"
            className="max-w-md"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />

          <Button onClick={() => setShowCreateModal(true)}>
            <Plus className="w-4 h-4 mr-2" />
            Añadir proveedor
          </Button>
        </div>

        <div className="overflow-x-auto rounded-md border border-border mb-8">
          <table className="min-w-full text-sm">
            <thead className="bg-muted text-muted-foreground">
              <tr>
                <th className="p-3 text-left border-b">Nombre</th>
                <th className="p-3 text-left border-b">Nombre de Contacto</th>
                <th className="p-3 text-left border-b">Teléfono</th>
                <th className="p-3 text-left border-b">Correo</th>
                <th className="p-3 text-left border-b">Categoría</th>
                <th className="p-3 text-center border-b">Acciones</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((s) => (
                <tr key={s.id} className="border-t hover:bg-muted/50">
                  <td className="p-3">{s.name}</td>
                  <td className="p-3">{s.contact_name}</td>
                  <td className="p-3">{s.phone}</td>
                  <td className="p-3">{s.email}</td>
                  <td className="p-3">{s.category}</td>
                  <td className="p-3 text-center">
                    <div className="flex justify-center gap-2">
                      <Button variant="ghost" size="sm" onClick={() => setEditSupplier(s)}>
                        <Pencil className="w-4 h-4" />
                      </Button>
                      <Button variant="ghost" size="sm" onClick={() => handleDelete(s.id)}>
                        <Trash2 className="w-4 h-4 text-destructive" />
                      </Button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Listado de Compras */}
        <div className="mt-10">
          <div className="flex justify-between items-center mb-4">
            <h2 className="text-xl font-semibold">Listado de Compras</h2>
            <Button onClick={() => setShowCompraModal(true)}>
              <Plus className="w-4 h-4 mr-2" />
              Añadir compra
            </Button>
          </div>

          <div className="overflow-x-auto rounded-md border border-border">
            <table className="min-w-full text-sm">
              <thead className="bg-muted text-muted-foreground">
                <tr>
                  <th className="p-3 text-left border-b">ID Compra</th>
                  <th className="p-3 text-left border-b">Proveedor</th>
                  <th className="p-3 text-left border-b">Fecha</th>
                  <th className="p-3 text-left border-b">Producto(s)</th>
                  <th className="p-3 text-left border-b">Cantidad(es)</th>
                  <th className="p-3 text-left border-b">Total</th>
                </tr>
              </thead>
              <tbody>
                {purchases.length > 0 ? (
                  purchases.map((p) => (
                    <tr key={p.id} className="border-t hover:bg-muted/50 align-top">
                      <td className="p-3">{p.id}</td>
                      <td className="p-3">{p.supplier?.name || "N/A"}</td>
                      <td className="p-3">{new Date(p.purchase_date).toLocaleDateString()}</td>
                      <td className="p-3">{renderProductNames(p.purchaseItems)}</td>
                      <td className="p-3">{renderQuantities(p.purchaseItems)}</td>
                      <td className="p-3">Bs. {Number(p.total_amount || 0).toFixed(2)}</td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan={6} className="p-3 text-center text-muted-foreground">
                      No hay compras registradas.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>

        {showCreateModal && (
          <ProveedorCreateModal
            open={showCreateModal}
            onClose={() => setShowCreateModal(false)}
            onSuccess={fetchSuppliers}
          />
        )}

        {editSupplier && (
          <ProveedorEditModal
            open={!!editSupplier}
            supplier={editSupplier}
            onClose={() => setEditSupplier(null)}
            onSuccess={fetchSuppliers}
          />
        )}

        {showCompraModal && (
          <CompraCreateModal
            open={showCompraModal}
            onClose={() => setShowCompraModal(false)}
            onSuccess={() => {
              fetchPurchases();
              toast.success("Compra registrada y stock actualizado");
            }}
            // backend ya maneja inventario desde /purchases
            syncInventory={false}
          />
        )}
      </main>
    </div>
  );
}
