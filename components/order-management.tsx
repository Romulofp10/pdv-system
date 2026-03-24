"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Plus, Edit, Printer, Truck, Filter } from "lucide-react"
import { OrderStatusModal } from "@/components/order-status-modal"
import { DeliveryModal } from "@/components/delivery-modal"

interface Order {
  id: number
  openTime: string
  duration: string
  client: string
  status: "iniciado" | "producao" | "pronto" | "entrega" | "finalizado"
  statusTime: string
  delivery: string
  total: number
  phone?: string
  address?: string
  paymentMethod?: string
  change?: number
}

interface OrderManagementProps {
  onNewDelivery?: (customer: any) => void
}

const orders: Order[] = [
  {
    id: 12,
    openTime: "22/05/2023 09:30",
    duration: "05 min.",
    client: "MARIA",
    phone: "(19) 3548-7987",
    address: "RUA DOIS, 10 SÃO JOÃO",
    status: "producao",
    statusTime: "22/05 09:33",
    delivery: "Entregar no endereço RUA DOIS, 10 SÃO JOÃO",
    total: 46.6,
    paymentMethod: "Dinheiro",
    change: 0,
  },
  {
    id: 13,
    openTime: "22/05/2023 10:15",
    duration: "12 min.",
    client: "Mesa 02",
    status: "iniciado",
    statusTime: "22/05 10:15",
    delivery: "Balcão",
    total: 32.5,
    paymentMethod: "Cartão",
  },
  {
    id: 14,
    openTime: "22/05/2023 11:20",
    duration: "08 min.",
    client: "JOÃO SANTOS",
    phone: "(19) 9876-5432",
    address: "AV. PRINCIPAL, 250 CENTRO",
    status: "pronto",
    statusTime: "22/05 11:28",
    delivery: "Entregar no endereço AV. PRINCIPAL, 250 CENTRO",
    total: 78.9,
    paymentMethod: "PIX",
  },
  {
    id: 15,
    openTime: "22/05/2023 12:00",
    duration: "25 min.",
    client: "ANA COSTA",
    phone: "(19) 1234-5678",
    address: "RUA DAS FLORES, 88 JARDIM EUROPA",
    status: "entrega",
    statusTime: "22/05 12:25",
    delivery: "Entregar no endereço RUA DAS FLORES, 88 JARDIM EUROPA",
    total: 95.4,
    paymentMethod: "Cartão",
  },
  {
    id: 16,
    openTime: "22/05/2023 08:45",
    duration: "45 min.",
    client: "Mesa 05",
    status: "finalizado",
    statusTime: "22/05 09:30",
    delivery: "Balcão",
    total: 156.8,
    paymentMethod: "Dinheiro",
  },
]

const statusConfig = {
  iniciado: { label: "Pedido Iniciado", color: "bg-gray-500", count: 0 },
  producao: { label: "Produção/Cozinha", color: "bg-yellow-500", count: 0 },
  pronto: { label: "Pronto/Retirar", color: "bg-green-500", count: 0 },
  entrega: { label: "Saiu p/ Entrega", color: "bg-orange-500", count: 0 },
  finalizado: { label: "Pedido Finalizado", color: "bg-blue-500", count: 0 },
}

export function OrderManagement({ onNewDelivery }: OrderManagementProps) {
  const [selectedOrder, setSelectedOrder] = useState<Order | null>(null)
  const [showStatusModal, setShowStatusModal] = useState(false)
  const [showDeliveryModal, setShowDeliveryModal] = useState(false)
  const [isMobile, setIsMobile] = useState(false)
  const [statusFilter, setStatusFilter] = useState<string>("todos")

  // Calculate status counts
  const statusCounts = orders.reduce(
    (acc, order) => {
      acc[order.status] = (acc[order.status] || 0) + 1
      return acc
    },
    {} as Record<string, number>,
  )

  // Update status config with counts
  Object.keys(statusConfig).forEach((status) => {
    statusConfig[status as keyof typeof statusConfig].count = statusCounts[status] || 0
  })

  // Filter orders by status
  const filteredOrders = statusFilter === "todos" ? orders : orders.filter((order) => order.status === statusFilter)

  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 768)
    }
    checkMobile()
    window.addEventListener("resize", checkMobile)
    return () => window.removeEventListener("resize", checkMobile)
  }, [])

  const handleStatusChange = (orderId: number, newStatus: Order["status"]) => {
    // Update order status logic here
    setShowStatusModal(false)
    setSelectedOrder(null)
  }

  const handleNewDelivery = (customer: any) => {
    setShowDeliveryModal(false)
    if (onNewDelivery) {
      onNewDelivery(customer)
    }
  }

  const isDeliveryOrder = (order: Order) => {
    return order.phone && order.address
  }

  return (
    <>
      <div className="bg-white rounded-lg p-6">
        {/* Header com botão na mesma linha no desktop */}
        <div className="flex flex-col md:flex-row md:justify-between md:items-center mb-6 gap-4">
          <h2 className="text-xl font-bold">Gestão de Pedidos</h2>
          <Button
            onClick={() => setShowDeliveryModal(true)}
            className="bg-black text-white hover:bg-gray-800 px-6 py-3 w-full md:w-auto"
          >
            <Plus className="w-4 h-4 mr-2" />
            Novo Delivery
          </Button>
        </div>

        {/* Status Filter Buttons */}
        <div className="mb-6">
          <div className="flex items-center gap-2 mb-3">
            <Filter className="w-4 h-4 text-gray-600" />
            <span className="text-sm font-medium text-gray-600">Filtrar por status:</span>
          </div>
          <div className="flex flex-wrap gap-2">
            <Button
              size="sm"
              onClick={() => setStatusFilter("todos")}
              variant={statusFilter === "todos" ? "default" : "outline"}
              className={statusFilter === "todos" ? "bg-black text-white" : "bg-transparent"}
            >
              Todos ({orders.length})
            </Button>
            {Object.entries(statusConfig).map(([status, config]) => (
              <Button
                key={status}
                size="sm"
                onClick={() => setStatusFilter(status)}
                variant={statusFilter === status ? "default" : "outline"}
                className={
                  statusFilter === status
                    ? `${config.color} text-white hover:opacity-90`
                    : "bg-transparent hover:bg-gray-50"
                }
              >
                {config.label} ({config.count})
              </Button>
            ))}
          </div>
        </div>

        {/* Desktop Table */}
        {!isMobile && (
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b bg-gray-50">
                  <th className="text-left py-3 px-2 font-medium">Pedido</th>
                  <th className="text-left py-3 px-2 font-medium">Data Abertura</th>
                  <th className="text-left py-3 px-2 font-medium">Duração</th>
                  <th className="text-left py-3 px-2 font-medium">Cliente</th>
                  <th className="text-left py-3 px-2 font-medium">Status</th>
                  <th className="text-left py-3 px-2 font-medium">Data Status</th>
                  <th className="text-left py-3 px-2 font-medium">Entrega</th>
                  <th className="text-left py-3 px-2 font-medium">Total</th>
                  <th className="text-left py-3 px-2 font-medium">Ações</th>
                </tr>
              </thead>
              <tbody>
                {filteredOrders.map((order) => (
                  <tr key={order.id} className="border-b hover:bg-gray-50">
                    <td className="py-3 px-2 font-bold text-lg">{order.id}</td>
                    <td className="py-3 px-2 text-xs">
                      <div>{order.openTime.split(" ")[0]}</div>
                      <div>{order.openTime.split(" ")[1]}</div>
                    </td>
                    <td className="py-3 px-2 text-xs">{order.duration}</td>
                    <td className="py-3 px-2">
                      <div className="font-medium text-sm">{order.client}</div>
                      {order.phone && <div className="text-xs text-gray-500">{order.phone}</div>}
                    </td>
                    <td className="py-3 px-2">
                      <span
                        className={`px-2 py-1 rounded-full text-white text-xs font-medium ${statusConfig[order.status].color}`}
                      >
                        {statusConfig[order.status].label}
                      </span>
                    </td>
                    <td className="py-3 px-2 text-xs">
                      <div>{order.statusTime.split(" ")[0]}</div>
                      <div>{order.statusTime.split(" ")[1]}</div>
                    </td>
                    <td className="py-3 px-2">
                      <div className="text-xs max-w-32 truncate">{order.delivery}</div>
                    </td>
                    <td className="py-3 px-2 font-bold text-green-600">R$ {order.total.toFixed(2)}</td>
                    <td className="py-3 px-2">
                      <div className="flex gap-1">
                        <Button
                          size="sm"
                          variant="outline"
                          onClick={() => {
                            setSelectedOrder(order)
                            setShowStatusModal(true)
                          }}
                          className="w-8 h-8 p-0"
                        >
                          <Edit className="w-3 h-3" />
                        </Button>
                        <Button size="sm" variant="outline" className="w-8 h-8 p-0 bg-transparent">
                          <Printer className="w-3 h-3" />
                        </Button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {/* Mobile Cards */}
        {isMobile && (
          <div className="space-y-4">
            {filteredOrders.map((order) => (
              <div key={order.id} className="bg-blue-100 border border-blue-200 rounded-lg p-4">
                <div className="flex justify-between items-start mb-3">
                  <div>
                    <div className="text-blue-700 font-bold text-lg">Imprimir</div>
                    <div className="text-blue-600 text-sm">Cód. Pedido: wm{order.id}-D</div>
                  </div>
                  <Button size="sm" variant="outline" className="bg-white">
                    <Printer className="w-4 h-4" />
                  </Button>
                </div>

                <div className="space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span className="text-blue-700 font-medium">Origem:</span>
                    <div className="flex items-center gap-1">
                      {isDeliveryOrder(order) ? (
                        <>
                          <Truck className="w-4 h-4 text-green-600" />
                          <span className="text-green-600">WhatsMenu</span>
                        </>
                      ) : (
                        <span>Balcão</span>
                      )}
                    </div>
                  </div>

                  <div className="flex justify-between">
                    <span className="text-blue-700 font-medium">Nome:</span>
                    <span>{order.client}</span>
                  </div>

                  {order.phone && (
                    <div className="flex justify-between">
                      <span className="text-blue-700 font-medium">Telefone:</span>
                      <span>{order.phone}</span>
                    </div>
                  )}

                  <div className="flex justify-between">
                    <span className="text-blue-700 font-medium">Pagamento:</span>
                    <span>{order.paymentMethod || "Não informado"}</span>
                  </div>

                  <div className="flex justify-between">
                    <span className="text-blue-700 font-medium">Troco Para:</span>
                    <span>R$ {order.change?.toFixed(2) || "0,00"}</span>
                  </div>

                  <div className="flex justify-between">
                    <span className="text-blue-700 font-medium">Troco:</span>
                    <span>R$ {((order.change || 0) - order.total).toFixed(2)}</span>
                  </div>

                  <div className="flex justify-between items-center pt-2 border-t border-blue-200">
                    <span className="text-blue-700 font-medium">Status:</span>
                    <span
                      className={`px-2 py-1 rounded-full text-white text-xs font-medium ${statusConfig[order.status].color}`}
                    >
                      {statusConfig[order.status].label}
                    </span>
                  </div>

                  <div className="flex justify-between items-center">
                    <span className="text-blue-700 font-medium">Total:</span>
                    <span className="font-bold text-green-600 text-lg">R$ {order.total.toFixed(2)}</span>
                  </div>
                </div>

                <div className="flex gap-2 mt-4">
                  <Button
                    size="sm"
                    variant="outline"
                    onClick={() => {
                      setSelectedOrder(order)
                      setShowStatusModal(true)
                    }}
                    className="flex-1 bg-white"
                  >
                    <Edit className="w-3 h-3 mr-1" />
                    Editar
                  </Button>
                  <Button size="sm" variant="outline" className="flex-1 bg-white">
                    <Printer className="w-3 h-3 mr-1" />
                    Imprimir
                  </Button>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* No orders message */}
        {filteredOrders.length === 0 && (
          <div className="text-center py-8 text-gray-500">
            <div className="text-lg font-medium mb-2">Nenhum pedido encontrado</div>
            <div className="text-sm">
              {statusFilter === "todos"
                ? "Não há pedidos no momento"
                : `Não há pedidos com status "${statusConfig[statusFilter as keyof typeof statusConfig]?.label}"`}
            </div>
          </div>
        )}
      </div>

      {showStatusModal && selectedOrder && (
        <OrderStatusModal
          order={selectedOrder}
          onClose={() => {
            setShowStatusModal(false)
            setSelectedOrder(null)
          }}
          onStatusChange={handleStatusChange}
        />
      )}

      {showDeliveryModal && (
        <DeliveryModal onClose={() => setShowDeliveryModal(false)} onStartDelivery={handleNewDelivery} />
      )}
    </>
  )
}
