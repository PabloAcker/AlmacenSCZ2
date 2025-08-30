export type PaymentType = "cash" | "qr" | "transfer";

export interface Product {
  code: string;
  id: number;
  name: string;
  sale_price: number;
}

export interface Client {
  id: number;
  name: string;
  nit: string;
}

export interface SaleItem {
  product_id: number;
  quantity: number;
  price: number;
  name?: string;
}

/**
 * Discount.amount representa PORCENTAJE (0-100)
 */
export interface Discount {
  id: number;
  name: string;
  amount: number; // % de descuento
}

export interface Payment {
  payment_type: PaymentType;
  amount: number;
}

export interface CashMovement {
  id: number;
  amount: number;
  type: "income" | "expense";
  description: string;
  session_id: number;
  timestamp: string;
}

export interface UserLite {
  id: number;
  name?: string;
  full_name?: string;
  username?: string;
  email?: string;
}

export interface CashRegisterSession {
  id: number;
  opened_at: string;
  closed_at: string | null;
  opening_amount: number;
  closing_amount: number | null;
  difference: number | null;
  user_id: number;
  cashMovements: CashMovement[];
  user?: UserLite | null;
}

export type SalePayment = {
  payment_type: 'cash' | 'qr' | 'transfer';
  amount: number;
};

export interface SaleData {
  user_id: number;
  client: Client | null;
  items: SaleItem[];
  total: number;           // total ya con el % de descuento aplicado
  discount: Discount | null; // amount = porcentaje
  payments: Payment[];
}
