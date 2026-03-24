"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { X, Search, Plus, User, Phone, MapPin, Calculator, Calendar, Clock, Package } from "lucide-react"

interface Customer {
  id: string
  name: string
  phone: string
  address: string
  neighborhood: string
  reference?: string
}

interface DeliveryZone {
  id: string
  name: string
  neighborhoods: string[]
  fee: number
  estimatedTime: string
  minOrder?: number
  active: boolean
}

interface PreOrder {
  id: string
  customer: Customer
  scheduledDate: string
  scheduledTime: string
  items: string[]
  total: number
  status: "agendado" | "confirmado" | "cancelado"
  notes?: string
  createdAt: string
}

interface DeliveryModalProps {
  onClose: () => void
  onStartDelivery: (customer: Customer, deliveryInfo: DeliveryInfo) => void
}

interface DeliveryInfo {
  zone: DeliveryZone
  fee: number
  estimatedTime: string
  freeDelivery: boolean
}

const deliveryZones: DeliveryZone[] = [
  {
    id: "zone-1",
    name: "Centro",
    neighborhoods: ["CENTRO", "VILA NOVA", "JARDIM AMERICA"],
    fee: 3.5,
    estimatedTime: "20-30 min",
    minOrder: 25.0,
    active: true,
  },
  {
    id: "zone-2",
    name: "Zona Norte",
    neighborhoods: ["SÃO JOÃO", "VILA ESPERANÇA", "JARDIM EUROPA"],
    fee: 5.0,
    estimatedTime: "30-40 min",
    minOrder: 30.0,
    active: true,
  },
  {
    id: "zone-3",
    name: "Zona Sul",
    neighborhoods: ["JARDIM SUL", "VILA BELA", "PARQUE INDUSTRIAL"],
    fee: 6.5,
    estimatedTime: "35-45 min",
    minOrder: 35.0,
    active: true,
  },
  {
    id: "zone-4",
    name: "Zona Leste",
    neighborhoods: ["JARDIM LESTE", "VILA PROGRESSO", "DISTRITO INDUSTRIAL"],
    fee: 7.0,
    estimatedTime: "40-50 min",
    minOrder: 40.0,
    active: true,
  },
  {
    id: "zone-5",
    name: "Zona Rural",
    neighborhoods: ["ZONA RURAL", "SITIO NOVO", "CHACARA BELA VISTA"],
    fee: 12.0,
    estimatedTime: "50-60 min",
    minOrder: 50.0,
    active: false,
  },
]

const existingCustomers: Customer[] = [
  {
    id: "1",
    name: "MARIA SILVA",
    phone: "(19) 3548-7987",
    address: "RUA DOIS, 10",
    neighborhood: "SÃO JOÃO",
    reference: "Casa azul, portão branco",
  },
  {
    id: "2",
    name: "JOÃO SANTOS",
    phone: "(19) 9876-5432",
    address: "AV. PRINCIPAL, 250",
    neighborhood: "CENTRO",
    reference: "Prédio comercial, apto 15",
  },
  {
    id: "3",
    name: "ANA COSTA",
    phone: "(19) 1234-5678",
    address: "RUA DAS FLORES, 88",
    neighborhood: "JARDIM EUROPA",
  },
]

const preOrders: PreOrder[] = [
  {
    id: "pre-001",
    customer: existingCustomers[0],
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
    customer: existingCustomers[1],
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
    customer: existingCustomers[2],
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

export function DeliveryModal({ onClose, onStartDelivery }: DeliveryModalProps) {
  const [activeTab, setActiveTab] = useState<"delivery" | "preorders">("delivery")
  const [step, setStep] = useState<"select" | "new" | "confirm">("select")
  const [searchTerm, setSearchTerm] = useState("")
  const [selectedCustomer, setSelectedCustomer] = useState<Customer | null>(null)
  const [deliveryInfo, setDeliveryInfo] = useState<DeliveryInfo | null>(null)

  // New customer form
  const [newCustomer, setNewCustomer] = useState({
    name: "",
    phone: "",
    address: "",
    neighborhood: "",
    reference: "",
  })

  const filteredCustomers = existingCustomers.filter(
    (customer) => customer.name.toLowerCase().includes(searchTerm.toLowerCase()) || customer.phone.includes(searchTerm),
  )

  const calculateDeliveryInfo = (neighborhood: string): DeliveryInfo | null => {
    const zone = deliveryZones.find(
      (z) => z.active && z.neighborhoods.some((n) => n.toLowerCase() === neighborhood.toLowerCase()),
    )

    if (!zone) {
      return null
    }

    return {
      zone,
      fee: zone.fee,
      estimatedTime: zone.estimatedTime,
      freeDelivery: false,
    }
  }

  const handleSelectCustomer = (customer: Customer) => {
    setSelectedCustomer(customer)
    const info = calculateDeliveryInfo(customer.neighborhood)
    setDeliveryInfo(info)
    if (info) {
      setStep("confirm")
    }
  }

  const handleCreateNewCustomer = () => {
    if (newCustomer.name && newCustomer.phone && newCustomer.address && newCustomer.neighborhood) {
      const customer: Customer = {
        id: Date.now().toString(),
        ...newCustomer,
      }
      setSelectedCustomer(customer)
      const info = calculateDeliveryInfo(newCustomer.neighborhood)
      setDeliveryInfo(info)
      if (info) {
        setStep("confirm")
      }
    }
  }

  const handleConfirmDelivery = () => {
    if (selectedCustomer && deliveryInfo) {
      onStartDelivery(selectedCustomer, deliveryInfo)
    }
  }

  const getAvailableNeighborhoods = () => {
    return deliveryZones
      .filter((zone) => zone.active)
      .flatMap((zone) => zone.neighborhoods)
      .sort()
  }

  const handlePreOrderAction = (preOrder: PreOrder, action: "start" | "edit" | "cancel") => {
    switch (action) {
      case "start":
        // Start delivery for pre-order
        const info = calculateDeliveryInfo(preOrder.customer.neighborhood)
        if (info) {
          onStartDelivery(preOrder.customer, info)
        }
        break
      case "edit":
        // Edit pre-order logic
        console.log("Edit pre-order:", preOrder.id)
        break
      case "cancel":
        // Cancel pre-order logic
        console.log("Cancel pre-order:", preOrder.id)
        break
    }
  }

  if (step === "confirm" && activeTab === "delivery") {
    return (
      <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
        <div className="bg-white rounded-lg p-6 w-full max-w-md">
          <div className="flex justify-between items-center mb-4">
            <h2 className="text-xl font-bold">Confirmar Delivery</h2>
            <Button variant="ghost" size="sm" onClick={onClose}>
              <X className="w-4 h-4" />
            </Button>
          </div>

          {selectedCustomer && deliveryInfo && (
            <div className="space-y-4">
              <div className="bg-blue-50 p-4 rounded-lg">
                <div className="flex items-center gap-2 mb-2">
                  <User className="w-4 h-4 text-blue-600" />
                  <span className="font-medium">Cliente</span>
                </div>
                <div className="font-bold">{selectedCustomer.name}</div>
                <div className="text-sm text-gray-600">{selectedCustomer.phone}</div>
                <div className="text-sm text-gray-600">
                  {selectedCustomer.address}, {selectedCustomer.neighborhood}
                </div>
                {selectedCustomer.reference && (
                  <div className="text-xs text-gray-500 mt-1">Ref: {selectedCustomer.reference}</div>
                )}
              </div>

              <div className="bg-green-50 p-4 rounded-lg">
                <div className="flex items-center gap-2 mb-2">
                  <MapPin className="w-4 h-4 text-green-600" />
                  <span className="font-medium">Informações de Entrega</span>
                </div>
                <div className="space-y-2">
                  <div className="flex justify-between">
                    <span>Zona:</span>
                    <span className="font-medium">{deliveryInfo.zone.name}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Taxa de entrega:</span>
                    <span className="font-bold text-green-600">R$ {deliveryInfo.fee.toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Tempo estimado:</span>
                    <span className="font-medium">{deliveryInfo.estimatedTime}</span>
                  </div>
                  {deliveryInfo.zone.minOrder && (
                    <div className="flex justify-between">
                      <span>Pedido mínimo:</span>
                      <span className="font-medium">R$ {deliveryInfo.zone.minOrder.toFixed(2)}</span>
                    </div>
                  )}
                </div>
              </div>

              <div className="flex gap-3">
                <Button variant="outline" onClick={() => setStep("select")} className="flex-1">
                  Voltar
                </Button>
                <Button onClick={handleConfirmDelivery} className="flex-1 bg-green-600 hover:bg-green-700 text-white">
                  Iniciar Pedido
                </Button>
              </div>
            </div>
          )}
        </div>
      </div>
    )
  }

  if (step === "new" && activeTab === "delivery") {
    return (
      <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
        <div className="bg-white rounded-lg p-6 w-full max-w-md max-h-[90vh] overflow-y-auto">
          <div className="flex justify-between items-center mb-4">
            <h2 className="text-xl font-bold">Novo Cliente - Delivery</h2>
            <Button variant="ghost" size="sm" onClick={onClose}>
              <X className="w-4 h-4" />
            </Button>
          </div>

          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium mb-2">
                <User className="w-4 h-4 inline mr-1" />
                Nome Completo *
              </label>
              <Input
                value={newCustomer.name}
                onChange={(e) => setNewCustomer((prev) => ({ ...prev, name: e.target.value }))}
                placeholder="Digite o nome do cliente"
              />
            </div>

            <div>
              <label className="block text-sm font-medium mb-2">
                <Phone className="w-4 h-4 inline mr-1" />
                Telefone *
              </label>
              <Input
                value={newCustomer.phone}
                onChange={(e) => setNewCustomer((prev) => ({ ...prev, phone: e.target.value }))}
                placeholder="(19) 99999-9999"
              />
            </div>

            <div>
              <label className="block text-sm font-medium mb-2">
                <MapPin className="w-4 h-4 inline mr-1" />
                Endereço *
              </label>
              <Input
                value={newCustomer.address}
                onChange={(e) => setNewCustomer((prev) => ({ ...prev, address: e.target.value }))}
                placeholder="Rua, número"
              />
            </div>

            <div>
              <label className="block text-sm font-medium mb-2">Bairro *</label>
              <Select
                value={newCustomer.neighborhood}
                onValueChange={(value) => setNewCustomer((prev) => ({ ...prev, neighborhood: value }))}
              >
                <SelectTrigger>
                  <SelectValue placeholder="Selecione o bairro" />
                </SelectTrigger>
                <SelectContent>
                  {getAvailableNeighborhoods().map((neighborhood) => (
                    <SelectItem key={neighborhood} value={neighborhood}>
                      {neighborhood}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div>
              <label className="block text-sm font-medium mb-2">Ponto de Referência</label>
              <Textarea
                value={newCustomer.reference}
                onChange={(e) => setNewCustomer((prev) => ({ ...prev, reference: e.target.value }))}
                placeholder="Ex: Casa azul, portão branco..."
                rows={2}
              />
            </div>
          </div>

          <div className="flex gap-3 mt-6">
            <Button variant="outline" onClick={() => setStep("select")} className="flex-1">
              Voltar
            </Button>
            <Button
              onClick={handleCreateNewCustomer}
              disabled={!newCustomer.name || !newCustomer.phone || !newCustomer.address || !newCustomer.neighborhood}
              className="flex-1 bg-green-600 hover:bg-green-700 text-white"
            >
              Criar e Continuar
            </Button>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <div className="bg-white rounded-lg w-full max-w-2xl max-h-[90vh] overflow-hidden flex flex-col m-4">
        {/* Header with Tabs */}
        <div className="border-b">
          <div className="flex justify-between items-center p-4">
            <h2 className="text-xl font-bold">Delivery & Encomendas</h2>
            <Button variant="ghost" size="sm" onClick={onClose}>
              <X className="w-4 h-4" />
            </Button>
          </div>

          {/* Tabs */}
          <div className="flex">
            <button
              onClick={() => setActiveTab("delivery")}
              className={`flex-1 py-3 px-4 font-medium border-b-2 transition-colors ${
                activeTab === "delivery"
                  ? "border-blue-500 text-blue-600 bg-blue-50"
                  : "border-transparent text-gray-600 hover:text-gray-800"
              }`}
            >
              <div className="flex items-center justify-center gap-2">
                <MapPin className="w-4 h-4" />
                Novo Delivery
              </div>
            </button>
            <button
              onClick={() => setActiveTab("preorders")}
              className={`flex-1 py-3 px-4 font-medium border-b-2 transition-colors ${
                activeTab === "preorders"
                  ? "border-purple-500 text-purple-600 bg-purple-50"
                  : "border-transparent text-gray-600 hover:text-gray-800"
              }`}
            >
              <div className="flex items-center justify-center gap-2">
                <Package className="w-4 h-4" />
                Encomendas ({preOrders.length})
              </div>
            </button>
          </div>
        </div>

        {/* Content */}
        <div className="flex-1 overflow-y-auto">
          {activeTab === "delivery" && (
            <div className="p-4 space-y-4">
              {/* Delivery zones info */}
              <div className="bg-blue-50 p-3 rounded-lg">
                <div className="text-sm font-medium mb-2">
                  <MapPin className="w-4 h-4 inline mr-1" />
                  Zonas de Entrega Ativas
                </div>
                <div className="space-y-1 text-xs">
                  {deliveryZones
                    .filter((z) => z.active)
                    .map((zone) => (
                      <div key={zone.id} className="flex justify-between">
                        <span>{zone.name}:</span>
                        <span className="font-medium">
                          R$ {zone.fee.toFixed(2)} ({zone.estimatedTime})
                        </span>
                      </div>
                    ))}
                </div>
              </div>

              {/* Search */}
              <div className="relative">
                <Search className="w-4 h-4 absolute left-3 top-3 text-gray-400" />
                <Input
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  placeholder="Buscar por nome ou telefone..."
                  className="pl-10"
                />
              </div>

              {/* New Customer Button */}
              <Button onClick={() => setStep("new")} className="w-full bg-blue-600 hover:bg-blue-700 text-white">
                <Plus className="w-4 h-4 mr-2" />
                Cadastrar Novo Cliente
              </Button>

              {/* Customer List */}
              <div className="space-y-2 max-h-60 overflow-y-auto">
                <h3 className="font-medium text-sm text-gray-600 mb-2">Clientes Cadastrados:</h3>
                {filteredCustomers.map((customer) => {
                  const deliveryInfo = calculateDeliveryInfo(customer.neighborhood)
                  return (
                    <div
                      key={customer.id}
                      onClick={() => handleSelectCustomer(customer)}
                      className="p-3 border rounded-lg cursor-pointer transition-colors hover:bg-gray-50"
                    >
                      <div className="font-medium">{customer.name}</div>
                      <div className="text-sm text-gray-600">{customer.phone}</div>
                      <div className="text-sm text-gray-500">
                        {customer.address}, {customer.neighborhood}
                      </div>
                      {deliveryInfo ? (
                        <div className="text-xs text-green-600 mt-1 flex items-center gap-2">
                          <Calculator className="w-3 h-3" />
                          Taxa: R$ {deliveryInfo.fee.toFixed(2)} • {deliveryInfo.estimatedTime}
                        </div>
                      ) : (
                        <div className="text-xs text-red-600 mt-1">Região não atendida</div>
                      )}
                    </div>
                  )
                })}
              </div>
            </div>
          )}

          {activeTab === "preorders" && (
            <div className="p-4 space-y-4">
              <div className="bg-purple-50 p-3 rounded-lg">
                <div className="text-sm font-medium mb-2">
                  <Package className="w-4 h-4 inline mr-1" />
                  Pedidos Encomendados
                </div>
                <div className="text-xs text-purple-700">Gerencie pedidos agendados para entrega futura</div>
              </div>

              {preOrders.map((preOrder) => (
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
                      className={`px-2 py-1 rounded-full text-white text-xs font-medium ${
                        statusColors[preOrder.status]
                      }`}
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
                      Editar
                    </Button>
                    <Button
                      size="sm"
                      variant="outline"
                      onClick={() => handlePreOrderAction(preOrder, "cancel")}
                      className="text-red-600 hover:text-red-700"
                      disabled={preOrder.status === "cancelado"}
                    >
                      Cancelar
                    </Button>
                  </div>

                  {/* Created info */}
                  <div className="text-xs text-gray-400 pt-2 border-t">Criado em: {preOrder.createdAt}</div>
                </div>
              ))}

              {preOrders.length === 0 && (
                <div className="text-center py-8 text-gray-500">
                  <Package className="w-12 h-12 mx-auto mb-4 opacity-50" />
                  <p>Nenhuma encomenda encontrada</p>
                </div>
              )}
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="p-4 border-t bg-gray-50">
          <Button onClick={onClose} variant="outline" className="w-full bg-transparent">
            Fechar
          </Button>
        </div>
      </div>
    </div>
  )
}
