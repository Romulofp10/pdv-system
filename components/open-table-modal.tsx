"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Users, Receipt } from "lucide-react";

interface OpenTableModalProps {
  isOpen: boolean;
  onClose: () => void;
  onOpenTable: (tableId: string, comandaNumber: number, waiter: string) => void;
}

const availableTables = [
  { id: "mesa-01", name: "Mesa 01" },
  { id: "mesa-02", name: "Mesa 02" },
  { id: "mesa-03", name: "Mesa 03" },
  { id: "mesa-04", name: "Mesa 04" },
  { id: "mesa-05", name: "Mesa 05" },
  { id: "mesa-06", name: "Mesa 06" },
];

const waiters = [
  "Carlos Silva",
  "Ana Santos",
  "João Silva",
  "Maria Costa",
  "Pedro Oliveira",
  "Lucia Ferreira",
];

export function OpenTableModal({
  isOpen,
  onClose,
  onOpenTable,
}: OpenTableModalProps) {
  const [selectedTable, setSelectedTable] = useState("");
  const [comandaNumber, setComandaNumber] = useState("");
  const [selectedWaiter, setSelectedWaiter] = useState("");

  const handleSubmit = () => {
    if (selectedTable && comandaNumber && selectedWaiter) {
      onOpenTable(
        selectedTable,
        Number.parseInt(comandaNumber),
        selectedWaiter
      );
      // Reset form
      setSelectedTable("");
      setComandaNumber("");
      setSelectedWaiter("");
      onClose();
    }
  };

  const handleCancel = () => {
    setSelectedTable("");
    setComandaNumber("");
    setSelectedWaiter("");
    onClose();
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <Receipt className="w-5 h-5" />
            Abrir Mesa
          </DialogTitle>
          <DialogDescription>
            Selecione a mesa, número da comanda e garçom responsável
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-4 py-4">
          {/* Seleção da Mesa */}
          <div className="space-y-2">
            <Label htmlFor="table">Mesa</Label>
            <Select value={selectedTable} onValueChange={setSelectedTable}>
              <SelectTrigger>
                <SelectValue placeholder="Selecione uma mesa" />
              </SelectTrigger>
              <SelectContent>
                {availableTables.map((table) => (
                  <SelectItem key={table.id} value={table.id}>
                    {table.name}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          {/* Número da Comanda */}
          <div className="space-y-2">
            <Label htmlFor="comanda">Número da Comanda</Label>
            <Input
              id="comanda"
              type="number"
              placeholder="Ex: 1, 2, 3..."
              value={comandaNumber}
              onChange={(e) => setComandaNumber(e.target.value)}
              min="1"
            />
          </div>

          {/* Seleção do Garçom */}
          <div className="space-y-2">
            <Label htmlFor="waiter">Garçom Responsável</Label>
            <Select value={selectedWaiter} onValueChange={setSelectedWaiter}>
              <SelectTrigger>
                <SelectValue placeholder="Selecione um garçom" />
              </SelectTrigger>
              <SelectContent>
                {waiters.map((waiter) => (
                  <SelectItem key={waiter} value={waiter}>
                    <div className="flex items-center gap-2">
                      <Users className="w-4 h-4" />
                      {waiter}
                    </div>
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        </div>

        <DialogFooter className="flex gap-2">
          <Button variant="outline" onClick={handleCancel}>
            Cancelar
          </Button>
          <Button
            onClick={handleSubmit}
            disabled={!selectedTable || !comandaNumber || !selectedWaiter}
          >
            Abrir Mesa
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
