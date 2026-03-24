"use client"

import { Button } from "@/components/ui/button"
import { Plus, Minus, DollarSign, X } from "lucide-react"

interface CashManagementModalProps {
  balance: number
  onClose: () => void
}

export function CashManagementModal({ balance, onClose }: CashManagementModalProps) {
  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <div className="bg-white rounded-lg w-full max-w-4xl m-4 max-h-[90vh] overflow-y-auto">
        {/* Header */}
        <div className="flex justify-between items-center p-6 border-b">
          <h2 className="text-2xl font-bold">Gestão de Caixa</h2>
          <div className="flex gap-2">
            <Button className="bg-green-600 text-white hover:bg-green-700">
              <Plus className="w-4 h-4 mr-2" />
              Entrada
            </Button>
            <Button className="bg-red-600 text-white hover:bg-red-700">
              <Minus className="w-4 h-4 mr-2" />
              Saída
            </Button>
            <Button variant="ghost" size="sm" onClick={onClose}>
              <X className="w-4 h-4" />
            </Button>
          </div>
        </div>

        {/* Content */}
        <div className="p-6">
          <div className="grid grid-cols-3 gap-6 mb-6">
            <div className="bg-blue-50 p-4 rounded-lg">
              <div className="flex items-center gap-2 mb-2">
                <DollarSign className="w-5 h-5 text-blue-600" />
                <span className="font-medium">Saldo Atual</span>
              </div>
              <div className={`text-2xl font-bold ${balance >= 0 ? "text-green-600" : "text-red-600"}`}>
                R$ {balance.toFixed(2)}
              </div>
            </div>

            <div className="bg-green-50 p-4 rounded-lg">
              <div className="flex items-center gap-2 mb-2">
                <Plus className="w-5 h-5 text-green-600" />
                <span className="font-medium">Entradas</span>
              </div>
              <div className="text-2xl font-bold text-green-600">R$ 150.00</div>
            </div>

            <div className="bg-red-50 p-4 rounded-lg">
              <div className="flex items-center gap-2 mb-2">
                <Minus className="w-5 h-5 text-red-600" />
                <span className="font-medium">Saídas</span>
              </div>
              <div className="text-2xl font-bold text-red-600">R$ 50.00</div>
            </div>
          </div>

          <div className="bg-gray-50 p-4 rounded-lg">
            <h3 className="font-medium mb-3">Últimas Movimentações</h3>
            <div className="space-y-2">
              <div className="flex justify-between items-center py-2 border-b">
                <div>
                  <div className="font-medium">Venda #001</div>
                  <div className="text-sm text-gray-600">22/05/2023 10:30</div>
                </div>
                <div className="text-green-600 font-bold">+R$ 46.60</div>
              </div>
              <div className="flex justify-between items-center py-2 border-b">
                <div>
                  <div className="font-medium">Sangria</div>
                  <div className="text-sm text-gray-600">22/05/2023 09:15</div>
                </div>
                <div className="text-red-600 font-bold">-R$ 50.00</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
