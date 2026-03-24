"use client";

import { useState } from "react";
import { MainDashboard } from "@/components/main-dashboard";
import { CartScreen } from "@/components/cart-screen";
import { CartItem } from "@/lib/utils";

export type Screen =
  | "dashboard"
  | "cart"
  | "payment"
  | "discount"
  | "payment-method";
export type PaymentMethod =
  | "dinheiro"
  | "cheque"
  | "cartao"
  | "cheque-pre"
  | "outros"
  | "cortesia";

export interface PaymentData {
  method: PaymentMethod;
  amount: number;
}

export interface Comanda {
  id: string;
  number: number;
  items: CartItem[];
}

export interface Customer {
  id: string;
  name: string;
  phone: string;
  address: string;
  neighborhood: string;
  reference?: string;
}

export interface DeliveryInfo {
  zone: {
    id: string;
    name: string;
    fee: number;
    estimatedTime: string;
    minOrder?: number;
  };
  fee: number;
  estimatedTime: string;
  freeDelivery: boolean;
}

export default function PDVSystem() {
  const [currentScreen, setCurrentScreen] = useState<Screen>("dashboard");
  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  const [selectedItem, setSelectedItem] = useState<CartItem | null>(null);
  const [discount, setDiscount] = useState({ percentage: 0, value: 0 });
  const [payments, setPayments] = useState<PaymentData[]>([]);
  const [selectedPaymentMethod, setSelectedPaymentMethod] =
    useState<PaymentMethod | null>(null);
  const [selectedTable, setSelectedTable] = useState<string | null>(null);
  const [comandas, setComandas] = useState<Comanda[]>([]);
  const [selectedCustomer, setSelectedCustomer] = useState<Customer | null>(
    null
  );
  const [deliveryInfo, setDeliveryInfo] = useState<DeliveryInfo | null>(null);

  const subtotal = cartItems.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );
  const discountAmount =
    discount.percentage > 0
      ? (subtotal * discount.percentage) / 100
      : discount.value;
  const total = subtotal - discountAmount;
  const totalPaid = payments.reduce((sum, payment) => sum + payment.amount, 0);
  const remaining = total - totalPaid;

  const handleTableSelect = (
    tableId: string,
    tableComandas: Comanda[],
    customer?: Customer,
    delivery?: DeliveryInfo
  ) => {
    setSelectedTable(tableId);
    setComandas(tableComandas);
    setSelectedCustomer(customer || null);
    setDeliveryInfo(delivery || null);
    // Flatten all items from all comandas for the cart
    const allItems = tableComandas.flatMap((comanda) =>
      comanda.items.map((item) => ({ ...item, comandaId: comanda.id }))
    );
    setCartItems(allItems);
    setCurrentScreen("cart");
  };

  return (
    <div className="min-h-screen bg-gray-100">
      {currentScreen === "dashboard" && (
        <MainDashboard onTableSelect={handleTableSelect} />
      )}

      {currentScreen === "cart" && (
        <CartScreen
          cartItems={cartItems}
          selectedItem={selectedItem}
          onSelectItem={setSelectedItem}
          onUpdateQuantity={(id, quantity) => {
            setCartItems((items) =>
              items.map((item) =>
                item.id === id ? { ...item, quantity } : item
              )
            );
          }}
          onGoToPayment={() => setCurrentScreen("payment")}
          subtotal={subtotal}
          setCartItems={setCartItems}
          selectedTable={selectedTable}
          comandas={comandas}
          selectedCustomer={selectedCustomer}
          deliveryInfo={deliveryInfo}
          onBack={() => setCurrentScreen("dashboard")}
        />
      )}
    </div>
  );
}
