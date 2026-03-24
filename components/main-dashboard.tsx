"use client";

import { useState, useEffect } from "react";
import {
  SidebarProvider,
  SidebarTrigger,
  SidebarInset,
} from "@/components/ui/sidebar";
import { AppSidebar } from "@/components/app-sidebar";
import { CashModal } from "@/components/cash-modal";
import { OrderManagement } from "@/components/order-management";
import { TableOrdersManagement } from "@/components/table-orders-management";
import { TableModal } from "@/components/table-modal";
import { CashManagementModal } from "@/components/cash-management-modal";
import { PreOrdersManagement } from "@/components/pre-orders-management";
import { Button } from "@/components/ui/button";
import type { Comanda } from "@/lib/types";

interface MainDashboardProps {
  onTableSelect: (
    tableId: string,
    comandas: Comanda[],
    customer?: any,
    deliveryInfo?: any,
    waiter?: string
  ) => void;
}

export function MainDashboard({ onTableSelect }: MainDashboardProps) {
  const [showCashModal, setShowCashModal] = useState(false);
  const [showTableModal, setShowTableModal] = useState(false);
  const [showCashManagementModal, setShowCashManagementModal] = useState(false);
  const [cashOpen, setCashOpen] = useState(false);
  const [activeTab, setActiveTab] = useState<
    "delivery" | "encomendas" | "mesas"
  >("delivery");
  const [cashBalance, setCashBalance] = useState(100.0);
  const [defaultOpen, setDefaultOpen] = useState(true);

  // Check if mobile and set default sidebar state
  useEffect(() => {
    const checkMobile = () => {
      const isMobile = window.innerWidth < 1024;
      // Sempre manter aberta, mas será colapsada automaticamente no mobile pelo AppSidebar
      setDefaultOpen(true);
    };

    checkMobile();
    window.addEventListener("resize", checkMobile);
    return () => window.removeEventListener("resize", checkMobile);
  }, []);

  const handleOpenCash = () => {
    setShowCashModal(true);
  };

  const handleCashOpened = (initialBalance: number) => {
    setCashBalance(initialBalance);
    setCashOpen(true);
    setShowCashModal(false);
  };

  const handleNewDelivery = (customer: any, deliveryInfo: any) => {
    onTableSelect("delivery", [], customer, deliveryInfo);
  };

  const handleOpenTable = (
    tableId: string,
    comandas: Comanda[],
    waiter?: string
  ) => {
    onTableSelect(tableId, comandas, undefined, undefined, waiter);
  };

  if (!cashOpen) {
    return (
      <>
        <SidebarProvider defaultOpen={true}>
          <AppSidebar onOpenCash={handleOpenCash} />
          <SidebarInset>
            <main className="flex-1 flex items-center justify-center min-h-screen">
              <div className="text-center">
                <div className="w-32 h-32 bg-orange-500 rounded-full flex items-center justify-center mx-auto mb-6">
                  <div className="text-6xl">🍔</div>
                </div>
                <div className="text-6xl font-bold text-orange-600 mb-4">
                  Mundo Burguer
                </div>
                <div className="text-xl text-gray-600">
                  Sistema de caixa completo.
                </div>
              </div>
            </main>
          </SidebarInset>
        </SidebarProvider>

        {showCashModal && (
          <CashModal
            onClose={() => setShowCashModal(false)}
            onCashOpened={handleCashOpened}
            currentBalance={cashBalance}
          />
        )}
      </>
    );
  }

  return (
    <SidebarProvider defaultOpen={true}>
      <AppSidebar onOpenCash={handleOpenCash} />
      <SidebarInset>
        <div className="flex flex-col min-h-screen">
          {/* Header */}
          <header className="bg-white border-b p-4">
            <div className="flex justify-between items-center">
              <div className="flex items-center gap-4">
                <SidebarTrigger />
                <div className="w-10 h-10 bg-orange-500 rounded-full flex items-center justify-center">
                  <div className="text-xl">🍔</div>
                </div>
                <div>
                  <h1 className="text-2xl font-bold text-orange-600">
                    Mundo Burguer
                  </h1>
                  <p className="text-gray-600">Sistema de Vendas</p>
                </div>
              </div>

              {/* Gestão de Caixa Button */}
              <div className="flex items-center gap-2">
                <Button
                  onClick={() => setShowCashManagementModal(true)}
                  className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
                >
                  Gestão de Caixa
                </Button>
              </div>
            </div>
          </header>

          {/* Tabs */}
          <div className="bg-white border-b">
            <div className="flex justify-center">
              <button
                onClick={() => setActiveTab("delivery")}
                className={`px-8 py-3 font-medium ${
                  activeTab === "delivery"
                    ? "border-b-2 border-blue-500 text-blue-600"
                    : "text-gray-600"
                }`}
              >
                Delivery
              </button>
              <button
                onClick={() => setActiveTab("encomendas")}
                className={`px-8 py-3 font-medium ${
                  activeTab === "encomendas"
                    ? "border-b-2 border-purple-500 text-purple-600"
                    : "text-gray-600"
                }`}
              >
                Encomendas
              </button>
              <button
                onClick={() => setActiveTab("mesas")}
                className={`px-8 py-3 font-medium ${
                  activeTab === "mesas"
                    ? "border-b-2 border-green-500 text-green-600"
                    : "text-gray-600"
                }`}
              >
                Mesas
              </button>
            </div>
          </div>

          {/* Content */}
          <main className="flex-1 p-6">
            {activeTab === "delivery" && (
              <OrderManagement onNewDelivery={handleNewDelivery} />
            )}
            {activeTab === "encomendas" && <PreOrdersManagement />}
            {activeTab === "mesas" && (
              <TableOrdersManagement onOpenTable={handleOpenTable} />
            )}
          </main>
        </div>
      </SidebarInset>

      {/* Modals */}
      {showTableModal && (
        <TableModal
          onClose={() => setShowTableModal(false)}
          onTableSelect={onTableSelect}
        />
      )}
      {showCashManagementModal && (
        <CashManagementModal
          onClose={() => setShowCashManagementModal(false)}
          balance={cashBalance}
        />
      )}
    </SidebarProvider>
  );
}
