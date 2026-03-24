"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { ArrowLeft } from "lucide-react"

interface DiscountScreenProps {
  subtotal: number
  discount: { percentage: number; value: number }
  onUpdateDiscount: (discount: { percentage: number; value: number }) => void
  onConfirm: () => void
  onBack: () => void
}

export function DiscountScreen({ subtotal, discount, onUpdateDiscount, onConfirm, onBack }: DiscountScreenProps) {
  const [percentageInput, setPercentageInput] = useState(discount.percentage.toString())
  const [valueInput, setValueInput] = useState(discount.value.toString())

  const handlePercentageChange = (value: string) => {
    setPercentageInput(value)
    const percentage = Number.parseFloat(value) || 0
    onUpdateDiscount({ percentage, value: 0 })
  }

  const handleValueChange = (value: string) => {
    setValueInput(value)
    const discountValue = Number.parseFloat(value) || 0
    onUpdateDiscount({ percentage: 0, value: discountValue })
  }

  const discountAmount = discount.percentage > 0 ? (subtotal * discount.percentage) / 100 : discount.value
  const finalValue = subtotal - discountAmount

  return (
    <div className="flex h-screen">
      {/* Left Panel */}
      <div className="flex-1 p-6 bg-white">
        <div className="flex items-center mb-6">
          <div className="text-4xl mr-4">$</div>
          <div>
            <h1 className="text-2xl font-bold">Negociação da venda</h1>
            <p className="text-gray-600">Informe o valor ou a porcentagem sobre o valor total.</p>
          </div>
        </div>

        <div className="space-y-6">
          <div>
            <label className="block text-sm font-medium mb-2">Desconto percentual (%)</label>
            <Input
              type="number"
              value={percentageInput}
              onChange={(e) => handlePercentageChange(e.target.value)}
              className="w-48 text-center text-xl bg-blue-500 text-white font-bold"
              step="0.01"
            />
          </div>

          <div>
            <label className="block text-sm font-medium mb-2">Desconto por valor ($)</label>
            <div className="text-2xl font-bold">R$ {discountAmount.toFixed(2)}</div>
          </div>

          <div>
            <label className="block text-sm font-medium mb-2">Vr. líquido da venda</label>
            <div className="text-2xl font-bold">R$ {finalValue.toFixed(2)}</div>
          </div>
        </div>

        <div className="flex gap-4 mt-8">
          <Button onClick={onBack} variant="outline" className="bg-gray-600 text-white hover:bg-gray-700">
            <ArrowLeft className="w-4 h-4 mr-2" />
            Voltar
          </Button>
          <Button onClick={onConfirm} className="bg-green-600 text-white hover:bg-green-700">
            ✓ F5
          </Button>
        </div>
      </div>

      {/* Right Panel - Summary */}
      <div className="w-80 bg-gray-100 p-6">
        <div className="space-y-4">
          <div className="bg-gray-200 p-3 rounded">
            <div className="text-sm">Valor total:</div>
            <div className="text-2xl font-bold">R$ {subtotal.toFixed(2)}</div>
          </div>

          <div className="bg-yellow-500 p-3 rounded">
            <div className="text-sm">Desconto atual:</div>
            <div className="text-xl font-bold">{discount.percentage.toFixed(2)} %</div>
          </div>

          <div className="bg-orange-600 text-white p-3 rounded">
            <div className="text-sm">F12 - Valor bloqueado:</div>
            <div className="text-xl font-bold">R$ {discountAmount.toFixed(2)}</div>
          </div>

          <div className="bg-gray-700 text-white p-3 rounded">
            <div className="text-sm">Valor negociável:</div>
            <div className="text-xl font-bold">R$ {finalValue.toFixed(2)}</div>
          </div>
        </div>
      </div>

      {/* Right Panel - Numpad */}
      <div className="w-1/3 bg-gray-800 p-4">
        <div className="grid grid-cols-3 gap-2 mb-4">
          {[1, 2, 3, 4, 5, 6, 7, 8, 9, 0, ".", "*"].map((num) => (
            <Button key={num} variant="secondary" className="h-16 text-xl bg-gray-700 hover:bg-gray-600 text-white">
              {num}
            </Button>
          ))}
        </div>

        <div className="grid grid-cols-3 gap-2 mb-4">
          <Button className="bg-blue-600 hover:bg-blue-700 text-white">Enter</Button>
          <Button className="bg-yellow-600 hover:bg-yellow-700 text-white">Limpar</Button>
          <Button className="bg-orange-600 hover:bg-orange-700 text-white">Apagar</Button>
        </div>

        <Button onClick={onBack} className="w-full bg-gray-700 hover:bg-gray-600 text-white">
          <ArrowLeft className="w-4 h-4 mr-2" />
          Voltar
        </Button>
      </div>
    </div>
  )
}
