"use client";

import type React from "react";

import { useState, useEffect, useRef } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { ComplementModal } from "@/components/complement-modal";
import { ProductQuantityModal } from "@/components/product-quantity-modal";
import type { CartItem } from "@/app/page";

interface Product {
  id: string;
  name: string;
  price: number;
  category: string;
  image?: string;
  hasComplements?: boolean;
  complements?: ComplementCategory[];
}

interface ComplementCategory {
  id: string;
  name: string;
  required: boolean;
  maxSelection?: number;
  complements: Complement[];
}

interface Complement {
  id: string;
  name: string;
  price: number;
}

interface ProductSelectionProps {
  onAddItem: (item: CartItem) => void;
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
    hasComplements: true,
    complements: [
      {
        id: "cat1",
        name: "Proteínas",
        required: true,
        maxSelection: 1,
        complements: [
          { id: "c001", name: "Frango Grelhado", price: 5.0 },
          { id: "c002", name: "Carne Bovina", price: 8.0 },
          { id: "c003", name: "Salmão", price: 12.0 },
        ],
      },
      {
        id: "cat2",
        name: "Adicionais",
        required: false,
        complements: [
          { id: "c004", name: "Bacon", price: 3.0 },
          { id: "c005", name: "Queijo Extra", price: 2.5 },
          { id: "c006", name: "Ovo", price: 2.0 },
          { id: "c007", name: "Abacate", price: 3.5 },
        ],
      },
    ],
  },
  { id: "011", name: "PICANHA NA PEDRA", price: 25.0, category: "pratos" },
  {
    id: "012",
    name: "HAMBURGUER",
    price: 15.0,
    category: "lanches",
    hasComplements: true,
    complements: [
      {
        id: "cat4",
        name: "Ponto da Carne",
        required: true,
        maxSelection: 1,
        complements: [
          { id: "c011", name: "Mal Passado", price: 0.0 },
          { id: "c012", name: "Ao Ponto", price: 0.0 },
          { id: "c013", name: "Bem Passado", price: 0.0 },
        ],
      },
    ],
  },
  { id: "013", name: "X-BACON", price: 18.0, category: "lanches" },
  { id: "014", name: "BATATA FRITA", price: 8.0, category: "batatas" },
  { id: "015", name: "PIZZA MARGHERITA", price: 22.0, category: "pizza" },
  { id: "016", name: "PAO DE ALHO", price: 6.0, category: "paes" },
];

const categories = [
  { key: "lanches", label: "LANCHES", color: "bg-green-500" },
  { key: "batatas", label: "BATATAS", color: "bg-orange-500" },
  { key: "bebidas", label: "BEBIDAS", color: "bg-blue-500" },
  { key: "pratos", label: "PRATOS", color: "bg-red-500" },
  { key: "paes", label: "PAES", color: "bg-yellow-600" },
  { key: "sobremesa", label: "SOBREMESA", color: "bg-purple-500" },
  { key: "pizza", label: "PIZZA", color: "bg-red-600" },
  { key: "kits", label: "KITS", color: "bg-gray-600" },
];

export function ProductSelection({ onAddItem }: ProductSelectionProps) {
  const [selectedCategory, setSelectedCategory] = useState<string>("bebidas");
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [showComplementModal, setShowComplementModal] = useState(false);
  const [showQuantityModal, setShowQuantityModal] = useState(false);
  const [productCode, setProductCode] = useState("");
  const inputRef = useRef<HTMLInputElement>(null);

  const filteredProducts = products.filter(
    (product) => product.category === selectedCategory
  );

  // Auto focus no input quando o componente monta
  useEffect(() => {
    if (inputRef.current) {
      inputRef.current.focus();
    }
  }, []);

  const handleProductClick = (product: Product) => {
    if (product.hasComplements) {
      setSelectedProduct(product);
      setShowComplementModal(true);
    } else {
      setSelectedProduct(product);
      setShowQuantityModal(true);
    }
  };

  const handleCodeSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (productCode.trim()) {
      const product = products.find((p) => p.id === productCode.trim());
      if (product) {
        handleProductClick(product);
        setProductCode("");
      } else {
        alert("Produto não encontrado!");
      }
    }
  };

  const handleAddWithComplements = (item: CartItem) => {
    onAddItem(item);
    setShowComplementModal(false);
    setSelectedProduct(null);
  };

  const handleAddWithQuantity = (item: CartItem) => {
    onAddItem(item);
    setShowQuantityModal(false);
    setSelectedProduct(null);
  };

  return (
    <>
      <div className="flex flex-col h-full">
        {/* Function Buttons */}

        {/* Product Code Input */}
        <div className="p-3 bg-gray-100 border-b">
          <form onSubmit={handleCodeSubmit} className="flex gap-2">
            <Input
              ref={inputRef}
              value={productCode}
              onChange={(e) => setProductCode(e.target.value)}
              placeholder="Digite o código do produto..."
              className="flex-1"
            />
            <Button type="submit" className="bg-blue-600 hover:bg-blue-700">
              OK
            </Button>
          </form>
        </div>

        {/* Products Grid */}
        <div className="flex-1 p-3 overflow-y-auto bg-blue-100">
          <div className="grid grid-cols-4 gap-2">
            {filteredProducts.map((product) => (
              <Button
                key={product.id}
                variant="outline"
                className="h-32 bg-white hover:bg-gray-50 flex flex-col justify-between p-0 text-xs border border-gray-300 rounded-md overflow-hidden"
                onClick={() => handleProductClick(product)}
              >
                {/* Top - Image */}
                <div className="w-full h-16 bg-gray-200 flex items-center justify-center border-b border-gray-200">
                  {product.image ? (
                    <img
                      src={product.image || "/placeholder.svg"}
                      alt={product.name}
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <div className="text-gray-400 text-xs">IMG</div>
                  )}
                </div>

                {/* Bottom - Product info */}
                <div className="flex-1 flex flex-col justify-center p-2">
                  <div className="text-xs text-gray-500 mb-1">
                    #{product.id}
                  </div>
                  <div className="font-medium text-center leading-tight mb-1">
                    {product.name}
                  </div>
                  <div className="text-green-600 font-bold text-center">
                    R$ {product.price.toFixed(2)}
                  </div>
                </div>
              </Button>
            ))}
          </div>
        </div>

        {/* Category Buttons */}
        <div className="grid grid-cols-4 gap-2 p-3 bg-gray-200">
          {categories.map((category) => (
            <Button
              key={category.key}
              className={`${
                category.color
              } hover:opacity-80 text-white font-bold h-12 rounded-md ${
                selectedCategory === category.key ? "ring-2 ring-white" : ""
              }`}
              onClick={() => setSelectedCategory(category.key)}
            >
              {category.label}
            </Button>
          ))}
        </div>
      </div>

      {/* Complement Modal */}
      {showComplementModal && selectedProduct && (
        <ComplementModal
          product={selectedProduct}
          onClose={() => {
            setShowComplementModal(false);
            setSelectedProduct(null);
          }}
          onAdd={handleAddWithComplements}
        />
      )}

      {/* Quantity Modal */}
      {showQuantityModal && selectedProduct && (
        <ProductQuantityModal
          product={selectedProduct}
          onClose={() => {
            setShowQuantityModal(false);
            setSelectedProduct(null);
          }}
          onAdd={handleAddWithQuantity}
        />
      )}
    </>
  );
}
