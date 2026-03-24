"use client";

import { Button } from "@/components/ui/button";
import { X } from "lucide-react";
import type { Comanda } from "@/lib/types";

interface TableModalProps {
  onClose: () => void;
  onTableSelect: (tableId: string, comandas: Comanda[]) => void;
}

const tables = [
  { id: "mesa-01", name: "Mesa 01", occupied: false, comandas: [] },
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
  },
  { id: "mesa-03", name: "Mesa 03", occupied: false, comandas: [] },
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
  },
  { id: "mesa-05", name: "Mesa 05", occupied: false, comandas: [] },
  { id: "mesa-06", name: "Mesa 06", occupied: false, comandas: [] },
];

export function TableModal({ onClose, onTableSelect }: TableModalProps) {
  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <div className="bg-white rounded-lg w-full max-w-4xl m-4">
        {/* Header */}
        <div className="flex justify-between items-center p-6 border-b">
          <h2 className="text-2xl font-bold">Mapa de Mesas</h2>
          <Button variant="ghost" size="sm" onClick={onClose}>
            <X className="w-4 h-4" />
          </Button>
        </div>

        {/* Content */}
        <div className="p-6">
          <div className="mb-4 text-sm text-gray-600">
            Selecione uma mesa para visualizar seus itens. Mesas ocupadas
            mostram o número de comandas e valor total.
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {tables.map((table) => (
              <Button
                key={table.id}
                onClick={() => {
                  onTableSelect(table.id, table.comandas);
                  onClose();
                }}
                variant="outline"
                className={`h-24 flex flex-col justify-center transition-all ${
                  table.occupied
                    ? "bg-red-100 border-red-300 hover:bg-red-200 text-red-800"
                    : "bg-green-100 border-green-300 hover:bg-green-200 text-green-800"
                }`}
              >
                <div className="font-bold text-lg">{table.name}</div>
                <div className="text-sm">
                  {table.occupied
                    ? `${table.comandas.length} comanda(s)`
                    : "Livre"}
                </div>
                {table.occupied && (
                  <div className="text-xs mt-1">
                    Total: R${" "}
                    {table.comandas
                      .reduce(
                        (total, comanda) =>
                          total +
                          comanda.items.reduce(
                            (sum, item) => sum + item.price * item.quantity,
                            0
                          ),
                        0
                      )
                      .toFixed(2)}
                  </div>
                )}
              </Button>
            ))}
          </div>

          <div className="mt-6 flex justify-center gap-4">
            <div className="flex items-center gap-2">
              <div className="w-4 h-4 bg-green-100 border border-green-300 rounded"></div>
              <span className="text-sm text-gray-600">Mesa Livre</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-4 h-4 bg-red-100 border border-red-300 rounded"></div>
              <span className="text-sm text-gray-600">Mesa Ocupada</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
