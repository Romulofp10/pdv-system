"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"
import { Menu, CreditCard, Clock, Map, ChevronDown, User, Settings } from "lucide-react"

interface MobileSidebarProps {
  operatorName?: string
  operatorRole?: string
}

export function MobileSidebar({ operatorName = "João Silva", operatorRole = "Operador" }: MobileSidebarProps) {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <Sheet open={isOpen} onOpenChange={setIsOpen}>
      <SheetTrigger asChild>
        <Button variant="outline" size="sm" className="lg:hidden bg-transparent">
          <Menu className="w-4 h-4" />
        </Button>
      </SheetTrigger>
      <SheetContent side="right" className="w-80">
        <div className="flex flex-col h-full">
          {/* Header com informações do operador */}
          <div className="border-b pb-4 mb-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-blue-500 rounded-full flex items-center justify-center">
                <User className="w-5 h-5 text-white" />
              </div>
              <div>
                <div className="font-medium">{operatorName}</div>
                <div className="text-sm text-gray-600">{operatorRole}</div>
              </div>
            </div>
          </div>

          {/* Menu Items */}
          <div className="flex-1 space-y-4">
            {/* Caixa */}
            <div>
              <h3 className="font-medium mb-2 text-gray-700">Caixa</h3>
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button variant="outline" className="w-full justify-between bg-transparent">
                    <div className="flex items-center gap-2">
                      <CreditCard className="w-4 h-4" />
                      Caixa
                    </div>
                    <ChevronDown className="w-3 h-3" />
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent className="w-full">
                  <DropdownMenuItem>Abrir Caixa</DropdownMenuItem>
                  <DropdownMenuItem>Fechar Caixa</DropdownMenuItem>
                  <DropdownMenuItem>Sangria</DropdownMenuItem>
                  <DropdownMenuItem>Suprimento</DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            </div>

            {/* Últimos Pedidos */}
            <div>
              <h3 className="font-medium mb-2 text-gray-700">Pedidos</h3>
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button variant="outline" className="w-full justify-between bg-transparent">
                    <div className="flex items-center gap-2">
                      <Clock className="w-4 h-4" />
                      Últimos Pedidos
                    </div>
                    <ChevronDown className="w-3 h-3" />
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent className="w-full">
                  <DropdownMenuItem>Pedido #001 - R$ 45,90</DropdownMenuItem>
                  <DropdownMenuItem>Pedido #002 - R$ 32,50</DropdownMenuItem>
                  <DropdownMenuItem>Pedido #003 - R$ 78,20</DropdownMenuItem>
                  <DropdownMenuItem>Ver Todos</DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            </div>

            {/* Mapa */}
            <div>
              <h3 className="font-medium mb-2 text-gray-700">Navegação</h3>
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button variant="outline" className="w-full justify-between bg-transparent">
                    <div className="flex items-center gap-2">
                      <Map className="w-4 h-4" />
                      Mapa
                    </div>
                    <ChevronDown className="w-3 h-3" />
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent className="w-full">
                  <DropdownMenuItem>Mesa 01</DropdownMenuItem>
                  <DropdownMenuItem>Mesa 02</DropdownMenuItem>
                  <DropdownMenuItem>Mesa 03</DropdownMenuItem>
                  <DropdownMenuItem>Balcão</DropdownMenuItem>
                  <DropdownMenuItem>Delivery</DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            </div>
          </div>

          {/* Footer */}
          <div className="border-t pt-4 mt-4">
            <Button variant="outline" className="w-full bg-transparent">
              <Settings className="w-4 h-4 mr-2" />
              Configurações
            </Button>
          </div>
        </div>
      </SheetContent>
    </Sheet>
  )
}
