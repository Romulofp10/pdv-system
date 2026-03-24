"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { X, Plus, Minus, Users, Calculator } from "lucide-react"

interface BillSplitModalProps {
  total: number
  tableName?: string
  onClose: () => void
  onSendToCashier: (people: number, valuePerPerson: number) => void
}

export function BillSplitModal({ total, tableName, onClose, onSendToCashier }: BillSplitModalProps) {
  const [people, setPeople] = useState(1)

  const valuePerPerson = total / people

  const handleSendToCashier = () => {
    onSendToCashier(people, valuePerPerson)
  }

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <div className="bg-white rounded-lg w-full max-w-md m-4">
        {/* Header */}
        <div className="flex items-center justify-between p-4 border-b">
          <h2 className="text-lg font-bold">Fechamento de Conta - {tableName || "Mesa"}</h2>
          <Button variant="ghost" size="sm" onClick={onClose}>
            <X className="w-4 h-4" />
          </Button>
        </div>

        {/* Content */}
        <div className="p-6 text-center space-y-6">
          {/* Total */}
          <div>
            <div className="text-sm text-gray-600 mb-2">Total da Conta</div>
            <div className="text-4xl font-bold text-green-600">R$ {total.toFixed(2)}</div>
          </div>

          {/* People Selector */}
          <div>
            <div className="text-sm text-gray-600 mb-4">Dividir para quantas pessoas?</div>
            <div className="flex items-center justify-center gap-4">
              <Button
                size="lg"
                variant="outline"
                onClick={() => setPeople(Math.max(1, people - 1))}
                disabled={people <= 1}
                className="w-12 h-12 p-0"
              >
                <Minus className="w-5 h-5" />
              </Button>

              <div className="flex items-center gap-2 px-4 py-2 bg-gray-100 rounded-lg">
                <Users className="w-5 h-5 text-gray-600" />
                <span className="text-2xl font-bold w-8 text-center">{people}</span>
              </div>

              <Button size="lg" variant="outline" onClick={() => setPeople(people + 1)} className="w-12 h-12 p-0">
                <Plus className="w-5 h-5" />
              </Button>
            </div>
          </div>

          {/* Value per person */}
          <div>
            <div className="text-sm text-gray-600 mb-2">Valor por pessoa</div>
            <div className="text-3xl font-bold text-blue-600">R$ {valuePerPerson.toFixed(2)}</div>
          </div>

          {/* Summary */}
          {people > 1 && (
            <div className="bg-gray-50 p-4 rounded-lg">
              <div className="text-sm text-gray-600 space-y-1">
                <div className="flex justify-between">
                  <span>Total:</span>
                  <span className="font-medium">R$ {total.toFixed(2)}</span>
                </div>
                <div className="flex justify-between">
                  <span>Pessoas:</span>
                  <span className="font-medium">{people}</span>
                </div>
                <div className="flex justify-between border-t pt-1">
                  <span>Cada pessoa paga:</span>
                  <span className="font-bold text-blue-600">R$ {valuePerPerson.toFixed(2)}</span>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="p-4 space-y-3">
          <Button
            onClick={handleSendToCashier}
            className="w-full bg-green-600 hover:bg-green-700 text-white h-12 text-lg font-medium"
          >
            <Calculator className="w-5 h-5 mr-2" />
            Enviar ao Caixa
          </Button>

          <Button onClick={onClose} variant="outline" className="w-full bg-transparent">
            Cancelar
          </Button>
        </div>
      </div>
    </div>
  )
}
