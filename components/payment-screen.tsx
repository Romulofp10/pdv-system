"use client"

import { Button } from "@/components/ui/button"
import { ArrowLeft, Edit } from "lucide-react"
import type { PaymentMethod, PaymentData } from "@/app/page"

interface PaymentScreenProps {
  total: number
  discount: number
  payments: PaymentData[]
  remaining: number
  onSelectPaymentMethod: (method: PaymentMethod) => void
  onOpenDiscount: () => void
  onBack: () => void
}

const paymentMethods: { key: PaymentMethod; label: string }[] = [
  { key: "dinheiro", label: "Dinheiro" },
  { key: "cheque", label: "Cheque" },
  { key: "cartao", label: "Cartão" },
  { key: "cheque-pre", label: "Cheque Pré" },
  { key: "outros", label: "Outros" },
  { key: "cortesia", label: "Cortesia" },
]

export function PaymentScreen({
  total,
  discount,
  payments,
  remaining,
  onSelectPaymentMethod,
  onOpenDiscount,
  onBack,
}: PaymentScreenProps) {
  const getPaymentAmount = (method: PaymentMethod) => {
    return payments.filter((p) => p.method === method).reduce((sum, p) => sum + p.amount, 0)
  }

  return (
    <div className="flex h-screen">
      {/* Left Panel */}
      <div className="flex-1 p-6 bg-white">
        <div className="flex items-center mb-6">
          <div className="text-4xl mr-4">$</div>
          <div>
            <h1 className="text-2xl font-bold">Pagamentos</h1>
            <p className="text-gray-600">Informe o valor de cada meio de pagamento clicando sobre a opção desejada.</p>
          </div>
        </div>

        <div className="grid grid-cols-3 gap-4 mb-8">
          {paymentMethods.map((method) => {
            const amount = getPaymentAmount(method.key)
            return (
              <Button
                key={method.key}
                variant="outline"
                className="h-24 flex flex-col justify-center bg-gray-200 hover:bg-gray-300"
                onClick={() => onSelectPaymentMethod(method.key)}
              >
                <div className="font-medium">{method.label}</div>
                {amount > 0 && <div className="text-sm font-bold">R$ {amount.toFixed(2)}</div>}
              </Button>
            )
          })}
        </div>

        <div className="flex gap-4">
          <Button onClick={onBack} variant="outline" className="bg-gray-600 text-white hover:bg-gray-700">
            <ArrowLeft className="w-4 h-4 mr-2" />
            Voltar
          </Button>
          <Button className="bg-green-600 text-white hover:bg-green-700">✓ F5</Button>
        </div>
      </div>

      {/* Right Panel */}
      <div className="w-80 bg-gray-600 text-white p-6">
        <div className="mb-6">
          <div className="flex justify-between items-center mb-4">
            <span className="text-lg">Total</span>
            <span className="text-lg">Pagamentos</span>
            <span className="text-2xl">$</span>
          </div>
          <div className="text-3xl font-bold mb-4">R$ {total.toFixed(2)}</div>

          <div className="space-y-2 mb-4">
            <div className="flex gap-2">
              <Button size="sm" className="bg-yellow-600 hover:bg-yellow-700">
                Arredondar ,00 →,0
              </Button>
              <Button size="sm" className="bg-yellow-600 hover:bg-yellow-700" onClick={onOpenDiscount}>
                <Edit className="w-4 h-4 mr-1" />
                F11 - Desconto R$ {discount.toFixed(2)}
              </Button>
            </div>
          </div>

          <div className="bg-gray-200 text-black p-3 rounded mb-4">
            <div className="text-sm">Total a Pagar</div>
            <div className="text-2xl font-bold">R$ {total.toFixed(2)}</div>
          </div>
        </div>

        <div className="space-y-4">
          <div className="bg-gray-700 p-3 rounded">
            <div className="text-sm">Total pago</div>
            <div className="text-xl font-bold">R$ {payments.reduce((sum, p) => sum + p.amount, 0).toFixed(2)}</div>
          </div>

          <div className="bg-gray-800 p-3 rounded">
            <div className="text-sm">Valor restante</div>
            <div className="text-xl font-bold">R$ {remaining.toFixed(2)}</div>
          </div>
        </div>

        <div className="mt-8">
          <p className="text-sm text-gray-300">
            Realize a conclusão da venda selecionando um ou mais meios de pagamento até atingir o total a pagar.
          </p>
        </div>

        <Button onClick={onBack} className="mt-6 w-full bg-gray-700 hover:bg-gray-600">
          <ArrowLeft className="w-4 h-4 mr-2" />
          Voltar
        </Button>
      </div>
    </div>
  )
}
