"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Calendar, Clock, Package, Plus, Edit, X } from "lucide-react"

interface PreOrder {
  id: string
  customer: {
    name: string
    phone: string
    address: string
    neighborhood: string
  }
  scheduledDate: string
  scheduledTime: string
  items: string[]
  total: number
  status: "agendado" | "confirmado" | "cancelado"
  notes?: string
  createdAt: string
}

const preOrders: PreOrder[] = [
  {
    id: "pre-001",
    customer: {
      name: "MARIA SILVA",
      phone: "(19) 3548-7987",
      address: "RUA DOIS, 10",
      neighborhood: "SÃO JOÃO",
    },
    scheduledDate: "25/05/2023",
    scheduledTime: "19:00",
    items: ["2x Pizza Margherita", "1x Refrigerante 2L", "1x Batata Frita"],
    total: 85.5,
    status: "agendado",
    notes: "Aniversário da filha, entregar pontualmente",
    createdAt: "22/05/2023 14:30",
  },
  {
    id: "pre-002",
    customer: {
      name: "JOÃO SANTOS",
      phone: "(19) 9876-5432",
      address: "AV. PRINCIPAL, 250",
      neighborhood: "CENTRO",
    },
    scheduledDate: "24/05/2023",
    scheduledTime: "12:30",
    items: ["1x Hambúrguer Especial", "1x Batata Frita", "1x Suco Natural"],
    total: 42.0,
    status: "confirmado",
    notes: "Almoço de trabalho",
    createdAt: "23/05/2023 09:15",
  },
  {
    id: "pre-003",
    customer: {
      name: "ANA COSTA",
      phone: "(19) 1234-5678",
      address: "RUA DAS FLORES, 88",
      neighborhood: "JARDIM EUROPA",
    },
    scheduledDate: "26/05/2023",
    scheduledTime: "20:30",
    items: ["1x Salada Completa", "1x Água", "1x Sobremesa"],
    total: 35.5,
    status: "agendado",
    createdAt: "22/05/2023 16:45",
  },
]

const statusColors = {
  agendado: "bg-yellow-500",
  confirmado: "bg-green-500",
  cancelado: "bg-red-500",
}

export function PreOrdersManagement() {
  const [statusFilter, setStatusFilter] = useState<string>("todos")

  const filteredOrders =
    statusFilter === "todos" ? preOrders : preOrders.filter((order) => order.status === statusFilter)

  const handlePreOrderAction = (preOrder: PreOrder, action: "start" | "edit" | "cancel") => {
    switch (action) {
      case "start":
        console.log("Iniciar pedido:", preOrder.id)
        break
      case "edit":
        console.log("Editar encomenda:", preOrder.id)
        break
      case "cancel":
        console.log("Cancelar encomenda:", preOrder.id)
        break
    }
  }

  return (
    <div className="bg-white rounded-lg p-6">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:justify-between md:items-center mb-6 gap-4">
        <h2 className="text-xl font-bold">Gestão de Encomendas</h2>
        <Button className="bg-purple-600 text-white hover:bg-purple-700 px-6 py-3 w-full md:w-auto">
          <Plus className="w-4 h-4 mr-2" />
          Nova Encomenda
        </Button>
      </div>

      {/* Status Filter */}
      <div className="mb-6">
        <div className="flex flex-wrap gap-2">
          <Button
            size="sm"
            onClick={() => setStatusFilter("todos")}
            variant={statusFilter === "todos" ? "default" : "outline"}
            className={statusFilter === "todos" ? "bg-purple-600 text-white" : "bg-transparent"}
          >
            Todos ({preOrders.length})
          </Button>
          <Button
            size="sm"
            onClick={() => setStatusFilter("agendado")}
            variant={statusFilter === "agendado" ? "default" : "outline"}
            className={statusFilter === "agendado" ? "bg-yellow-500 text-white" : "bg-transparent"}
          >
            Agendados ({preOrders.filter((o) => o.status === "agendado").length})
          </Button>
          <Button
            size="sm"
            onClick={() => setStatusFilter("confirmado")}
            variant={statusFilter === "confirmado" ? "default" : "outline"}
            className={statusFilter === "confirmado" ? "bg-green-500 text-white" : "bg-transparent"}
          >
            Confirmados ({preOrders.filter((o) => o.status === "confirmado").length})
          </Button>
          <Button
            size="sm"
            onClick={() => setStatusFilter("cancelado")}
            variant={statusFilter === "cancelado" ? "default" : "outline"}
            className={statusFilter === "cancelado" ? "bg-red-500 text-white" : "bg-transparent"}
          >
            Cancelados ({preOrders.filter((o) => o.status === "cancelado").length})
          </Button>
        </div>
      </div>

      {/* Orders List */}
      <div className="space-y-4">
        {filteredOrders.map((preOrder) => (
          <div key={preOrder.id} className="border rounded-lg p-4 space-y-3">
            {/* Header */}
            <div className="flex justify-between items-start">
              <div>
                <div className="font-bold text-lg">{preOrder.customer.name}</div>
                <div className="text-sm text-gray-600">{preOrder.customer.phone}</div>
                <div className="text-sm text-gray-500">
                  {preOrder.customer.address}, {preOrder.customer.neighborhood}
                </div>
              </div>
              <span
                className={`px-2 py-1 rounded-full text-white text-xs font-medium ${statusColors[preOrder.status]}`}
              >
                {preOrder.status.toUpperCase()}
              </span>
            </div>

            {/* Schedule Info */}
            <div className="bg-gray-50 p-3 rounded-lg">
              <div className="flex items-center gap-4 text-sm">
                <div className="flex items-center gap-1">
                  <Calendar className="w-4 h-4 text-blue-600" />
                  <span className="font-medium">{preOrder.scheduledDate}</span>
                </div>
                <div className="flex items-center gap-1">
                  <Clock className="w-4 h-4 text-green-600" />
                  <span className="font-medium">{preOrder.scheduledTime}</span>
                </div>
                <div className="ml-auto font-bold text-green-600">R$ {preOrder.total.toFixed(2)}</div>
              </div>
            </div>

            {/* Items */}
            <div>
              <div className="text-sm font-medium mb-2">Itens:</div>
              <div className="text-sm text-gray-600">
                {preOrder.items.map((item, index) => (
                  <div key={index}>• {item}</div>
                ))}
              </div>
            </div>

            {/* Notes */}
            {preOrder.notes && (
              <div className="bg-yellow-50 p-2 rounded border border-yellow-200">
                <div className="text-xs font-medium text-yellow-800 mb-1">Observações:</div>
                <div className="text-sm text-yellow-700">{preOrder.notes}</div>
              </div>
            )}

            {/* Actions */}
            <div className="flex gap-2 pt-2 border-t">
              <Button
                size="sm"
                onClick={() => handlePreOrderAction(preOrder, "start")}
                className="bg-green-600 hover:bg-green-700 text-white"
                disabled={preOrder.status === "cancelado"}
              >
                Iniciar Pedido
              </Button>
              <Button
                size="sm"
                variant="outline"
                onClick={() => handlePreOrderAction(preOrder, "edit")}
                disabled={preOrder.status === "cancelado"}
              >
                <Edit className="w-3 h-3 mr-1" />
                Editar
              </Button>
              <Button
                size="sm"
                variant="outline"
                onClick={() => handlePreOrderAction(preOrder, "cancel")}
                className="text-red-600 hover:text-red-700"
                disabled={preOrder.status === "cancelado"}
              >
                <X className="w-3 h-3 mr-1" />
                Cancelar
              </Button>
            </div>

            {/* Created info */}
            <div className="text-xs text-gray-400 pt-2 border-t">Criado em: {preOrder.createdAt}</div>
          </div>
        ))}
      </div>

      {/* No orders message */}
      {filteredOrders.length === 0 && (
        <div className="text-center py-8 text-gray-500">
          <Package className="w-12 h-12 mx-auto mb-4 opacity-50" />
          <div className="text-lg font-medium mb-2">Nenhuma encomenda encontrada</div>
          <div className="text-sm">
            {statusFilter === "todos"
              ? "Não há encomendas no momento"
              : `Não há encomendas com status "${statusFilter}"`}
          </div>
        </div>
      )}
    </div>
  )
}
