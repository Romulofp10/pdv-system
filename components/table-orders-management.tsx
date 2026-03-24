"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  Edit,
  Printer,
  Clock,
  DollarSign,
  Users,
  Receipt,
  Plus,
} from "lucide-react";
import { OpenTableModal } from "@/components/open-table-modal";
import type { Comanda } from "@/lib/types";

interface FinishedTableOrder {
  id: string;
  orderNumber: number;
  table: string;
  comanda: number;
  finishedTime: string;
  waiter: string;
  paymentMethod: string;
  total: number;
  itemsCount: number;
}

interface TableOrdersManagementProps {
  onOrderSelect?: (orderId: string) => void;
  onOpenTable?: (tableId: string, comandas: Comanda[], waiter?: string) => void;
}

// Lista de pedidos finalizados em mesas (pode repetir mesa/comanda)
const finishedOrders: FinishedTableOrder[] = [
  {
    id: "order-001",
    orderNumber: 12,
    table: "Mesa 02",
    comanda: 5,
    finishedTime: "22/05/2023 09:30",
    waiter: "Carlos Silva",
    paymentMethod: "Cartão de Crédito",
    total: 46.6,
    itemsCount: 3,
  },
  {
    id: "order-002",
    orderNumber: 13,
    table: "Mesa 02",
    comanda: 5,
    finishedTime: "22/05/2023 10:15",
    waiter: "Carlos Silva",
    paymentMethod: "Dinheiro",
    total: 32.5,
    itemsCount: 2,
  },
  {
    id: "order-003",
    orderNumber: 14,
    table: "Mesa 04",
    comanda: 7,
    finishedTime: "22/05/2023 11:20",
    waiter: "Ana Santos",
    paymentMethod: "PIX",
    total: 78.9,
    itemsCount: 4,
  },
  {
    id: "order-004",
    orderNumber: 15,
    table: "Mesa 01",
    comanda: 3,
    finishedTime: "22/05/2023 12:00",
    waiter: "João Silva",
    paymentMethod: "Cartão de Débito",
    total: 95.4,
    itemsCount: 5,
  },
  {
    id: "order-005",
    orderNumber: 16,
    table: "Mesa 02",
    comanda: 8,
    finishedTime: "22/05/2023 12:45",
    waiter: "Carlos Silva",
    paymentMethod: "Cartão de Crédito",
    total: 156.8,
    itemsCount: 7,
  },
  {
    id: "order-006",
    orderNumber: 17,
    table: "Mesa 03",
    comanda: 4,
    finishedTime: "22/05/2023 13:20",
    waiter: "Maria Costa",
    paymentMethod: "Dinheiro",
    total: 67.3,
    itemsCount: 3,
  },
  {
    id: "order-007",
    orderNumber: 18,
    table: "Mesa 01",
    comanda: 6,
    finishedTime: "22/05/2023 14:10",
    waiter: "João Silva",
    paymentMethod: "PIX",
    total: 89.2,
    itemsCount: 4,
  },
];

export function TableOrdersManagement({
  onOrderSelect,
  onOpenTable,
}: TableOrdersManagementProps) {
  const [showOpenTableModal, setShowOpenTableModal] = useState(false);

  const getTotalFinalized = () => {
    return finishedOrders.reduce((sum, order) => sum + order.total, 0);
  };

  const getTotalItemsFinalized = () => {
    return finishedOrders.reduce((sum, order) => sum + order.itemsCount, 0);
  };

  const handleOpenTable = (
    tableId: string,
    comandaNumber: number,
    waiter: string
  ) => {
    // Criar uma nova comanda vazia
    const newComanda: Comanda = {
      id: `comanda-${comandaNumber}`,
      number: comandaNumber,
      items: [],
    };

    // Chamar a função para abrir a mesa no CartScreen
    if (onOpenTable) {
      onOpenTable(tableId, [newComanda], waiter);
    }
  };

  return (
    <div className="bg-white rounded-lg p-6">
      <div className="flex justify-between items-center mb-6">
        <div>
          <h2 className="text-xl font-bold">Pedidos Finalizados - Mesas</h2>
          <p className="text-sm text-gray-600 mt-1">
            Histórico de todos os pedidos fechados em mesas hoje
          </p>
        </div>
        <div className="flex gap-6">
          <Button
            onClick={() => setShowOpenTableModal(true)}
            className="bg-green-600 hover:bg-green-700 text-white"
          >
            <Plus className="w-4 h-4 mr-2" />
            Abrir Mesa
          </Button>
          <div className="text-right">
            <div className="text-sm text-gray-600">Total de Pedidos</div>
            <div className="text-lg font-bold text-blue-600">
              {finishedOrders.length}
            </div>
          </div>
          <div className="text-right">
            <div className="text-sm text-gray-600">Total de Itens</div>
            <div className="text-lg font-bold text-purple-600">
              {getTotalItemsFinalized()}
            </div>
          </div>
          <div className="text-right">
            <div className="text-sm text-gray-600">Total Faturado</div>
            <div className="text-lg font-bold text-green-600">
              R$ {getTotalFinalized().toFixed(2)}
            </div>
          </div>
        </div>
      </div>

      {/* Cabeçalho da tabela */}
      <div className="grid grid-cols-8 gap-4 p-4 bg-gray-50 rounded-t-lg font-medium text-sm text-gray-700">
        <div>Pedido</div>
        <div>Mesa</div>
        <div>Comanda</div>
        <div>Finalizado em</div>
        <div>Garçom</div>
        <div>Pagamento</div>
        <div>Total</div>
        <div>Ações</div>
      </div>

      {/* Lista de pedidos finalizados */}
      <div className="border border-gray-200 rounded-b-lg">
        {finishedOrders.map((order, index) => (
          <div
            key={order.id}
            className={`grid grid-cols-8 gap-4 p-4 border-b border-gray-100 hover:bg-gray-50 cursor-pointer ${
              index === finishedOrders.length - 1 ? "border-b-0" : ""
            }`}
            onClick={() => onOrderSelect?.(order.id)}
          >
            {/* Pedido */}
            <div className="font-bold text-lg">{order.orderNumber}</div>

            {/* Mesa */}
            <div className="font-medium text-blue-600">{order.table}</div>

            {/* Comanda */}
            <div className="text-sm">
              <div className="flex items-center gap-1">
                <Receipt className="w-3 h-3 text-gray-400" />
                <span className="font-medium">{order.comanda}</span>
              </div>
            </div>

            {/* Finalizado em */}
            <div className="text-sm">
              <div>{order.finishedTime.split(" ")[0]}</div>
              <div className="text-gray-500 flex items-center gap-1">
                <Clock className="w-3 h-3" />
                {order.finishedTime.split(" ")[1]}
              </div>
            </div>

            {/* Garçom */}
            <div className="text-sm">
              <div className="flex items-center gap-1">
                <Users className="w-3 h-3 text-gray-400" />
                {order.waiter}
              </div>
            </div>

            {/* Pagamento */}
            <div className="text-sm">
              <Badge variant="outline" className="text-xs">
                {order.paymentMethod}
              </Badge>
              <div className="text-xs text-gray-500 mt-1">
                {order.itemsCount} itens
              </div>
            </div>

            {/* Total */}
            <div className="font-bold text-green-600">
              <div className="flex items-center gap-1">
                <DollarSign className="w-4 h-4" />
                <span className="text-lg">R$ {order.total.toFixed(2)}</span>
              </div>
            </div>

            {/* Ações */}
            <div className="flex gap-2">
              <Button
                variant="ghost"
                size="sm"
                onClick={(e) => {
                  e.stopPropagation();
                  console.log("Ver detalhes do pedido", order.id);
                }}
                className="p-1 h-8 w-8"
                title="Ver detalhes"
              >
                <Edit className="w-4 h-4" />
              </Button>
              <Button
                variant="ghost"
                size="sm"
                onClick={(e) => {
                  e.stopPropagation();
                  console.log("Reimprimir pedido", order.id);
                }}
                className="p-1 h-8 w-8"
                title="Reimprimir"
              >
                <Printer className="w-4 h-4" />
              </Button>
            </div>
          </div>
        ))}
      </div>

      {finishedOrders.length === 0 && (
        <div className="text-center py-8 text-gray-500">
          <Receipt className="w-12 h-12 mx-auto mb-4 text-gray-300" />
          <div>Nenhum pedido finalizado em mesas hoje</div>
        </div>
      )}

      {/* Resumo */}
      <div className="mt-6 flex justify-between items-center text-sm text-gray-600">
        <div>
          {finishedOrders.length}{" "}
          {finishedOrders.length === 1
            ? "pedido finalizado"
            : "pedidos finalizados"}{" "}
          em mesas hoje
        </div>
        <div className="flex gap-4">
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 bg-green-500 rounded-full"></div>
            <span>Pedido Finalizado</span>
          </div>
        </div>
      </div>

      {/* Modal para Abrir Mesa */}
      <OpenTableModal
        isOpen={showOpenTableModal}
        onClose={() => setShowOpenTableModal(false)}
        onOpenTable={handleOpenTable}
      />
    </div>
  );
}
