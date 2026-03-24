"use client"

import { Button } from "@/components/ui/button"
import { X, Clock, ChefHat, CheckCircle, Truck, Flag } from "lucide-react"

interface Order {
  id: number
  client: string
  total: number
  status: "iniciado" | "producao" | "pronto" | "entrega" | "finalizado"
}

interface OrderStatusModalProps {
  order: Order
  onClose: () => void
  onStatusChange: (orderId: number, status: Order["status"]) => void
}

const statusOptions = [
  {
    key: "iniciado" as const,
    label: "Pedido Iniciado",
    sublabel: "22/05 09:30",
    color: "bg-gray-500",
    icon: Clock,
  },
  {
    key: "producao" as const,
    label: "Produção/Cozinha",
    sublabel: "22/05 09:32",
    color: "bg-yellow-500",
    icon: ChefHat,
  },
  {
    key: "pronto" as const,
    label: "Pronto/Retirar",
    sublabel: "(Aguardando)",
    color: "bg-green-500",
    icon: CheckCircle,
  },
  {
    key: "entrega" as const,
    label: "Saiu p/ Entrega",
    sublabel: "(Aguardando)",
    color: "bg-orange-500",
    icon: Truck,
  },
  {
    key: "finalizado" as const,
    label: "Pedido Finalizado",
    sublabel: "(Aguardando)",
    color: "bg-blue-500",
    icon: Flag,
  },
]

export function OrderStatusModal({ order, onClose, onStatusChange }: OrderStatusModalProps) {
  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <div className="bg-white rounded-lg p-6 w-96">
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-xl font-bold">Selecionar Status - Pedido #{order.id}</h2>
          <Button variant="ghost" size="sm" onClick={onClose}>
            <X className="w-4 h-4" />
          </Button>
        </div>

        <div className="mb-4 text-sm text-gray-600">
          <p>
            <strong>Cliente:</strong> {order.client}
          </p>
          <p>
            <strong>Total:</strong> R$ {order.total.toFixed(2)}
          </p>
        </div>

        <div className="grid grid-cols-2 gap-3 mb-6">
          {statusOptions.map((status) => {
            const Icon = status.icon
            return (
              <Button
                key={status.key}
                onClick={() => onStatusChange(order.id, status.key)}
                className={`${status.color} hover:opacity-90 text-white h-20 flex flex-col justify-center p-3`}
              >
                <Icon className="w-5 h-5 mb-1" />
                <div className="text-sm font-medium">{status.label}</div>
                <div className="text-xs opacity-90">{status.sublabel}</div>
              </Button>
            )
          })}
        </div>

        <Button variant="outline" onClick={onClose} className="w-full bg-transparent">
          Cancelar
        </Button>
      </div>
    </div>
  )
}
