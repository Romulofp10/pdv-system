"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { X, Plus, Minus } from "lucide-react"
import type { CartItem } from "@/app/page"

interface Product {
  id: string
  name: string
  price: number
  category: string
}

interface ProductQuantityModalProps {
  product: Product
  onClose: () => void
  onAdd: (item: CartItem) => void
}

export function ProductQuantityModal({ product, onClose, onAdd }: ProductQuantityModalProps) {
  const [quantity, setQuantity] = useState(1)

  const handleAddToCart = () => {
    onAdd({
      id: `${product.id}-${Date.now()}`,
      name: product.name,
      price: product.price,
      quantity: quantity,
    })
  }

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <div className="bg-white rounded-lg w-full max-w-md m-4">
        {/* Header */}
        <div className="flex items-center justify-between p-4 border-b">
          <h2 className="text-xl font-bold">{product.name}</h2>
          <Button variant="ghost" size="sm" onClick={onClose}>
            <X className="w-4 h-4" />
          </Button>
        </div>

        {/* Product Info */}
        <div className="p-4 border-b bg-gray-50">
          <div className="flex justify-between items-center">
            <div>
              <div className="text-sm text-gray-600">Código: #{product.id}</div>
              <div className="font-medium">{product.name}</div>
              <div className="text-sm text-gray-600">Preço unitário: R$ {product.price.toFixed(2)}</div>
            </div>
            <div className="text-right">
              <div className="text-lg font-bold text-green-600">R$ {(product.price * quantity).toFixed(2)}</div>
              <div className="text-sm text-gray-600">Total</div>
            </div>
          </div>
        </div>

        {/* Quantity Selection */}
        <div className="p-4">
          <div className="mb-4">
            <label className="block text-sm font-medium mb-2">Quantidade:</label>
            <div className="flex items-center gap-3 justify-center">
              <Button
                size="lg"
                variant="outline"
                onClick={() => setQuantity(Math.max(1, quantity - 1))}
                disabled={quantity <= 1}
                className="w-12 h-12 p-0"
              >
                <Minus className="w-5 h-5" />
              </Button>

              <Input
                type="number"
                value={quantity}
                onChange={(e) => setQuantity(Math.max(1, Number.parseInt(e.target.value) || 1))}
                className="w-20 text-center text-xl font-bold"
                min="1"
              />

              <Button size="lg" variant="outline" onClick={() => setQuantity(quantity + 1)} className="w-12 h-12 p-0">
                <Plus className="w-5 h-5" />
              </Button>
            </div>
          </div>

          <div className="flex gap-3">
            <Button variant="outline" onClick={onClose} className="flex-1 bg-transparent">
              Cancelar
            </Button>
            <Button onClick={handleAddToCart} className="flex-1 bg-green-600 hover:bg-green-700 text-white">
              <Plus className="w-4 h-4 mr-2" />
              Adicionar ao Pedido
            </Button>
          </div>
        </div>
      </div>
    </div>
  )
}
