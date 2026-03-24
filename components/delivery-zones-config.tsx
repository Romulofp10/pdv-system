"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Switch } from "@/components/ui/switch"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { MapPin, Clock, DollarSign, Plus, Edit, Trash2 } from "lucide-react"

interface DeliveryZone {
  id: string
  name: string
  neighborhoods: string[]
  fee: number
  estimatedTime: string
  minOrder?: number
  active: boolean
}

interface DeliveryZonesConfigProps {
  zones: DeliveryZone[]
  onUpdateZones: (zones: DeliveryZone[]) => void
}

export function DeliveryZonesConfig({ zones, onUpdateZones }: DeliveryZonesConfigProps) {
  const [editingZone, setEditingZone] = useState<DeliveryZone | null>(null)
  const [isCreating, setIsCreating] = useState(false)

  const [formData, setFormData] = useState({
    name: "",
    neighborhoods: "",
    fee: "",
    estimatedTime: "",
    minOrder: "",
    active: true,
  })

  const handleEdit = (zone: DeliveryZone) => {
    setEditingZone(zone)
    setFormData({
      name: zone.name,
      neighborhoods: zone.neighborhoods.join(", "),
      fee: zone.fee.toString(),
      estimatedTime: zone.estimatedTime,
      minOrder: zone.minOrder?.toString() || "",
      active: zone.active,
    })
    setIsCreating(false)
  }

  const handleCreate = () => {
    setEditingZone(null)
    setFormData({
      name: "",
      neighborhoods: "",
      fee: "",
      estimatedTime: "",
      minOrder: "",
      active: true,
    })
    setIsCreating(true)
  }

  const handleSave = () => {
    const newZone: DeliveryZone = {
      id: editingZone?.id || `zone-${Date.now()}`,
      name: formData.name,
      neighborhoods: formData.neighborhoods.split(",").map((n) => n.trim().toUpperCase()),
      fee: Number.parseFloat(formData.fee),
      estimatedTime: formData.estimatedTime,
      minOrder: formData.minOrder ? Number.parseFloat(formData.minOrder) : undefined,
      active: formData.active,
    }

    if (editingZone) {
      onUpdateZones(zones.map((z) => (z.id === editingZone.id ? newZone : z)))
    } else {
      onUpdateZones([...zones, newZone])
    }

    setEditingZone(null)
    setIsCreating(false)
  }

  const handleDelete = (zoneId: string) => {
    onUpdateZones(zones.filter((z) => z.id !== zoneId))
  }

  const handleToggleActive = (zoneId: string) => {
    onUpdateZones(zones.map((z) => (z.id === zoneId ? { ...z, active: !z.active } : z)))
  }

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h2 className="text-2xl font-bold">Configuração de Zonas de Entrega</h2>
        <Button onClick={handleCreate} className="bg-blue-600 hover:bg-blue-700">
          <Plus className="w-4 h-4 mr-2" />
          Nova Zona
        </Button>
      </div>

      {/* Form for editing/creating */}
      {(editingZone || isCreating) && (
        <Card>
          <CardHeader>
            <CardTitle>{editingZone ? "Editar Zona" : "Nova Zona"}</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium mb-2">Nome da Zona</label>
                <Input
                  value={formData.name}
                  onChange={(e) => setFormData((prev) => ({ ...prev, name: e.target.value }))}
                  placeholder="Ex: Centro, Zona Norte..."
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-2">Taxa de Entrega (R$)</label>
                <Input
                  type="number"
                  step="0.50"
                  value={formData.fee}
                  onChange={(e) => setFormData((prev) => ({ ...prev, fee: e.target.value }))}
                  placeholder="5.00"
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium mb-2">Bairros (separados por vírgula)</label>
              <Input
                value={formData.neighborhoods}
                onChange={(e) => setFormData((prev) => ({ ...prev, neighborhoods: e.target.value }))}
                placeholder="CENTRO, VILA NOVA, JARDIM AMERICA"
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium mb-2">Tempo Estimado</label>
                <Input
                  value={formData.estimatedTime}
                  onChange={(e) => setFormData((prev) => ({ ...prev, estimatedTime: e.target.value }))}
                  placeholder="20-30 min"
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-2">Pedido Mínimo (R$) - Opcional</label>
                <Input
                  type="number"
                  step="5.00"
                  value={formData.minOrder}
                  onChange={(e) => setFormData((prev) => ({ ...prev, minOrder: e.target.value }))}
                  placeholder="25.00"
                />
              </div>
            </div>

            <div className="flex items-center space-x-2">
              <Switch
                checked={formData.active}
                onCheckedChange={(checked) => setFormData((prev) => ({ ...prev, active: checked }))}
              />
              <label className="text-sm font-medium">Zona ativa</label>
            </div>

            <div className="flex gap-2">
              <Button onClick={handleSave} className="bg-green-600 hover:bg-green-700">
                Salvar
              </Button>
              <Button
                variant="outline"
                onClick={() => {
                  setEditingZone(null)
                  setIsCreating(false)
                }}
              >
                Cancelar
              </Button>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Zones list */}
      <div className="grid gap-4">
        {zones.map((zone) => (
          <Card key={zone.id} className={zone.active ? "" : "opacity-60"}>
            <CardContent className="p-4">
              <div className="flex justify-between items-start">
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-2">
                    <h3 className="font-bold text-lg">{zone.name}</h3>
                    <Badge variant={zone.active ? "default" : "secondary"}>{zone.active ? "Ativa" : "Inativa"}</Badge>
                  </div>

                  <div className="grid grid-cols-2 gap-4 mb-3">
                    <div className="flex items-center gap-2">
                      <DollarSign className="w-4 h-4 text-green-600" />
                      <span className="text-sm">
                        Taxa: <strong>R$ {zone.fee.toFixed(2)}</strong>
                      </span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Clock className="w-4 h-4 text-blue-600" />
                      <span className="text-sm">
                        Tempo: <strong>{zone.estimatedTime}</strong>
                      </span>
                    </div>
                  </div>

                  {zone.minOrder && (
                    <div className="mb-3">
                      <span className="text-sm text-gray-600">
                        Pedido mínimo: <strong>R$ {zone.minOrder.toFixed(2)}</strong>
                      </span>
                    </div>
                  )}

                  <div className="flex items-start gap-2">
                    <MapPin className="w-4 h-4 text-gray-600 mt-0.5" />
                    <div>
                      <span className="text-sm text-gray-600">Bairros:</span>
                      <div className="flex flex-wrap gap-1 mt-1">
                        {zone.neighborhoods.map((neighborhood) => (
                          <Badge key={neighborhood} variant="outline" className="text-xs">
                            {neighborhood}
                          </Badge>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>

                <div className="flex gap-2 ml-4">
                  <Button size="sm" variant="outline" onClick={() => handleToggleActive(zone.id)}>
                    {zone.active ? "Desativar" : "Ativar"}
                  </Button>
                  <Button size="sm" variant="outline" onClick={() => handleEdit(zone)}>
                    <Edit className="w-3 h-3" />
                  </Button>
                  <Button
                    size="sm"
                    variant="outline"
                    onClick={() => handleDelete(zone.id)}
                    className="text-red-600 hover:text-red-700"
                  >
                    <Trash2 className="w-3 h-3" />
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {zones.length === 0 && (
        <div className="text-center py-8 text-gray-500">
          <MapPin className="w-12 h-12 mx-auto mb-4 opacity-50" />
          <p>Nenhuma zona de entrega configurada</p>
          <Button onClick={handleCreate} className="mt-4">
            Criar primeira zona
          </Button>
        </div>
      )}
    </div>
  )
}
