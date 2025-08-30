"use client";

import { useEffect, useState } from "react";
import { api } from "@/lib/axios";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Label } from "@/components/ui/label";

interface ProductFromView {
  id: number;
  name: string;
  sale_price: number;
  purchase_price: number;
  stock: number;
  code: string;
  expiration_date: string | null;
  category: string | null;
  unit: string | null;
  supplier: string | null;
}

interface ProductViewModalProps {
  open: boolean;
  onClose: () => void;
  product: { id: number } | null;
}

export function ProductViewModal({
  open,
  onClose,
  product,
}: ProductViewModalProps) {
  const [productData, setProductData] = useState<ProductFromView | null>(null);

  useEffect(() => {
    const fetchProduct = async () => {
      if (product?.id && open) {
        try {
          const res = await api.get(`/products/view/${product.id}`);
          setProductData(res.data[0]); // porque query() devuelve un array
        } catch (err) {
          console.error("Error al obtener detalles del producto:", err);
        }
      }
    };

    fetchProduct();
  }, [product?.id, open]);

  if (!productData) return null;

  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent className="max-w-xl">
        <DialogHeader>
          <DialogTitle>Detalle del Producto</DialogTitle>
        </DialogHeader>

        <div className="grid grid-cols-1 gap-4 text-sm">
          <div>
            <Label className="font-bold">Nombre</Label>
            <p>{productData.name}</p>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <Label className="font-bold">Precio compra</Label>
              <p>Bs. {Number(productData.purchase_price).toFixed(2)}</p>
            </div>
            <div>
              <Label className="font-bold">Precio venta</Label>
              <p>Bs. {Number(productData.sale_price).toFixed(2)}</p>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <Label className="font-bold">Stock</Label>
              <p>{productData.stock}</p>
            </div>
            <div>
              <Label className="font-bold">Código</Label>
              <p>{productData.code}</p>
            </div>
          </div>

          <div>
            <Label className="font-bold">Fecha de expiración</Label>
            <p>{productData.expiration_date?.split("T")[0] || "No definida"}</p>
          </div>

          <div className="grid grid-cols-3 gap-4">
            <div>
              <Label className="font-bold">Categoría</Label>
              <p>{productData.category || "No definido"}</p>
            </div>
            <div>
              <Label className="font-bold">Unidad</Label>
              <p>{productData.unit || "No definido"}</p>
            </div>
            <div>
              <Label className="font-bold">Proveedor</Label>
              <p>{productData.supplier || "No definido"}</p>
            </div>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
