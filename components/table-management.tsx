"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Edit, Printer, Users, Clock, DollarSign } from "lucide-react";
import type { Comanda } from "@/lib/types";

interface TableManagementProps {
  onTableSelect: (tableId: string, comandas: Comanda[]) => void;
}

const tables = [
  {
    id: "mesa-01",
    name: "Mesa 01",
    occupied: false,
    comandas: [],
    openTime: null,
    duration: null,
    waiter: null,
  },
  {
    id: "mesa-02",
    name: "Mesa 02",
    occupied: true,
    comandas: [
      {
        id: "comanda-5",
        number: 5,
        items: [
          { id: "item-1", name: "HAMBURGUER", price: 15.0, quantity: 2 },
          { id: "item-2", name: "COCA-COLA", price: 5.0, quantity: 2 },
        ],
      },
      {
        id: "comanda-6",
        number: 6,
        items: [
          { id: "item-3", name: "PIZZA MARGHERITA", price: 22.0, quantity: 1 },
        ],
      },
    ],
    openTime: "22/05/2023 10:15",
    duration: "45 min.",
    waiter: "Carlos Silva",
  },
  {
    id: "mesa-03",
    name: "Mesa 03",
    occupied: false,
    comandas: [],
    openTime: null,
    duration: null,
    waiter: null,
  },
  {
    id: "mesa-04",
    name: "Mesa 04",
    occupied: true,
    comandas: [
      {
        id: "comanda-7",
        number: 7,
        items: [
          { id: "item-4", name: "SALADA COMPLETA", price: 28.0, quantity: 1 },
        ],
      },
    ],
    openTime: "22/05/2023 11:30",
    duration: "25 min.",
    waiter: "Ana Santos",
  },
  {
    id: "mesa-05",
    name: "Mesa 05",
    occupied: false,
    comandas: [],
    openTime: null,
    duration: null,
    waiter: null,
  },
  {
    id: "mesa-06",
    name: "Mesa 06",
    occupied: false,
    comandas: [],
    openTime: null,
    duration: null,
    waiter: null,
  },
];

const statusFilters = [
  { key: "all", label: "Todas", count: tables.length },
  {
    key: "occupied",
    label: "Ocupadas",
    count: tables.filter((t) => t.occupied).length,
  },
  {
    key: "free",
    label: "Livres",
    count: tables.filter((t) => !t.occupied).length,
  },
];

export function TableManagement({ onTableSelect }: TableManagementProps) {
  const [activeFilter, setActiveFilter] = useState("all");

  const filteredTables = tables.filter((table) => {
    if (activeFilter === "occupied") return table.occupied;
    if (activeFilter === "free") return !table.occupied;
    return true;
  });

  const getStatusBadge = (table: any) => {
    if (!table.occupied) {
      return (
        <Badge className="bg-green-100 text-green-800 hover:bg-green-100">
          Livre
        </Badge>
      );
    }

    return (
      <Badge className="bg-red-100 text-red-800 hover:bg-red-100">
        Ocupada
      </Badge>
    );
  };

  const getTotalValue = (comandas: Comanda[]) => {
    return comandas.reduce(
      (total, comanda) =>
        total +
        comanda.items.reduce(
          (sum, item) => sum + item.price * item.quantity,
          0
        ),
      0
    );
  };

  return (
    <div className="bg-white rounded-lg p-6">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-xl font-bold">Gestão de Mesas</h2>
        <Button className="bg-black text-white hover:bg-gray-800">
          <Users className="w-4 h-4 mr-2" />
          Nova Mesa
        </Button>
      </div>

      {/* Filtros */}
      <div className="mb-6">
        <div className="flex items-center gap-2 mb-4">
          <span className="text-sm text-gray-600">Filtrar por status:</span>
        </div>
        <div className="flex gap-2 flex-wrap">
          {statusFilters.map((filter) => (
            <Button
              key={filter.key}
              variant={activeFilter === filter.key ? "default" : "outline"}
              size="sm"
              onClick={() => setActiveFilter(filter.key)}
              className={`${
                activeFilter === filter.key
                  ? "bg-black text-white hover:bg-gray-800"
                  : "bg-white text-gray-700 hover:bg-gray-50"
              }`}
            >
              {filter.label} ({filter.count})
            </Button>
          ))}
        </div>
      </div>

      {/* Cabeçalho da tabela */}
      <div className="grid grid-cols-8 gap-4 p-4 bg-gray-50 rounded-t-lg font-medium text-sm text-gray-700">
        <div>Mesa</div>
        <div>Data Abertura</div>
        <div>Duração</div>
        <div>Garçom</div>
        <div>Status</div>
        <div>Comandas</div>
        <div>Total</div>
        <div>Ações</div>
      </div>

      {/* Lista de mesas */}
      <div className="border border-gray-200 rounded-b-lg">
        {filteredTables.map((table, index) => (
          <div
            key={table.id}
            className={`grid grid-cols-8 gap-4 p-4 border-b border-gray-100 hover:bg-gray-50 cursor-pointer ${
              index === filteredTables.length - 1 ? "border-b-0" : ""
            }`}
            onClick={() => onTableSelect(table.id, table.comandas)}
          >
            {/* Mesa */}
            <div className="font-bold text-lg">
              {table.name.replace("Mesa ", "")}
            </div>

            {/* Data Abertura */}
            <div className="text-sm">
              {table.openTime ? (
                <div>
                  <div>{table.openTime.split(" ")[0]}</div>
                  <div className="text-gray-500">
                    {table.openTime.split(" ")[1]}
                  </div>
                </div>
              ) : (
                <span className="text-gray-400">-</span>
              )}
            </div>

            {/* Duração */}
            <div className="text-sm">
              {table.duration ? (
                <div className="flex items-center gap-1">
                  <Clock className="w-3 h-3 text-gray-400" />
                  {table.duration}
                </div>
              ) : (
                <span className="text-gray-400">-</span>
              )}
            </div>

            {/* Garçom */}
            <div className="text-sm">
              {table.waiter ? (
                <div className="flex items-center gap-1">
                  <Users className="w-3 h-3 text-gray-400" />
                  {table.waiter}
                </div>
              ) : (
                <span className="text-gray-400">-</span>
              )}
            </div>

            {/* Status */}
            <div>{getStatusBadge(table)}</div>

            {/* Comandas */}
            <div className="text-sm">
              {table.occupied ? (
                <div className="flex items-center gap-1">
                  <span className="font-medium">{table.comandas.length}</span>
                  <span className="text-gray-500">comanda(s)</span>
                </div>
              ) : (
                <span className="text-gray-400">-</span>
              )}
            </div>

            {/* Total */}
            <div className="font-bold text-green-600">
              {table.occupied ? (
                <div className="flex items-center gap-1">
                  <DollarSign className="w-3 h-3" />
                  R$ {getTotalValue(table.comandas).toFixed(2)}
                </div>
              ) : (
                <span className="text-gray-400">R$ 0,00</span>
              )}
            </div>

            {/* Ações */}
            <div className="flex gap-2">
              <Button
                variant="ghost"
                size="sm"
                onClick={(e) => {
                  e.stopPropagation();
                  console.log("Editar mesa", table.id);
                }}
                className="p-1 h-8 w-8"
              >
                <Edit className="w-4 h-4" />
              </Button>
              <Button
                variant="ghost"
                size="sm"
                onClick={(e) => {
                  e.stopPropagation();
                  console.log("Imprimir mesa", table.id);
                }}
                className="p-1 h-8 w-8"
              >
                <Printer className="w-4 h-4" />
              </Button>
            </div>
          </div>
        ))}
      </div>

      {filteredTables.length === 0 && (
        <div className="text-center py-8 text-gray-500">
          Nenhuma mesa encontrada para o filtro selecionado.
        </div>
      )}

      {/* Resumo */}
      <div className="mt-6 flex justify-between items-center text-sm text-gray-600">
        <div>
          Mostrando {filteredTables.length} de {tables.length} mesas
        </div>
        <div className="flex gap-4">
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 bg-green-100 border border-green-300 rounded"></div>
            <span>Mesa Livre</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 bg-red-100 border border-red-300 rounded"></div>
            <span>Mesa Ocupada</span>
          </div>
        </div>
      </div>
    </div>
  );
}
