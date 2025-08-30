"use client";

import { useEffect, useState } from "react";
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

interface CompraCreateModalProps {
  open: boolean;
  onClose: () => void;
  onSuccess: () => void;
  syncInventory?: boolean; // ya no se usa, pero lo dejamos por compatibilidad
}

interface Product {
  id: number;
  name: string;
}

interface Supplier {
  id: number;
  name: string;
}

interface PurchaseItemForm {
  product_id: number;
  quantity: number;
  price: number; // será mapeado a unit_price por el backend
}

export function CompraCreateModal({
  open,
  onClose,
  onSuccess,
}: CompraCreateModalProps) {
  const [suppliers, setSuppliers] = useState<Supplier[]>([]);
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(false);

  const [form, setForm] = useState<{
    supplier_id: number;
    items: PurchaseItemForm[];
  }>({ supplier_id: 0, items: [] });

  const fetchData = async () => {
    try {
      const [suppliersRes, productsRes] = await Promise.all([
        api.get("/suppliers"),
        api.get("/products"),
      ]);
      setSuppliers(suppliersRes.data);
      setProducts(productsRes.data);
    } catch {
      toast.error("Error al cargar proveedores o productos");
    }
  };

  useEffect(() => {
    if (open) {
      fetchData();
      setForm({ supplier_id: 0, items: [] });
    }
  }, [open]);

  const addItem = () => {
    setForm((prev) => ({
      ...prev,
      items: [...prev.items, { product_id: 0, quantity: 1, price: 0 }],
    }));
  };

  const handleItemChange = (
    index: number,
    key: keyof PurchaseItemForm,
    value: string | number
  ) => {
    const items = [...form.items];
    const num = typeof value === "string" ? Number(value) : value;
    items[index][key] = Number(num);
    setForm({ ...form, items });
  };

  const handleSubmit = async () => {
    if (form.supplier_id === 0 || form.items.length === 0) {
      toast.error("Completa todos los campos");
      return;
    }
    if (form.items.some((i) => i.product_id === 0 || i.quantity <= 0 || i.price < 0)) {
      toast.error("Revisa productos, cantidades y precios");
      return;
    }

    try {
      setLoading(true);
      const userIdStr = localStorage.getItem("user_id");
      const user_id = userIdStr ? Number(userIdStr) : 0;
      if (!user_id) {
        toast.error("No se encontró sesión de usuario");
        setLoading(false);
        return;
      }

      const total_amount = form.items.reduce(
        (acc, item) => acc + item.quantity * item.price,
        0
      );

      // el backend aceptará purchaseItems y hará todo
      const payload = {
        supplier_id: form.supplier_id,
        user_id,
        total_amount,
        purchaseItems: form.items.map((it) => ({
          product_id: it.product_id,
          quantity: it.quantity,
          unit_price: it.price, // backend usa unit_price
        })),
      };

      await api.post("/purchases", payload);

      toast.success("Compra registrada y stock actualizado");
      onClose();
      onSuccess();
    } catch (err) {
      console.error(err);
      toast.error("Error al registrar compra");
    } finally {
      setLoading(false);
    }
  };

  const total = form.items.reduce(
    (acc, item) => acc + item.quantity * item.price,
    0
  );

  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent className="max-w-2xl">
        <DialogHeader>
          <DialogTitle>Añadir compra</DialogTitle>
        </DialogHeader>

        <div className="grid gap-4">
          <div>
            <Label>Proveedor</Label>
            <select
              className="w-full border rounded p-2"
              value={form.supplier_id}
              onChange={(e) =>
                setForm({ ...form, supplier_id: Number(e.target.value) })
              }
            >
              <option value={0}>Seleccionar proveedor</option>
              {suppliers.map((s) => (
                <option key={s.id} value={s.id}>
                  {s.name}
                </option>
              ))}
            </select>
          </div>

          <div className="space-y-3">
            {form.items.map((item, index) => (
              <div key={index} className="grid grid-cols-3 gap-4 items-end">
                <div>
                  <Label>Producto</Label>
                  <select
                    className="w-full border rounded p-2"
                    value={item.product_id}
                    onChange={(e) =>
                      handleItemChange(index, "product_id", e.target.value)
                    }
                  >
                    <option value={0}>Seleccionar</option>
                    {products.map((p) => (
                      <option key={p.id} value={p.id}>
                        {p.name}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <Label>Cantidad</Label>
                  <Input
                    type="number"
                    value={item.quantity}
                    onChange={(e) =>
                      handleItemChange(index, "quantity", e.target.value)
                    }
                    min={1}
                  />
                </div>
                <div>
                  <Label>Precio</Label>
                  <Input
                    type="number"
                    value={item.price}
                    onChange={(e) =>
                      handleItemChange(index, "price", e.target.value)
                    }
                    min={0}
                    step="0.01"
                  />
                </div>
              </div>
            ))}
            <Button variant="outline" onClick={addItem}>
              Añadir producto
            </Button>
          </div>

          <div className="text-right font-bold text-lg">
            Total: Bs. {total.toFixed(2)}
          </div>
        </div>

        <DialogFooter className="pt-4">
          <Button onClick={handleSubmit} disabled={loading}>
            {loading ? "Guardando..." : "Registrar compra"}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
