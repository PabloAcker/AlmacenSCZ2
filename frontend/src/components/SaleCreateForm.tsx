"use client";

import { useEffect, useState } from "react";
import { api } from "@/lib/axios";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import DiscountCreateModal from "@/components/DiscountCreateModal";
import { Product, SaleData, SaleItem, Discount, Payment } from "@/types";
import { toast } from "sonner";

interface Props {
  saleData: SaleData;
  setSaleData: React.Dispatch<React.SetStateAction<SaleData>>;
}

export default function SaleCreateForm({ saleData, setSaleData }: Props) {
  const [products, setProducts] = useState<Product[]>([]);
  const [showProductModal, setShowProductModal] = useState(false);
  const [showDiscountModal, setShowDiscountModal] = useState(false);
  const [barcode, setBarcode] = useState("");
  const [scannedCode, setScannedCode] = useState("");
  const [scanTimeout, setScanTimeout] = useState<NodeJS.Timeout | null>(null);
  const [clientNit, setClientNit] = useState("");
  const [clientName, setClientName] = useState("");

  useEffect(() => {
    setSaleData((prev) => ({
      ...prev,
      client: { id: 0, name: clientName, nit: clientNit },
    }));
  }, [clientName, clientNit, setSaleData]);

  useEffect(() => {
    const fetchProducts = async () => {
      const response = await api.get("/products");
      setProducts(response.data);
    };
    fetchProducts();
  }, []);

  // Captura escaneo de lector
  useEffect(() => {
    const handleScan = (e: KeyboardEvent) => {
      if (scanTimeout) clearTimeout(scanTimeout);

      if (e.key === "Enter") {
        if (scannedCode.length > 0) {
          const code = scannedCode.trim();
          const product = products.find((p) => p.code === code);
          if (product) {
            const newItem: SaleItem = {
              product_id: product.id,
              quantity: 1,
              price: product.sale_price,
              name: product.name,
            };
            const updatedItems = [...saleData.items, newItem];
            setSaleData((prev) => ({
              ...prev,
              items: updatedItems,
              total: calculateTotal(updatedItems, prev.discount),
            }));
          } else {
            alert(`Producto con código "${code}" no encontrado.`);
          }
          setScannedCode("");
        }
      } else {
        setScannedCode((prev) => prev + e.key);
        const timeout = setTimeout(() => setScannedCode(""), 100);
        setScanTimeout(timeout);
      }
    };

    window.addEventListener("keydown", handleScan);
    return () => window.removeEventListener("keydown", handleScan);
  }, [scannedCode, scanTimeout, saleData.items, products, setSaleData]);

  const calculateTotal = (items: SaleItem[], discount?: Discount | null) => {
    const subtotal = items.reduce((acc, item) => acc + item.price * item.quantity, 0);
    const percent = discount?.amount ?? 0; // porcentaje 0-100
    const total = subtotal * (1 - percent / 100);
    return Math.max(0, total);
  };

  const addProductById = (productId: number) => {
    const product = products.find((p) => p.id === productId);
    if (!product) return;

    const newItem: SaleItem = {
      product_id: product.id,
      quantity: 1,
      price: product.sale_price,
      name: product.name,
    };

    const updatedItems = [...saleData.items, newItem];

    setSaleData((prev) => ({
      ...prev,
      items: updatedItems,
      total: calculateTotal(updatedItems, prev.discount),
    }));

    setShowProductModal(false);
    setBarcode("");
  };

  const handleScanBarcode = (code: string = barcode) => {
    const product = products.find((p) => p.code === code.trim());
    if (product) {
      addProductById(product.id);
    } else {
      alert(`Producto con código "${code}" no encontrado.`);
    }
  };

  const handleItemChange = <K extends keyof SaleItem>(
    index: number,
    key: K,
    value: SaleItem[K]
  ) => {
    const updatedItems = [...saleData.items];
    updatedItems[index][key] = value;

    if (key === "product_id") {
      const product = products.find((p) => p.id === Number(value));
      if (product) {
        updatedItems[index].price = product.sale_price;
        updatedItems[index].name = product.name;
      }
    }

    const total = calculateTotal(updatedItems, saleData.discount);

    setSaleData((prev) => ({
      ...prev,
      items: updatedItems,
      total,
    }));
  };

  const handleMakeSale = async () => {
    try {
      const trimPaymentsToTotal = (payments: Payment[], total: number): Payment[] => {
        let remaining = total;
        const result: Payment[] = [];
        for (const p of payments) {
          if (remaining <= 0) break;
          const amt = Math.min(p.amount, remaining);
          result.push({ ...p, amount: amt });
          remaining -= amt;
        }
        return result;
      };

      const payload = {
        user_id: Number(localStorage.getItem("user_id")),
        client_nit: clientNit.trim() || undefined,
        client_name: clientName.trim() || undefined,
        discount_id: saleData.discount?.id ?? null,
        total: saleData.total,
        saleItems: saleData.items.map((i) => ({
          product_id: i.product_id,
          quantity: i.quantity,
          price: i.price,
        })),
        payments:
          saleData.payments.length > 0
            ? trimPaymentsToTotal(saleData.payments, saleData.total)
            : [{ payment_type: "cash", amount: saleData.total }],
      };

      await api.post(`/sales/make-sale`, payload);
      toast.success("Venta realizada correctamente");

      setSaleData({
        user_id: Number(localStorage.getItem("user_id")),
        client: { id: 0, name: "", nit: "" },
        discount: null,
        items: [],
        payments: [],
        total: 0,
      });

      setClientName("");
      setClientNit("");
    } catch (error) {
      console.error(error);
      toast.error("Error al realizar la venta");
    }
  };

  const subtotal = saleData.items.reduce(
    (acc, item) => acc + item.price * item.quantity,
    0
  );
  const discountPercent = saleData.discount?.amount ?? 0;
  const discountAmount = subtotal - saleData.total; // monto descontado calculado

  return (
    <div className="bg-white p-4 shadow-md rounded-md max-w-2xl">
      <h2 className="text-lg font-bold mb-4">Registrar Venta</h2>

      <div className="mb-6 grid grid-cols-2 gap-2">
        <div>
          <Label>NIT</Label>
          <Input
            className="mt-2"
            value={clientNit}
            onChange={(e) => setClientNit(e.target.value)}
          />
        </div>
        <div>
          <Label>Nombre</Label>
          <Input
            className="mt-2"
            value={clientName}
            onChange={(e) => setClientName(e.target.value.toUpperCase())}
          />
        </div>
      </div>

      <div className="mb-6 mt-2">
        <Label className="block mb-2">Productos</Label>
        {saleData.items.map((item, index) => (
          <div key={index} className="grid grid-cols-12 gap-2 mb-4 items-end">
            <div className="flex flex-col col-span-3">
              <Label htmlFor={`product-${index}`} className="mb-1">Producto</Label>
              <select
                id={`product-${index}`}
                className="border px-2 py-1 rounded"
                value={item.product_id}
                onChange={(e) =>
                  handleItemChange(index, "product_id", Number(e.target.value))
                }
              >
                <option value={0}>Seleccionar producto</option>
                {products.map((product) => (
                  <option key={product.id} value={product.id}>
                    {product.name}
                  </option>
                ))}
              </select>
            </div>

            <div className="flex flex-col col-span-3">
              <Label htmlFor={`quantity-${index}`} className="mb-1">Cantidad</Label>
              <Input
                id={`quantity-${index}`}
                type="text"
                inputMode="numeric"
                pattern="[0-9]*"
                placeholder="Cantidad"
                value={item.quantity === 0 ? "" : item.quantity}
                onChange={(e) => {
                  const value = e.target.value;
                  const numeric = value === "" ? 0 : Number(value);
                  handleItemChange(index, "quantity", numeric);
                }}
              />
            </div>

            <div className="flex flex-col col-span-3">
              <Label htmlFor={`price-${index}`} className="mb-1">Precio</Label>
              <Input
                id={`price-${index}`}
                type="text"
                inputMode="decimal"
                pattern="[0-9]*"
                placeholder="Precio"
                value={item.price === 0 ? "" : item.price}
                onChange={(e) => {
                  const value = e.target.value;
                  const numeric = value === "" ? 0 : Number(value);
                  handleItemChange(index, "price", numeric);
                }}
              />
            </div>

            <div className="flex flex-col col-span-3">
              <Label className="opacity-0 select-none">Eliminar</Label>
              <Button
                variant="destructive"
                onClick={() => {
                  const updatedItems = [...saleData.items];
                  updatedItems.splice(index, 1);
                  setSaleData({
                    ...saleData,
                    items: updatedItems,
                    total: calculateTotal(updatedItems, saleData.discount),
                  });
                }}
              >
                Quitar
              </Button>
            </div>
          </div>
        ))}

        <Button variant="outline" onClick={() => setShowProductModal(true)}>
          Añadir producto
        </Button>
      </div>

      <div className="mt-4 text-right space-y-2">
        {saleData.discount ? (
          <p>
            Descuento: {discountPercent}%{" "}
            <span className="text-muted-foreground">
              ( - Bs. {discountAmount.toFixed(2)} )
            </span>
            <Button
              variant="ghost"
              size="sm"
              className="ml-2"
              onClick={() =>
                setSaleData((prev) => ({
                  ...prev,
                  discount: null,
                  total: calculateTotal(prev.items, null),
                }))
              }
            >
              Quitar
            </Button>
          </p>
        ) : (
          <Button variant="outline" size="sm" onClick={() => setShowDiscountModal(true)}>
            Añadir descuento
          </Button>
        )}

        <p className="font-semibold">Total: Bs. {saleData.total.toFixed(2)}</p>
        <Button className="mt-2" onClick={handleMakeSale}>
          Registrar Venta
        </Button>
      </div>

      <Dialog open={showProductModal} onOpenChange={setShowProductModal}>
        <DialogContent className="max-w-md">
          <DialogHeader>
            <DialogTitle>Seleccionar o Escanear Producto</DialogTitle>
          </DialogHeader>

          <div className="space-y-4 mt-2">
            <Label htmlFor="barcode">Código de Barras</Label>
            <Input
              id="barcode"
              placeholder="Ej. P001"
              value={barcode}
              onChange={(e) => setBarcode(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter") handleScanBarcode();
              }}
            />
            <Button onClick={() => handleScanBarcode()}>Buscar por código</Button>

            <Label>Seleccionar producto</Label>
            <select
              className="w-full border px-2 py-1 rounded"
              onChange={(e) => addProductById(Number(e.target.value))}
              defaultValue=""
            >
              <option value="" disabled>-- Seleccionar producto --</option>
              {products.map((p) => (
                <option key={p.id} value={p.id}>{p.name}</option>
              ))}
            </select>
          </div>
        </DialogContent>
      </Dialog>

      <DiscountCreateModal
        open={showDiscountModal}
        onClose={() => setShowDiscountModal(false)}
        onSelect={(disc) =>
          setSaleData((prev) => ({
            ...prev,
            discount: disc, // disc.amount es porcentaje
            total: calculateTotal(prev.items, disc),
          }))
        }
      />
    </div>
  );
}
