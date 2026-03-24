"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { X, Plus, Minus } from "lucide-react"
import type { CartItem } from "@/app/page"

interface Product {
  id: string
  name: string
  price: number
  category: string
  image?: string
  hasComplements?: boolean
  complements?: ComplementCategory[]
}

interface ComplementCategory {
  id: string
  name: string
  required: boolean
  maxSelection?: number
  complements: Complement[]
}

interface Complement {
  id: string
  name: string
  price: number
}

interface ComplementModalProps {
  product: Product
  onClose: () => void
  onAdd: (item: CartItem) => void
}

export function ComplementModal({ product, onClose, onAdd }: ComplementModalProps) {
  const [selectedComplements, setSelectedComplements] = useState<Record<string, Record<string, number>>>({})
  const [quantity, setQuantity] = useState(1)

  const updateComplementQuantity = (categoryId: string, complementId: string, newQuantity: number) => {
    const category = product.complements?.find((c) => c.id === categoryId)
    if (!category) return

    setSelectedComplements((prev) => {
      const categoryComplements = prev[categoryId] || {}

      // Calculate current total for this category
      const currentTotal = Object.values(categoryComplements).reduce((sum, qty) => sum + qty, 0)
      const currentComplementQty = categoryComplements[complementId] || 0

      // Check if we can add more based on maxSelection
      if (category.maxSelection) {
        const newTotal = currentTotal - currentComplementQty + newQuantity
        if (newTotal > category.maxSelection) {
          return prev // Don't allow if exceeds max
        }
      }

      const newCategoryComplements = {
        ...categoryComplements,
        [complementId]: Math.max(0, newQuantity),
      }

      // Remove items with 0 quantity
      Object.keys(newCategoryComplements).forEach((key) => {
        if (newCategoryComplements[key] === 0) {
          delete newCategoryComplements[key]
        }
      })

      return {
        ...prev,
        [categoryId]: newCategoryComplements,
      }
    })
  }

  const getComplementQuantity = (categoryId: string, complementId: string): number => {
    return selectedComplements[categoryId]?.[complementId] || 0
  }

  const getCategoryTotal = (categoryId: string): number => {
    const categoryComplements = selectedComplements[categoryId] || {}
    return Object.values(categoryComplements).reduce((sum, qty) => sum + qty, 0)
  }

  const calculateTotal = () => {
    const basePrice = product.price * quantity

    let complementsPrice = 0
    Object.entries(selectedComplements).forEach(([categoryId, complements]) => {
      Object.entries(complements).forEach(([complementId, qty]) => {
        const complement = product.complements
          ?.find((cat) => cat.id === categoryId)
          ?.complements.find((comp) => comp.id === complementId)
        if (complement) {
          complementsPrice += complement.price * qty
        }
      })
    })

    return basePrice + complementsPrice * quantity
  }

  const canAddToCart = () => {
    if (!product.complements) return true

    return product.complements.every((category) => {
      const categoryTotal = getCategoryTotal(category.id)
      return !category.required || categoryTotal > 0
    })
  }

  const handleAddToCart = () => {
    if (!canAddToCart()) return

    const complementsText = Object.entries(selectedComplements)
      .map(([categoryId, complements]) => {
        const category = product.complements?.find((c) => c.id === categoryId)
        if (!Object.keys(complements).length) return ""

        const complementsList = Object.entries(complements)
          .filter(([_, qty]) => qty > 0)
          .map(([complementId, qty]) => {
            const complement = category?.complements.find((c) => c.id === complementId)
            return qty > 1 ? `${complement?.name} (${qty}x)` : complement?.name
          })
          .join(", ")

        return complementsList ? `${category?.name}: ${complementsList}` : ""
      })
      .filter(Boolean)
      .join(" | ")

    const itemName = complementsText ? `${product.name} (${complementsText})` : product.name

    onAdd({
      id: `${product.id}-${Date.now()}`,
      name: itemName,
      price: calculateTotal() / quantity,
      quantity: quantity,
    })
  }

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <div className="bg-white rounded-lg w-full max-w-2xl max-h-[90vh] overflow-hidden flex flex-col m-4">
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
              <div className="font-medium">{product.name}</div>
              <div className="text-sm text-gray-600">Preço base: R$ {product.price.toFixed(2)}</div>
            </div>
            <div className="text-right">
              <div className="text-lg font-bold text-green-600">R$ {calculateTotal().toFixed(2)}</div>
              <div className="text-sm text-gray-600">Total</div>
            </div>
          </div>
        </div>

        {/* Complements */}
        <div className="flex-1 overflow-y-auto p-4">
          {product.complements?.map((category) => {
            const categoryTotal = getCategoryTotal(category.id)
            const hasSelection = categoryTotal > 0

            return (
              <div key={category.id} className="mb-6">
                <div
                  className={`p-4 rounded-lg border-2 transition-colors ${
                    hasSelection
                      ? "border-green-500 bg-green-50"
                      : category.required
                        ? "border-red-200 bg-red-50"
                        : "border-gray-200 bg-gray-50"
                  }`}
                >
                  <div className="flex items-center justify-between mb-3">
                    <div className="flex items-center gap-2">
                      <h3 className="font-bold text-lg">{category.name}</h3>
                      {category.required && <span className="text-red-600 text-sm">*</span>}
                    </div>
                    <div className="flex items-center gap-2 text-sm text-gray-600">
                      {category.maxSelection && <span>Máx: {category.maxSelection}</span>}
                      {hasSelection && (
                        <span className="text-green-600 font-medium">
                          ({categoryTotal} selecionado{categoryTotal > 1 ? "s" : ""})
                        </span>
                      )}
                    </div>
                  </div>

                  <div className="space-y-3">
                    {category.complements.map((complement) => {
                      const currentQty = getComplementQuantity(category.id, complement.id)
                      const canIncrease =
                        !category.maxSelection || categoryTotal < category.maxSelection || currentQty > 0

                      return (
                        <div key={complement.id} className="flex items-center justify-between py-2">
                          <div>
                            <div className="font-medium">{complement.name}</div>
                            <div className={`text-sm ${complement.price > 0 ? "text-green-600" : "text-gray-500"}`}>
                              {complement.price > 0 ? `+ R$ ${complement.price.toFixed(2)}` : "Grátis"}
                            </div>
                          </div>

                          <div className="flex items-center gap-3">
                            <Button
                              size="sm"
                              variant="outline"
                              onClick={() => updateComplementQuantity(category.id, complement.id, currentQty - 1)}
                              disabled={currentQty === 0}
                              className="w-8 h-8 p-0"
                            >
                              <Minus className="w-3 h-3" />
                            </Button>

                            <span className="w-8 text-center font-bold">{currentQty}</span>

                            <Button
                              size="sm"
                              variant="outline"
                              onClick={() => updateComplementQuantity(category.id, complement.id, currentQty + 1)}
                              disabled={!canIncrease}
                              className="w-8 h-8 p-0"
                            >
                              <Plus className="w-3 h-3" />
                            </Button>
                          </div>
                        </div>
                      )
                    })}
                  </div>
                </div>
              </div>
            )
          })}
        </div>

        {/* Quantity and Add Button */}
        <div className="p-4 border-t bg-gray-50">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-3">
              <span className="font-medium">Quantidade:</span>
              <div className="flex items-center gap-2">
                <Button
                  size="sm"
                  variant="outline"
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  disabled={quantity <= 1}
                >
                  <Minus className="w-3 h-3" />
                </Button>
                <span className="w-8 text-center font-bold">{quantity}</span>
                <Button size="sm" variant="outline" onClick={() => setQuantity(quantity + 1)}>
                  <Plus className="w-3 h-3" />
                </Button>
              </div>
            </div>
            <div className="text-right">
              <div className="text-lg font-bold text-green-600">R$ {calculateTotal().toFixed(2)}</div>
            </div>
          </div>

          <div className="flex gap-3">
            <Button variant="outline" onClick={onClose} className="flex-1 bg-transparent">
              Cancelar
            </Button>
            <Button
              onClick={handleAddToCart}
              disabled={!canAddToCart()}
              className="flex-1 bg-green-600 hover:bg-green-700 text-white"
            >
              <Plus className="w-4 h-4 mr-2" />
              Adicionar ao Pedido
            </Button>
          </div>

          {!canAddToCart() && (
            <div className="mt-2 text-sm text-red-600 text-center">Selecione os complementos obrigatórios</div>
          )}
        </div>
      </div>
    </div>
  )
}
