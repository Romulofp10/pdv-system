"use client"

import { Button } from "@/components/ui/button"
import { X } from "lucide-react"
import type { CartItem } from "@/app/page"

interface ItemDetailsModalProps {
  item: CartItem
  onClose: () => void
}

export function ItemDetailsModal({ item, onClose }: ItemDetailsModalProps) {
  const hasComplements = item.name.includes("(")

  const getProductName = () => {
    if (hasComplements) {
      return item.name.split(" (")[0]
    }
    return item.name
  }

  const getComplements = () => {
    if (hasComplements) {
      const complementsText = item.name.match(/$$(.*)$$/)?.[1]
      return complementsText?.split(" | ") || []
    }
    return []
  }

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <div className="bg-white rounded-lg w-full max-w-md m-4">
        {/* Header */}
        <div className="flex items-center justify-between p-4 border-b">
          <h2 className="text-xl font-bold">Detalhes do Item</h2>
          <Button variant="ghost" size="sm" onClick={onClose}>
            <X className="w-4 h-4" />
          </Button>
        </div>

        {/* Content */}
        <div className="p-4 space-y-4">
          <div>
            <div className="text-sm text-gray-600">Produto</div>
            <div className="font-bold text-lg">{getProductName()}</div>
          </div>

          <div>
            <div className="text-sm text-gray-600">Código</div>
            <div className="font-mono">{item.id}</div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <div className="text-sm text-gray-600">Quantidade</div>
              <div className="font-bold">
                {item.quantity.toFixed(3)} {hasComplements ? "UN" : "PC"}
              </div>
            </div>
            <div>
              <div className="text-sm text-gray-600">Preço Unitário</div>
              <div className="font-bold text-green-600">R$ {item.price.toFixed(2)}</div>
            </div>
          </div>

          {hasComplements && (
            <div>
              <div className="text-sm text-gray-600 mb-2">Complementos</div>
              <div className="bg-blue-50 p-3 rounded-lg">
                {getComplements().map((complement, index) => (
                  <div key={index} className="text-sm text-blue-800 mb-1">
                    • {complement}
                  </div>
                ))}
              </div>
            </div>
          )}

          <div className="border-t pt-4">
            <div className="flex justify-between items-center">
              <span className="font-medium">Total do Item:</span>
              <span className="font-bold text-xl text-green-600">R$ {(item.price * item.quantity).toFixed(2)}</span>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="p-4 border-t">
          <Button onClick={onClose} className="w-full">
            Fechar
          </Button>
        </div>
      </div>
    </div>
  )
}
