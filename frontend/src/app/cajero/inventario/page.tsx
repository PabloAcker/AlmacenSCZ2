"use client";

import { useEffect, useState } from "react";
import { api } from "@/lib/axios";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Pencil, Plus, Trash2, Eye } from "lucide-react";
import { ProductCreateModal } from "@/components/ProductCreateModal";
import { ProductEditModal } from "@/components/ProductEditModal";
import { ProductViewModal } from "@/components/ProductViewModal";
import { ProductCategoryCreateModal } from "@/components/ProductCategoryCreateModal";
import { UnitCreateModal } from "@/components/UnitCreateModal";
import { toast } from "sonner";
import { ClientSidebar } from "@/components/ClientSidebar";

/* 👇 componentes shadcn para popover + calendario */
import {
  Popover,
  PopoverTrigger,
  PopoverContent,
} from "@/components/ui/popover";
import { Calendar } from "@/components/ui/calendar";

/* 👇 tipos para el rango de fechas (sin any) */
import type { DateRange } from "react-day-picker";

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

interface Product {
  id: number;
  name: string;
  sale_price: number;
  purchase_price: number;
  stock: number;
  code: string;
  expiration_date: string;
  category_id: number;
  unit_id: number;
  supplier_id: number;
  unit?: Unit;
  category?: Category;
  supplier?: Supplier;
}

export default function InventarioPage() {
  const [products, setProducts] = useState<Product[]>([]);
  const [search, setSearch] = useState("");
  const [filtered, setFiltered] = useState<Product[]>([]);
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [editProduct, setEditProduct] = useState<Product | null>(null);
  const [viewProduct, setViewProduct] = useState<Product | null>(null); //  nuevo estado
  const [showCategoryModal, setShowCategoryModal] = useState(false);
  const [showUnitModal, setShowUnitModal] = useState(false);

  /* 👇 estado de filtros nuevos (tipados) */
  const [dateRange, setDateRange] = useState<DateRange | undefined>(undefined);
  const [priceMin, setPriceMin] = useState<string>("");
  const [priceMax, setPriceMax] = useState<string>("");

  const fetchProducts = async () => {
    try {
      const res = await api.get("/products");
      setProducts(res.data);
      setFiltered(res.data);
    } catch (err) {
      console.error("Error al obtener productos:", err);
    }
  };

  const handleDelete = async (id: number) => {
    const confirmed = confirm("¿Estás seguro de que deseas eliminar este producto?");
    if (!confirmed) return;

    try {
      await api.delete(`/products/${id}`);
      toast.success("Producto eliminado correctamente");
      fetchProducts();
    } catch {
      toast.error("Error al eliminar el producto");
    }
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  /* 👇 aplica búsqueda + filtros (texto, fecha, precio) */
  useEffect(() => {
    const lower = search.toLowerCase();
    const min = priceMin !== "" ? Number(priceMin) : undefined;
    const max = priceMax !== "" ? Number(priceMax) : undefined;

    setFiltered(
      products.filter((p) => {
        const matchesSearch =
          p.name.toLowerCase().includes(lower) ||
          p.sale_price.toString().includes(lower) ||
          (p.category && p.category.name.toLowerCase().includes(lower));

        // Filtro por rango de vencimiento (si hay)
        let matchesDate = true;
        const hasDateFilter = !!(dateRange?.from || dateRange?.to);
        if (hasDateFilter) {
          const exp = new Date(p.expiration_date);
          if (dateRange?.from && exp < startOfDay(dateRange.from)) matchesDate = false;
          if (dateRange?.to && exp > endOfDay(dateRange.to)) matchesDate = false;
        }

        // Filtro por rango de precio (si hay)
        let matchesPrice = true;
        if (min !== undefined && p.sale_price < min) matchesPrice = false;
        if (max !== undefined && p.sale_price > max) matchesPrice = false;

        return matchesSearch && matchesDate && matchesPrice;
      })
    );
  }, [search, products, dateRange, priceMin, priceMax]);

  /* utilidades de fecha locales */
  const startOfDay = (d: Date): Date =>
    new Date(d.getFullYear(), d.getMonth(), d.getDate(), 0, 0, 0, 0);
  const endOfDay = (d: Date): Date =>
    new Date(d.getFullYear(), d.getMonth(), d.getDate(), 23, 59, 59, 999);
  const fmt = (d?: Date): string => (d ? d.toLocaleDateString("es-BO") : "");

  const clearDateFilter = () => setDateRange(undefined);
  const clearPriceFilter = () => {
    setPriceMin("");
    setPriceMax("");
  };

  return (
    <div className="flex min-h-screen bg-[#f9f9f9] text-foreground">
      <div className="w-64">
        <ClientSidebar />
      </div>

      <main className="flex-1 p-6">
        <div className="mb-6">
          <h1 className="text-3xl font-bold mb-4">Inventario</h1>

          <div className="flex justify-between items-center gap-4 flex-wrap">
            {/* lado izquierdo: buscador + nuevos filtros */}
            <div className="flex items-center gap-2 flex-1 min-w-[320px]">
              <Input
                placeholder="Buscar producto por nombre, precio o categoría"
                className="max-w-md flex-1"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />

              {/* Filtro por fecha de vencimiento */}
              <Popover>
                <PopoverTrigger asChild>
                  <Button variant="outline" className="whitespace-nowrap">
                    {dateRange?.from || dateRange?.to
                      ? `Vencimiento: ${fmt(dateRange?.from)}${
                          dateRange?.to ? " - " + fmt(dateRange?.to) : ""
                        }`
                      : "Vencimiento"}
                  </Button>
                </PopoverTrigger>
                <PopoverContent className="w-auto p-3" align="start">
                  <Calendar
                    mode="range"
                    selected={dateRange}
                    onSelect={(range: DateRange | undefined) => setDateRange(range)}
                    initialFocus
                  />
                  <div className="mt-3 flex justify-end gap-2">
                    <Button variant="ghost" size="sm" onClick={clearDateFilter}>
                      Limpiar
                    </Button>
                  </div>
                </PopoverContent>
              </Popover>

              {/* Filtro por precio */}
              <Popover>
                <PopoverTrigger asChild>
                  <Button variant="outline" className="whitespace-nowrap">
                    {priceMin || priceMax
                      ? `Precio: ${priceMin || "0"} - ${priceMax || "∞"}`
                      : "Rango de Precio"}
                  </Button>
                </PopoverTrigger>
                <PopoverContent className="w-72 p-4" align="start">
                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="text-sm">Mín.</label>
                      <Input
                        type="number"
                        inputMode="decimal"
                        value={priceMin}
                        onChange={(e) => setPriceMin(e.target.value)}
                        placeholder="0.00"
                      />
                    </div>
                    <div>
                      <label className="text-sm">Máx.</label>
                      <Input
                        type="number"
                        inputMode="decimal"
                        value={priceMax}
                        onChange={(e) => setPriceMax(e.target.value)}
                        placeholder="9999.99"
                      />
                    </div>
                  </div>
                  <div className="mt-3 flex justify-end gap-2">
                    <Button variant="ghost" size="sm" onClick={clearPriceFilter}>
                      Limpiar
                    </Button>
                  </div>
                </PopoverContent>
              </Popover>
            </div>

            {/* lado derecho: acciones */}
            <div className="flex gap-2 flex-wrap">
              <Button onClick={() => setShowCreateModal(true)}>
                <Plus className="w-4 h-4 mr-2" />
                Añadir producto
              </Button>
              <Button onClick={() => setShowCategoryModal(true)}>
                <Plus className="w-4 h-4 mr-2" />
                Nueva categoría
              </Button>
              <Button onClick={() => setShowUnitModal(true)}>
                <Plus className="w-4 h-4 mr-2" />
                Nueva unidad
              </Button>
            </div>
          </div>
        </div>

        <div className="overflow-x-auto rounded-md border border-border">
          <table className="min-w-full text-sm">
            <thead className="bg-muted text-muted-foreground">
              <tr>
                <th className="p-3 text-left border-b">Nombre</th>
                <th className="p-3 text-left border-b">Precio</th>
                <th className="p-3 text-left border-b">Stock</th>
                <th className="p-3 text-left border-b">Unidad</th>
                <th className="p-3 text-left border-b">Categoría</th>
                <th className="p-3 text-center border-b">Acciones</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((product) => (
                <tr key={product.id} className="border-t hover:bg-muted/50">
                  <td className="p-3">{product.name}</td>
                  <td className="p-3">Bs. {Number(product.sale_price).toFixed(2)}</td>
                  <td className="p-3">{product.stock}</td>
                  <td className="p-3">{product.unit?.name || "N/A"}</td>
                  <td className="p-3">{product.category?.name || "N/A"}</td>
                  <td className="p-3 text-center flex justify-center gap-2">
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => setViewProduct(product)} // 👁 ver
                    >
                      <Eye className="w-4 h-4 text-blue-600" />
                    </Button>
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => setEditProduct(product)}
                    >
                      <Pencil className="w-4 h-4" />
                    </Button>
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => handleDelete(product.id)}
                    >
                      <Trash2 className="w-4 h-4 text-destructive" />
                    </Button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Modales */}
        {showCreateModal && (
          <ProductCreateModal
            open={showCreateModal}
            onClose={() => setShowCreateModal(false)}
            onSuccess={() => {
              fetchProducts();
              toast.success("Producto creado correctamente");
            }}
          />
        )}

        {editProduct && (
          <ProductEditModal
            open={!!editProduct}
            product={editProduct}
            onClose={() => setEditProduct(null)}
            onSuccess={() => {
              fetchProducts();
              toast.success("Producto actualizado correctamente");
            }}
            // 🔒 Ruta de cajero => bloquea edición de precios
            isCashier={true}
          />
        )}

        {viewProduct && (
          <ProductViewModal
            open={!!viewProduct}
            product={viewProduct}
            onClose={() => setViewProduct(null)}
          />
        )}

        {showCategoryModal && (
          <ProductCategoryCreateModal
            open={showCategoryModal}
            onClose={() => setShowCategoryModal(false)}
            onSuccess={() => {
              toast.success("Categoría creada correctamente");
            }}
          />
        )}

        {showUnitModal && (
          <UnitCreateModal
            open={showUnitModal}
            onClose={() => setShowUnitModal(false)}
            onSuccess={() => {
              toast.success("Unidad creada correctamente");
            }}
          />
        )}
      </main>
    </div>
  );
}
