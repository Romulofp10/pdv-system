"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { X, Search, Plus } from "lucide-react"
import type { CartItem } from "@/app/page"

interface Product {
  id: string
  name: string
  price: number
  category: string
  image?: string
}

interface ProductModalProps {
  isOpen: boolean
  onClose: () => void
  onAddItem: (item: CartItem) => void
}

const products: Product[] = [
  { id: "001", name: "AGUA COPO", price: 2.5, category: "bebidas" },
  { id: "002", name: "AGUA GARRAFA", price: 3.5, category: "bebidas" },
  { id: "003", name: "AQUARIUS", price: 4.5, category: "bebidas" },
  { id: "004", name: "MOUSSE H2O", price: 5.0, category: "sobremesa" },
  { id: "005", name: "LIMAO PUDIM", price: 4.0, category: "sobremesa" },
  { id: "006", name: "SCHWEPPS", price: 4.5, category: "bebidas" },
  { id: "007", name: "GATORADE", price: 5.5, category: "bebidas" },
  { id: "008", name: "CERVEJA", price: 6.0, category: "bebidas" },
  { id: "009", name: "REFRIGERANTE EM LATA", price: 4.0, category: "bebidas" },
  {
    id: "010",
    name: "SALADA COMPLETA",
    price: 28.0,
    category: "pratos",
  },
  { id: "011", name: "PICANHA NA PEDRA", price: 25.0, category: "pratos" },
  {
    id: "012",
    name: "HAMBURGUER",
    price: 15.0,
    category: "lanches",
  },
  { id: "013", name: "X-BACON", price: 18.0, category: "lanches" },
  { id: "014", name: "BATATA FRITA", price: 8.0, category: "batatas" },
  { id: "015", name: "PIZZA MARGHERITA", price: 22.0, category: "pizza" },
  { id: "016", name: "PAO DE ALHO", price: 6.0, category: "paes" },
]

const categories = [
  { key: "todos", label: "Todos", color: "bg-gray-500" },
  { key: "lanches", label: "Lanches", color: "bg-green-500" },
  { key: "batatas", label: "Batatas", color: "bg-orange-500" },
  { key: "bebidas", label: "Bebidas", color: "bg-blue-500" },
  { key: "pratos", label: "Pratos", color: "bg-red-500" },
  { key: "paes", label: "Pães", color: "bg-yellow-600" },
  { key: "sobremesa", label: "Sobremesas", color: "bg-purple-500" },
  { key: "pizza", label: "Pizza", color: "bg-red-600" },
]

export function ProductModal({ isOpen, onClose, onAddItem }: ProductModalProps) {
  const [selectedCategory, setSelectedCategory] = useState("todos")
  const [searchTerm, setSearchTerm] = useState("")

  const filteredProducts = products.filter((product) => {
    const matchesCategory = selectedCategory === "todos" || product.category === selectedCategory
    const matchesSearch =
      product.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      product.id.includes(searchTerm) ||
      product.price.toString().includes(searchTerm)
    return matchesCategory && matchesSearch
  })

  const handleAddProduct = (product: Product) => {
    onAddItem({
      id: product.id,
      name: product.name,
      price: product.price,
      quantity: 1,
    })
  }

  if (!isOpen) return null

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <div className="bg-white rounded-lg w-full max-w-2xl max-h-[90vh] overflow-hidden flex flex-col m-4">
        {/* Header */}
        <div className="flex items-center justify-between p-4 border-b">
          <h2 className="text-xl font-bold">Localizar Produto</h2>
          <Button variant="ghost" size="sm" onClick={onClose}>
            <X className="w-4 h-4" />
          </Button>
        </div>

        {/* Category Selector */}
        <div className="p-4 border-b">
          <Select value={selectedCategory} onValueChange={setSelectedCategory}>
            <SelectTrigger className="w-full">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              {categories.map((category) => (
                <SelectItem key={category.key} value={category.key}>
                  <div className="flex items-center gap-2">
                    <div className={`w-3 h-3 rounded ${category.color}`} />
                    {category.label}
                  </div>
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        {/* Search */}
        <div className="p-4 border-b">
          <div className="relative">
            <Search className="w-4 h-4 absolute left-3 top-3 text-gray-400" />
            <Input
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="Buscar produto..."
              className="pl-10"
            />
          </div>
        </div>

        {/* Products List */}
        <div className="flex-1 overflow-y-auto">
          <div className="p-4">
            {/* Table Header */}
            <div className="grid grid-cols-12 gap-4 pb-2 border-b font-medium text-sm text-gray-600">
              <div className="col-span-2">Código</div>
              <div className="col-span-6">Nome do Produto</div>
              <div className="col-span-3">Preço</div>
              <div className="col-span-1">Ação</div>
            </div>

            {/* Products */}
            <div className="space-y-2 mt-2">
              {filteredProducts.map((product) => (
                <div key={product.id} className="grid grid-cols-12 gap-4 py-3 border-b hover:bg-gray-50">
                  <div className="col-span-2 text-sm font-mono">{product.id}</div>
                  <div className="col-span-6 font-medium">{product.name}</div>
                  <div className="col-span-3 text-green-600 font-bold">R$ {product.price.toFixed(2)}</div>
                  <div className="col-span-1">
                    <Button
                      size="sm"
                      onClick={() => handleAddProduct(product)}
                      className="bg-black text-white hover:bg-gray-800 w-8 h-8 p-0"
                    >
                      <Plus className="w-4 h-4" />
                    </Button>
                  </div>
                </div>
              ))}
            </div>

            {filteredProducts.length === 0 && (
              <div className="text-center py-8 text-gray-500">
                <p>Nenhum produto encontrado</p>
              </div>
            )}
          </div>
        </div>

        {/* Footer */}
        <div className="p-4 border-t bg-gray-50">
          <Button onClick={onClose} className="w-full">
            Fechar
          </Button>
        </div>
      </div>
    </div>
  )
}
