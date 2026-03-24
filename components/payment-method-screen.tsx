"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { ArrowLeft } from "lucide-react"
import type { PaymentMethod } from "@/app/page"

interface PaymentMethodScreenProps {
  paymentMethod: PaymentMethod
  remaining: number
  onAddPayment: (amount: number) => void
  onBack: () => void
}

const methodLabels: Record<PaymentMethod, string> = {
  dinheiro: "Dinheiro",
  cheque: "Cheque",
  cartao: "Cartão",
  "cheque-pre": "Cheque Pré",
  outros: "Outros",
  cortesia: "Cortesia",
}

const quickAmounts = [1.0, 2.0, 5.0, 10.0, 20.0, 50.0, 100.0]

export function PaymentMethodScreen({ paymentMethod, remaining, onAddPayment, onBack }: PaymentMethodScreenProps) {
  const [amount, setAmount] = useState(remaining.toFixed(2))

  const handleQuickAmount = (value: number) => {
    setAmount(value.toFixed(2))
  }

  const handleConfirm = () => {
    const paymentAmount = Number.parseFloat(amount) || 0
    if (paymentAmount > 0) {
      onAddPayment(paymentAmount)
    }
  }

  return (
    <div className="flex h-screen">
      {/* Left Panel */}
      <div className="flex-1 p-6 bg-white">
        <div className="flex items-center mb-6">
          <div className="text-4xl mr-4">$</div>
          <div>
            <h1 className="text-2xl font-bold">Pagamentos em {methodLabels[paymentMethod]}</h1>
            <p className="text-gray-600">Informe o valor de cada meio de pagamento clicando sobre a opção desejada.</p>
          </div>
        </div>

        <div className="space-y-6">
          <div>
            <label className="block text-sm font-medium mb-2">Informe o valor</label>
            <Input
              type="number"
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
              className="w-64 text-center text-2xl bg-blue-500 text-white font-bold"
              step="0.01"
            />
          </div>

          <div className="grid grid-cols-4 gap-2">
            {quickAmounts.map((value) => (
              <Button
                key={value}
                variant="outline"
                className="h-12 bg-gray-700 text-white hover:bg-gray-600"
                onClick={() => handleQuickAmount(value)}
              >
                {value.toFixed(2)}
              </Button>
            ))}
            <Button
              variant="outline"
              className="h-12 bg-blue-500 text-white hover:bg-blue-600"
              onClick={() => setAmount(remaining.toFixed(2))}
            >
              {remaining.toFixed(2)}
            </Button>
          </div>
        </div>

        <div className="flex gap-4 mt-8">
          <Button onClick={onBack} variant="outline" className="bg-gray-600 text-white hover:bg-gray-700">
            <ArrowLeft className="w-4 h-4 mr-2" />
            Voltar
          </Button>
          <Button onClick={handleConfirm} className="bg-green-600 text-white hover:bg-green-700">
            ✓ F5
          </Button>
        </div>
      </div>

      {/* Right Panel - Summary */}
      <div className="w-80 bg-gray-100 p-6">
        <div className="space-y-4">
          <div className="bg-gray-200 p-3 rounded">
            <div className="text-sm">Valor a pagar</div>
            <div className="text-2xl font-bold">R$ {remaining.toFixed(2)}</div>
          </div>

          <div className="bg-yellow-500 p-3 rounded">
            <div className="text-sm">Valor pago</div>
            <div className="text-xl font-bold">R$ {amount}</div>
          </div>

          <div className="bg-gray-200 p-3 rounded">
            <div className="text-sm">Valor restante</div>
            <div className="text-xl font-bold">
              R$ {Math.max(0, remaining - (Number.parseFloat(amount) || 0)).toFixed(2)}
            </div>
          </div>
        </div>
      </div>

      {/* Right Panel - Numpad */}
      <div className="w-1/3 bg-gray-800 p-4">
        <div className="grid grid-cols-3 gap-2 mb-4">
          {[1, 2, 3, 4, 5, 6, 7, 8, 9, 0, ".", "*"].map((num) => (
            <Button
              key={num}
              variant="secondary"
              className="h-16 text-xl bg-gray-700 hover:bg-gray-600 text-white"
              onClick={() => {
                if (num === ".") {
                  if (!amount.includes(".")) {
                    setAmount(amount + ".")
                  }
                } else if (num === "*") {
                  // Clear
                  setAmount("0.00")
                } else {
                  setAmount((prev) => {
                    if (prev === "0.00") return num.toString()
                    return prev + num.toString()
                  })
                }
              }}
            >
              {num}
            </Button>
          ))}
        </div>

        <div className="grid grid-cols-3 gap-2 mb-4">
          <Button onClick={handleConfirm} className="bg-blue-600 hover:bg-blue-700 text-white">
            Enter
          </Button>
          <Button onClick={() => setAmount("0.00")} className="bg-yellow-600 hover:bg-yellow-700 text-white">
            Limpar
          </Button>
          <Button
            onClick={() => setAmount((prev) => prev.slice(0, -1) || "0.00")}
            className="bg-orange-600 hover:bg-orange-700 text-white"
          >
            Apagar
          </Button>
        </div>

        <Button onClick={onBack} className="w-full bg-gray-700 hover:bg-gray-600 text-white">
          <ArrowLeft className="w-4 h-4 mr-2" />
          Voltar
        </Button>
      </div>
    </div>
  )
}
