"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { X, Lock, CheckCircle, Plus } from "lucide-react"

interface CashModalProps {
  onClose: () => void
  onCashOpened: (initialBalance: number) => void
  currentBalance: number
}

export function CashModal({ onClose, onCashOpened, currentBalance }: CashModalProps) {
  const [step, setStep] = useState<"login" | "closed" | "entry" | "success">("closed")
  const [operator, setOperator] = useState("")
  const [password, setPassword] = useState("")
  const [entryType, setEntryType] = useState<"entrada" | "saida">("entrada")
  const [value, setValue] = useState("")
  const [description, setDescription] = useState("")
  const [paymentMethod, setPaymentMethod] = useState("dinheiro")
  const [finalBalance, setFinalBalance] = useState(currentBalance)

  const handleLogin = () => {
    if (operator && password) {
      setStep("closed")
    }
  }

  const handleOpenCash = () => {
    setStep("entry")
  }

  const handleAddEntry = () => {
    const entryValue = Number.parseFloat(value) || 0
    const newBalance = entryType === "entrada" ? currentBalance + entryValue : currentBalance - entryValue

    setFinalBalance(newBalance)
    setStep("success")
  }

  const handleFinish = () => {
    onCashOpened(finalBalance)
  }

  if (step === "login") {
    return (
      <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
        <div className="bg-white rounded-lg p-6 w-96">
          <div className="flex justify-between items-center mb-4">
            <h2 className="text-xl font-bold">Login do Operador</h2>
            <Button variant="ghost" size="sm" onClick={onClose}>
              <X className="w-4 h-4" />
            </Button>
          </div>

          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium mb-2">Operador</label>
              <Select value={operator} onValueChange={setOperator}>
                <SelectTrigger>
                  <SelectValue placeholder="Selecione o operador" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="admin">Administrador</SelectItem>
                  <SelectItem value="operador1">Operador 1</SelectItem>
                  <SelectItem value="operador2">Operador 2</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div>
              <label className="block text-sm font-medium mb-2">Senha</label>
              <Input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Digite a senha"
              />
            </div>

            <Button onClick={handleLogin} className="w-full bg-blue-600 hover:bg-blue-700">
              Entrar
            </Button>
          </div>
        </div>
      </div>
    )
  }

  if (step === "closed") {
    return (
      <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
        <div className="bg-white rounded-lg p-6 w-96">
          <div className="flex justify-between items-center mb-4">
            <div className="flex items-center gap-2">
              <Lock className="w-5 h-5 text-red-500" />
              <h2 className="text-xl font-bold">Caixa Fechado</h2>
            </div>
            <div className="bg-red-500 text-white px-2 py-1 rounded text-sm">Inativo</div>
          </div>

          <div className="text-right mb-4">
            <div className="text-sm text-gray-600">Saldo inicial (dinheiro):</div>
            <div className="text-2xl font-bold">R$ {currentBalance.toFixed(2)}</div>
          </div>

          <div className="text-center text-gray-600 mb-6">
            <p>Não há entradas ou saídas.</p>
            <p>(Caixa fechado).</p>
          </div>

          <Button onClick={handleOpenCash} className="w-full bg-black text-white hover:bg-gray-800">
            <Lock className="w-4 h-4 mr-2" />
            Abrir Caixa (F3)
          </Button>
        </div>
      </div>
    )
  }

  if (step === "entry") {
    return (
      <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
        <div className="bg-white rounded-lg p-6 w-96">
          <div className="flex justify-between items-center mb-4">
            <div className="flex items-center gap-2">
              <Plus className="w-5 h-5" />
              <h2 className="text-xl font-bold">Adicionar Entrada / Saída</h2>
            </div>
            <Button variant="ghost" size="sm" onClick={onClose}>
              <X className="w-4 h-4" />
            </Button>
          </div>

          <div className="space-y-4">
            <div className="flex bg-gray-100 rounded-lg p-1">
              <button
                onClick={() => setEntryType("entrada")}
                className={`flex-1 py-2 px-4 rounded-md font-medium ${
                  entryType === "entrada" ? "bg-black text-white" : "text-gray-600"
                }`}
              >
                Entrada
              </button>
              <button
                onClick={() => setEntryType("saida")}
                className={`flex-1 py-2 px-4 rounded-md font-medium ${
                  entryType === "saida" ? "bg-black text-white" : "text-gray-600"
                }`}
              >
                Saída
              </button>
            </div>

            <div>
              <label className="block text-sm font-medium mb-2">Valor</label>
              <Input
                type="number"
                value={value}
                onChange={(e) => setValue(e.target.value)}
                placeholder="0,00"
                step="0.01"
              />
            </div>

            <div>
              <label className="block text-sm font-medium mb-2">Descrição</label>
              <Textarea
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                placeholder="Descreva a movimentação..."
                rows={3}
              />
            </div>

            <div>
              <label className="block text-sm font-medium mb-2">Forma de Pagamento</label>
              <Select value={paymentMethod} onValueChange={setPaymentMethod}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="dinheiro">Dinheiro</SelectItem>
                  <SelectItem value="cartao">Cartão</SelectItem>
                  <SelectItem value="pix">PIX</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="flex gap-3">
              <Button variant="outline" onClick={onClose} className="flex-1 bg-transparent">
                Cancelar
              </Button>
              <Button onClick={handleAddEntry} className="flex-1 bg-black text-white hover:bg-gray-800">
                Adicionar
              </Button>
            </div>
          </div>
        </div>
      </div>
    )
  }

  if (step === "success") {
    return (
      <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
        <div className="bg-white rounded-lg p-6 w-96 text-center">
          <div className="mb-4">
            <CheckCircle className="w-16 h-16 text-green-500 mx-auto mb-4" />
            <h2 className="text-xl font-bold">Caixa Aberto</h2>
          </div>

          <div className="text-green-600 font-bold text-lg mb-4">Seu caixa foi aberto com sucesso!</div>

          <div className="text-sm text-gray-600 mb-4">
            <p>Consulte aqui todas as entradas e saídas de valores no caixa:</p>
          </div>

          <div className="text-sm text-gray-600 space-y-1 mb-4">
            <p>Entradas e sangrias mensais</p>
            <p>Recebimento de pedidos e conta corrente (Balcão)</p>
            <p>Extrato de pagamento de pedidos</p>
          </div>

          <div className="flex justify-between items-center mb-4">
            <span className="font-medium">Saldo Inicial:</span>
            <span className={`font-bold text-lg ${finalBalance >= 0 ? "text-green-600" : "text-red-600"}`}>
              R$ {finalBalance.toFixed(2)}
            </span>
          </div>

          <Button onClick={handleFinish} className="w-full bg-black text-white hover:bg-gray-800">
            OK, Sair
          </Button>
        </div>
      </div>
    )
  }

  return null
}
