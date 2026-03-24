"use client"

import type React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { X, CreditCard, Banknote, Smartphone, Gift, Calculator, Percent } from "lucide-react"

interface PaymentModalProps {
  total: number
  onClose: () => void
  onConfirmPayment: (payments: PaymentItem[], discount: number) => void
}

interface PaymentItem {
  method: string
  amount: number
  icon: React.ReactNode
}

const quickCashValues = [
  { value: 5, label: "R$ 5,00" },
  { value: 10, label: "R$ 10,00" },
  { value: 20, label: "R$ 20,00" },
  { value: 50, label: "R$ 50,00" },
  { value: 100, label: "R$ 100,00" },
]

const paymentMethods = [
  { key: "dinheiro", label: "Dinheiro", icon: <Banknote className="w-5 h-5" />, color: "bg-green-500" },
  { key: "cartao", label: "Cartão", icon: <CreditCard className="w-5 h-5" />, color: "bg-blue-500" },
  { key: "pix", label: "PIX", icon: <Smartphone className="w-5 h-5" />, color: "bg-purple-500" },
  { key: "cortesia", label: "Cortesia", icon: <Gift className="w-5 h-5" />, color: "bg-orange-500" },
]

export function PaymentModal({ total, onClose, onConfirmPayment }: PaymentModalProps) {
  const [payments, setPayments] = useState<PaymentItem[]>([])
  const [selectedMethod, setSelectedMethod] = useState<string>("dinheiro")
  const [customAmount, setCustomAmount] = useState("")
  const [discount, setDiscount] = useState(0)
  const [discountType, setDiscountType] = useState<"percent" | "value">("percent")
  const [discountInput, setDiscountInput] = useState("")

  const totalPaid = payments.reduce((sum, payment) => sum + payment.amount, 0)
  const finalTotal = total - discount
  const remaining = Math.max(0, finalTotal - totalPaid)
  const change = Math.max(0, totalPaid - finalTotal)

  const addPayment = (amount: number) => {
    if (amount <= 0) return

    const method = paymentMethods.find((m) => m.key === selectedMethod)
    if (!method) return

    const newPayment: PaymentItem = {
      method: selectedMethod,
      amount,
      icon: method.icon,
    }

    setPayments((prev) => [...prev, newPayment])
    setCustomAmount("")
  }

  const removePayment = (index: number) => {
    setPayments((prev) => prev.filter((_, i) => i !== index))
  }

  const applyDiscount = () => {
    const value = Number.parseFloat(discountInput) || 0
    if (discountType === "percent") {
      setDiscount((total * value) / 100)
    } else {
      setDiscount(value)
    }
  }

  const handleConfirm = () => {
    if (remaining > 0) return
    onConfirmPayment(payments, discount)
  }

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <div className="bg-white rounded-lg w-full max-w-4xl max-h-[90vh] overflow-hidden flex flex-col m-4">
        {/* Header */}
        <div className="flex items-center justify-between p-4 border-b">
          <h2 className="text-xl font-bold">Formas de Pagamento</h2>
          <Button variant="ghost" size="sm" onClick={onClose}>
            <X className="w-4 h-4" />
          </Button>
        </div>

        <div className="flex flex-1 overflow-hidden">
          {/* Left Panel - Payment Methods */}
          <div className="flex-1 p-4 overflow-y-auto">
            {/* Payment Method Selection */}
            <div className="mb-6">
              <h3 className="font-medium mb-3">Selecione a forma de pagamento:</h3>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                {paymentMethods.map((method) => (
                  <Button
                    key={method.key}
                    onClick={() => setSelectedMethod(method.key)}
                    className={`${method.color} hover:opacity-90 text-white h-16 flex flex-col gap-1 ${
                      selectedMethod === method.key ? "ring-2 ring-white" : ""
                    }`}
                  >
                    {method.icon}
                    <span className="text-xs">{method.label}</span>
                  </Button>
                ))}
              </div>
            </div>

            {/* Quick Cash Values */}
            {selectedMethod === "dinheiro" && (
              <div className="mb-6">
                <h3 className="font-medium mb-3">Valores rápidos:</h3>
                <div className="grid grid-cols-3 md:grid-cols-5 gap-2">
                  {quickCashValues.map((cash) => (
                    <Button
                      key={cash.value}
                      onClick={() => addPayment(cash.value)}
                      variant="outline"
                      className="h-12 flex flex-col gap-1 bg-green-50 hover:bg-green-100"
                    >
                      <Banknote className="w-4 h-4 text-green-600" />
                      <span className="text-xs font-bold">{cash.label}</span>
                    </Button>
                  ))}
                </div>
              </div>
            )}

            {/* Custom Amount */}
            <div className="mb-6">
              <h3 className="font-medium mb-3">Valor personalizado:</h3>
              <div className="flex gap-2">
                <Input
                  type="number"
                  value={customAmount}
                  onChange={(e) => setCustomAmount(e.target.value)}
                  placeholder="0,00"
                  step="0.01"
                  className="flex-1"
                />
                <Button
                  onClick={() => addPayment(Number.parseFloat(customAmount) || 0)}
                  disabled={!customAmount || Number.parseFloat(customAmount) <= 0}
                  className="bg-blue-600 hover:bg-blue-700"
                >
                  Adicionar
                </Button>
              </div>
            </div>

            {/* Discount Section */}
            <div className="mb-6 p-4 bg-yellow-50 rounded-lg border border-yellow-200">
              <h3 className="font-medium mb-3 flex items-center gap-2">
                <Percent className="w-4 h-4" />
                Desconto
              </h3>
              <div className="flex gap-2 mb-3">
                <Button
                  size="sm"
                  onClick={() => setDiscountType("percent")}
                  variant={discountType === "percent" ? "default" : "outline"}
                >
                  %
                </Button>
                <Button
                  size="sm"
                  onClick={() => setDiscountType("value")}
                  variant={discountType === "value" ? "default" : "outline"}
                >
                  R$
                </Button>
                <Input
                  type="number"
                  value={discountInput}
                  onChange={(e) => setDiscountInput(e.target.value)}
                  placeholder={discountType === "percent" ? "0%" : "0,00"}
                  step="0.01"
                  className="flex-1"
                />
                <Button onClick={applyDiscount} size="sm">
                  Aplicar
                </Button>
              </div>
              {discount > 0 && (
                <div className="text-sm text-yellow-700">Desconto aplicado: R$ {discount.toFixed(2)}</div>
              )}
            </div>

            {/* Payment List */}
            {payments.length > 0 && (
              <div className="mb-6">
                <h3 className="font-medium mb-3">Pagamentos adicionados:</h3>
                <div className="space-y-2">
                  {payments.map((payment, index) => (
                    <div key={index} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                      <div className="flex items-center gap-3">
                        {payment.icon}
                        <span className="font-medium capitalize">{payment.method}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <span className="font-bold text-green-600">R$ {payment.amount.toFixed(2)}</span>
                        <Button
                          size="sm"
                          variant="outline"
                          onClick={() => removePayment(index)}
                          className="w-8 h-8 p-0"
                        >
                          <X className="w-3 h-3" />
                        </Button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Right Panel - Summary */}
          <div className="w-80 bg-gray-50 p-4 border-l">
            <div className="space-y-4">
              <div className="bg-white p-4 rounded-lg">
                <div className="text-sm text-gray-600">Subtotal</div>
                <div className="text-xl font-bold">R$ {total.toFixed(2)}</div>
              </div>

              {discount > 0 && (
                <div className="bg-yellow-100 p-4 rounded-lg">
                  <div className="text-sm text-yellow-700">Desconto</div>
                  <div className="text-xl font-bold text-yellow-700">- R$ {discount.toFixed(2)}</div>
                </div>
              )}

              <div className="bg-blue-100 p-4 rounded-lg">
                <div className="text-sm text-blue-700">Total a Pagar</div>
                <div className="text-2xl font-bold text-blue-700">R$ {finalTotal.toFixed(2)}</div>
              </div>

              <div className="bg-green-100 p-4 rounded-lg">
                <div className="text-sm text-green-700">Total Pago</div>
                <div className="text-xl font-bold text-green-700">R$ {totalPaid.toFixed(2)}</div>
              </div>

              {remaining > 0 && (
                <div className="bg-red-100 p-4 rounded-lg">
                  <div className="text-sm text-red-700">Restante</div>
                  <div className="text-xl font-bold text-red-700">R$ {remaining.toFixed(2)}</div>
                </div>
              )}

              {change > 0 && (
                <div className="bg-orange-100 p-4 rounded-lg">
                  <div className="text-sm text-orange-700">Troco</div>
                  <div className="text-xl font-bold text-orange-700">R$ {change.toFixed(2)}</div>
                </div>
              )}
            </div>

            <div className="mt-6 space-y-3">
              <Button
                onClick={handleConfirm}
                disabled={remaining > 0}
                className="w-full bg-green-600 hover:bg-green-700 text-white h-12"
              >
                <Calculator className="w-4 h-4 mr-2" />
                {remaining > 0 ? `Faltam R$ ${remaining.toFixed(2)}` : "Finalizar Pagamento"}
              </Button>

              <Button onClick={onClose} variant="outline" className="w-full bg-transparent">
                Cancelar
              </Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
