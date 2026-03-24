"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Card } from "@/components/ui/card";
import { Plus, Users, Receipt } from "lucide-react";
import { Comanda } from "@/lib/utils";

interface ComandaSelectionModalProps {
  isOpen: boolean;
  onClose: () => void;
  comandas: Comanda[];
  tableName: string;
  onSelectComanda: (comandaId: string | "new") => void;
}

export function ComandaSelectionModal({
  isOpen,
  onClose,
  comandas,
  tableName,
  onSelectComanda,
}: ComandaSelectionModalProps) {
  const [selectedComanda, setSelectedComanda] = useState<string | "new" | null>(
    null
  );

  const handleConfirm = () => {
    if (selectedComanda) {
      onSelectComanda(selectedComanda);
      onClose();
    }
  };

  const handleCancel = () => {
    setSelectedComanda(null);
    onClose();
  };

  const getTotalValue = (comanda: Comanda) => {
    return comanda.items.reduce(
      (total, item) => total + item.price * item.quantity,
      0
    );
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-2xl">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <Receipt className="w-5 h-5" />
            Selecionar Comanda - {tableName}
          </DialogTitle>
          <DialogDescription>
            Esta mesa possui comandas em aberto. Selecione em qual comanda
            deseja adicionar os novos itens.
          </DialogDescription>
        </DialogHeader>

        <div className="grid gap-3 py-4 max-h-96 overflow-y-auto">
          {/* Opção para criar nova comanda */}
          <Card
            className={`p-4 cursor-pointer border-2 transition-colors ${
              selectedComanda === "new"
                ? "border-green-500 bg-green-50"
                : "border-gray-200 hover:border-green-300 hover:bg-green-50"
            }`}
            onClick={() => setSelectedComanda("new")}
          >
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 bg-green-500 rounded-full flex items-center justify-center">
                <Plus className="w-6 h-6 text-white" />
              </div>
              <div className="flex-1">
                <div className="font-medium text-green-700">Nova Comanda</div>
                <div className="text-sm text-green-600">
                  Criar uma nova comanda para esta mesa
                </div>
              </div>
            </div>
          </Card>

          {/* Comandas existentes */}
          {comandas.map((comanda) => (
            <Card
              key={comanda.id}
              className={`p-4 cursor-pointer border-2 transition-colors ${
                selectedComanda === comanda.id
                  ? "border-blue-500 bg-blue-50"
                  : "border-gray-200 hover:border-blue-300 hover:bg-blue-50"
              }`}
              onClick={() => setSelectedComanda(comanda.id)}
            >
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 bg-blue-500 rounded-full flex items-center justify-center">
                  <Users className="w-6 h-6 text-white" />
                </div>
                <div className="flex-1">
                  <div className="flex justify-between items-start mb-2">
                    <div className="font-medium text-blue-700">
                      Comanda {comanda.number}
                    </div>
                    <div className="text-sm font-medium text-blue-600">
                      R$ {getTotalValue(comanda).toFixed(2)}
                    </div>
                  </div>
                  <div className="text-sm text-blue-600">
                    {comanda.items.length}{" "}
                    {comanda.items.length === 1 ? "item" : "itens"}
                  </div>
                  {comanda.items.length > 0 && (
                    <div className="text-xs text-gray-600 mt-1">
                      Último item:{" "}
                      {comanda.items[comanda.items.length - 1].name}
                    </div>
                  )}
                </div>
              </div>
            </Card>
          ))}
        </div>

        <DialogFooter className="flex gap-2">
          <Button variant="outline" onClick={handleCancel}>
            Cancelar
          </Button>
          <Button onClick={handleConfirm} disabled={!selectedComanda}>
            {selectedComanda === "new"
              ? "Criar Nova Comanda"
              : "Adicionar à Comanda"}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
