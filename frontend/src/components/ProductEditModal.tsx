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

interface Product {
  id?: number;
  name: string;
  sale_price: number;
  purchase_price: number;
  stock: number;
  code: string;
  expiration_date: string;
  category_id: number;
  unit_id: number;
  supplier_id: number;
}

interface Category {
  id: number;
  name: string;
}

interface Unit {
  id: number;
  name: string;
}

interface Supplier {
  id: number;
  name: string;
}

interface ProductEditModalProps {
  open: boolean;
  onClose: () => void;
  onSuccess: () => void;
  product: Product | null;
  /** 🔒 Si es cajero, no puede modificar precios */
  isCashier?: boolean;
}

export function ProductEditModal({
  open,
  onClose,
  onSuccess,
  product,
  isCashier = false,
}: ProductEditModalProps) {
  const [form, setForm] = useState<Product | null>(null);
  const [categories, setCategories] = useState<Category[]>([]);
  const [units, setUnits] = useState<Unit[]>([]);
  const [suppliers, setSuppliers] = useState<Supplier[]>([]);

  const fetchData = async () => {
    try {
      const [cat, un, sup] = await Promise.all([
        api.get("/product-categories"),
        api.get("/units"),
        api.get("/suppliers"),
      ]);
      setCategories(cat.data);
      setUnits(un.data);
      setSuppliers(sup.data);
    } catch {
      toast.error("Error al cargar datos");
    }
  };

  useEffect(() => {
    if (open && product) {
      fetchData();
      setForm(product);
    }
  }, [open, product]);

  const handleChange = (key: keyof Product, value: string | number) => {
    if (!form) return;

    // 🔒 Bloquea cambios de precios para cajero
    if (isCashier && (key === "purchase_price" || key === "sale_price")) {
      return;
    }

    setForm((prev) => (prev ? { ...prev, [key]: value } : null));
  };

  const handleSubmit = async () => {
    if (!form) return;
    if (form.category_id === 0 || form.unit_id === 0 || form.supplier_id === 0) {
      toast.error("Debes seleccionar categoría, unidad y proveedor");
      return;
    }

    try {
      const payload: Partial<Product> = { ...form };
      delete (payload as Partial<Product>).id;

      // 🔒 Asegura que, si es cajero, no se hayan alterado precios (defensa extra)
      if (isCashier && product) {
        payload.purchase_price = product.purchase_price;
        payload.sale_price = product.sale_price;
      }

      await api.patch(`/products/${form.id}`, payload);
      toast.success("Producto actualizado correctamente");
      onClose();
      onSuccess();
    } catch (err) {
      toast.error("Error al actualizar producto");
      console.error(err);
    }
  };

  if (!form) return null;

  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent className="max-w-xl">
        <DialogHeader>
          <DialogTitle>Editar Producto</DialogTitle>
        </DialogHeader>

        <div className="grid grid-cols-1 gap-4">
          <div>
            <Label>Nombre</Label>
            <Input
              value={form.name}
              onChange={(e) => handleChange("name", e.target.value)}
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <Label>Precio compra</Label>
              <Input
                type="number"
                value={form.purchase_price}
                onChange={(e) =>
                  handleChange("purchase_price", Number(e.target.value))
                }
                disabled={isCashier}
                readOnly={isCashier}
                title={isCashier ? "No permitido para cajero" : undefined}
              />
            </div>
            <div>
              <Label>Precio venta</Label>
              <Input
                type="number"
                value={form.sale_price}
                onChange={(e) =>
                  handleChange("sale_price", Number(e.target.value))
                }
                disabled={isCashier}
                readOnly={isCashier}
                title={isCashier ? "No permitido para cajero" : undefined}
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <Label>Stock</Label>
              <Input
                type="number"
                value={form.stock}
                onChange={(e) => handleChange("stock", Number(e.target.value))}
              />
            </div>
            <div>
              <Label>Código</Label>
              <Input
                value={form.code}
                onChange={(e) => handleChange("code", e.target.value)}
              />
            </div>
          </div>

          <div>
            <Label>Fecha expiración</Label>
            <Input
              type="date"
              value={form.expiration_date?.split("T")[0] || ""}
              onChange={(e) => handleChange("expiration_date", e.target.value)}
            />
          </div>

          <div className="grid grid-cols-3 gap-4">
            <div>
              <Label>Categoría</Label>
              <select
                className="w-full border rounded p-2"
                value={form.category_id}
                onChange={(e) =>
                  handleChange("category_id", Number(e.target.value))
                }
              >
                <option value={0}>Seleccionar</option>
                {categories.map((c) => (
                  <option key={c.id} value={c.id}>
                    {c.name}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <Label>Unidad</Label>
              <select
                className="w-full border rounded p-2"
                value={form.unit_id}
                onChange={(e) =>
                  handleChange("unit_id", Number(e.target.value))
                }
              >
                <option value={0}>Seleccionar</option>
                {units.map((u) => (
                  <option key={u.id} value={u.id}>
                    {u.name}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <Label>Proveedor</Label>
              <select
                className="w-full border rounded p-2"
                value={form.supplier_id}
                onChange={(e) =>
                  handleChange("supplier_id", Number(e.target.value))
                }
              >
                <option value={0}>Seleccionar</option>
                {suppliers.map((s) => (
                  <option key={s.id} value={s.id}>
                    {s.name}
                  </option>
                ))}
              </select>
            </div>
          </div>
        </div>

        <DialogFooter className="pt-4">
          <Button onClick={handleSubmit}>Guardar cambios</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
