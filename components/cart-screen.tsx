"use client";

import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card } from "@/components/ui/card";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  SidebarProvider,
  SidebarTrigger,
  SidebarInset,
} from "@/components/ui/sidebar";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import {
  Edit,
  X,
  CreditCard,
  Clock,
  ChevronDown,
  ArrowLeft,
  Truck,
  Calculator,
  Search,
  Phone,
  MapPin,
  Receipt,
  AlertTriangle,
} from "lucide-react";
import type { CartItem } from "@/lib/types";
import { ProductSelection } from "@/components/product-selection";
import { ProductModal } from "@/components/product-modal";
import type { Comanda } from "@/lib/types";
import { ItemDetailsModal } from "@/components/item-details-modal";
import { PaymentModal } from "@/components/payment-modal";
import { BillSplitModal } from "@/components/bill-split-modal";
import { ComandaSelectionModal } from "@/components/comanda-selection-modal";
import { AppSidebar } from "./app-sidebar";
import { TableModal } from "@/components/table-modal";

interface DeliveryInfo {
  zone: {
    id: string;
    name: string;
    fee: number;
    estimatedTime: string;
    minOrder?: number;
  };
  fee: number;
  estimatedTime: string;
  freeDelivery: boolean;
}

interface CartScreenProps {
  cartItems: CartItem[];
  selectedItem: CartItem | null;
  onSelectItem: (item: CartItem) => void;
  onUpdateQuantity: (id: string, quantity: number) => void;
  onGoToPayment: () => void;
  subtotal: number;
  setCartItems: (items: CartItem[]) => void;
  selectedTable?: string | null;
  comandas?: Comanda[];
  selectedCustomer?: any;
  deliveryInfo?: DeliveryInfo;
  onBack?: () => void;
  onAddToComanda?: (comandaId: string | "new", item: CartItem) => void;
  waiter?: string; // Nova prop para o garçom
}

export function CartScreen({
  cartItems,
  selectedItem,
  onSelectItem,
  onUpdateQuantity,
  onGoToPayment,
  subtotal,
  setCartItems,
  selectedTable,
  comandas,
  selectedCustomer,
  deliveryInfo,
  onBack,
  onAddToComanda,
  waiter,
}: CartScreenProps) {
  const [showProductModal, setShowProductModal] = useState(false);
  const [isMobile, setIsMobile] = useState(false);
  const [showItemDetails, setShowItemDetails] = useState<CartItem | null>(null);
  const [showPaymentModal, setShowPaymentModal] = useState(false);
  const [showBillSplitModal, setShowBillSplitModal] = useState(false);
  const [defaultOpen, setDefaultOpen] = useState(true);
  const [itemToCancel, setItemToCancel] = useState<CartItem | null>(null);
  const [showCancelModal, setShowCancelModal] = useState(false);
  const [showComandaSelection, setShowComandaSelection] = useState(false);
  const [pendingItem, setPendingItem] = useState<CartItem | null>(null);
  const [showTableModal, setShowTableModal] = useState(false);

  const totalQuantity = cartItems.reduce((sum, item) => sum + item.quantity, 0);

  // Calculate delivery fee and total
  const deliveryFee = deliveryInfo?.fee || 0;
  const isDeliveryFree =
    deliveryInfo?.freeDelivery ||
    (deliveryInfo?.zone.minOrder &&
      subtotal >= deliveryInfo.zone.minOrder &&
      subtotal >= 50);
  const finalDeliveryFee = isDeliveryFree ? 0 : deliveryFee;
  const totalWithDelivery = subtotal + finalDeliveryFee;

  // Check minimum order
  const meetsMinimumOrder =
    !deliveryInfo?.zone.minOrder || subtotal >= deliveryInfo.zone.minOrder;

  // Check if mobile and set sidebar state
  useEffect(() => {
    const checkMobile = () => {
      const isMobile = window.innerWidth < 1024;
      setIsMobile(isMobile);
      setDefaultOpen(true); // Sempre manter aberta, mas será colapsada automaticamente no mobile
    };

    checkMobile();
    window.addEventListener("resize", checkMobile);
    return () => window.removeEventListener("resize", checkMobile);
  }, []);

  // Keyboard shortcut for opening product modal
  useEffect(() => {
    const handleKeyPress = (e: KeyboardEvent) => {
      if (
        e.key.toLowerCase() === "p" &&
        !e.ctrlKey &&
        !e.altKey &&
        !e.metaKey
      ) {
        const target = e.target as HTMLElement;
        if (target.tagName !== "INPUT" && target.tagName !== "TEXTAREA") {
          e.preventDefault();
          setShowProductModal(true);
        }
      }
    };

    window.addEventListener("keydown", handleKeyPress);
    return () => window.removeEventListener("keydown", handleKeyPress);
  }, []);

  const handleBillSplit = (people: number, valuePerPerson: number) => {
    console.log(
      `Conta dividida para ${people} pessoas: R$ ${valuePerPerson.toFixed(
        2
      )} cada`
    );
    setShowBillSplitModal(false);
    // Aqui você pode implementar a lógica para enviar ao caixa
  };

  const handleCancelItem = (item: CartItem) => {
    setItemToCancel(item);
    setShowCancelModal(true);
  };

  const confirmCancelItem = () => {
    if (itemToCancel) {
      // Remove o item da lista
      setCartItems(cartItems.filter((item) => item.id !== itemToCancel.id));

      // Se o item cancelado era o selecionado, limpa a seleção
      if (selectedItem?.id === itemToCancel.id) {
        onSelectItem(null as any);
      }

      // Limpa os estados
      setItemToCancel(null);
      setShowCancelModal(false);
    }
  };

  const cancelCancelItem = () => {
    setItemToCancel(null);
    setShowCancelModal(false);
  };

  const handleAddItem = (item: CartItem) => {
    // Se a mesa tem comandas existentes, mostrar modal de seleção
    if (comandas && comandas.length > 0 && selectedTable && !selectedCustomer) {
      setPendingItem(item);
      setShowComandaSelection(true);
    } else {
      // Adicionar diretamente se não há comandas ou é delivery
      const existingItem = cartItems.find((ci) => ci.id === item.id);
      if (existingItem) {
        onUpdateQuantity(
          existingItem.id,
          existingItem.quantity + item.quantity
        );
      } else {
        setCartItems((prev) => [...prev, item]);
      }
    }
  };

  const handleComandaSelection = (comandaId: string | "new") => {
    if (pendingItem && onAddToComanda) {
      onAddToComanda(comandaId, pendingItem);
    }
    setPendingItem(null);
    setShowComandaSelection(false);
  };

  const handleTableSelect = (tableId: string, comandas: Comanda[]) => {
    // Limpar itens atuais
    setCartItems([]);

    // Se a mesa tem comandas, adicionar todos os itens
    if (comandas && comandas.length > 0) {
      const allItems: CartItem[] = [];
      comandas.forEach((comanda) => {
        comanda.items.forEach((item) => {
          allItems.push(item);
        });
      });
      setCartItems(allItems);
    }

    setShowTableModal(false);
  };

  return (
    <SidebarProvider defaultOpen={defaultOpen}>
      <AppSidebar onOpenCash={() => console.log("Abrir caixa")} />
      <SidebarInset>
        <div className="flex flex-col h-screen">
          {/* Header */}
          <div className="bg-white p-4 border-b flex justify-between items-center">
            <div className="flex items-center gap-4">
              <SidebarTrigger />
              {onBack && (
                <Button variant="outline" size="sm" onClick={onBack}>
                  <ArrowLeft className="w-4 h-4 mr-2" />
                  Voltar
                </Button>
              )}
              <h1 className="text-lg font-bold">
                {selectedCustomer
                  ? `DELIVERY - ${selectedCustomer.name}`
                  : selectedTable
                  ? `${selectedTable.replace("-", " ").toUpperCase()}${
                      waiter ? ` - ${waiter}` : ""
                    }`
                  : "Itens vendidos"}
              </h1>
            </div>

            <div className="flex items-center gap-4">
              <span className="text-sm font-medium">
                {deliveryInfo
                  ? `${deliveryInfo.zone.name} • ${deliveryInfo.estimatedTime}`
                  : "Ambiente: Balcão"}
              </span>
              <div className="flex gap-2">
                {/* Mobile Product Search Button */}
                {isMobile && (
                  <>
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => setShowProductModal(true)}
                    >
                      <Search className="w-4 h-4 mr-2" />
                      Produtos
                    </Button>
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => setShowTableModal(true)}
                    >
                      <MapPin className="w-4 h-4 mr-2" />
                      Mapa
                    </Button>
                  </>
                )}

                {/* Desktop Dropdowns - Hidden on mobile */}
                {!isMobile && (
                  <>
                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <Button
                          variant="outline"
                          size="sm"
                          className="flex items-center gap-2 bg-transparent"
                        >
                          <CreditCard className="w-4 h-4" />
                          Caixa
                          <ChevronDown className="w-3 h-3" />
                        </Button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent>
                        <DropdownMenuItem>Abrir Caixa</DropdownMenuItem>
                        <DropdownMenuItem>Fechar Caixa</DropdownMenuItem>
                        <DropdownMenuItem>Sangria</DropdownMenuItem>
                        <DropdownMenuItem>Suprimento</DropdownMenuItem>
                      </DropdownMenuContent>
                    </DropdownMenu>

                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <Button
                          variant="outline"
                          size="sm"
                          className="flex items-center gap-2 bg-transparent"
                        >
                          <Clock className="w-4 h-4" />
                          Últimos Pedidos
                          <ChevronDown className="w-3 h-3" />
                        </Button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent>
                        <DropdownMenuItem>
                          Pedido #001 - R$ 45,90
                        </DropdownMenuItem>
                        <DropdownMenuItem>
                          Pedido #002 - R$ 32,50
                        </DropdownMenuItem>
                        <DropdownMenuItem>
                          Pedido #003 - R$ 78,20
                        </DropdownMenuItem>
                        <DropdownMenuItem>Ver Todos</DropdownMenuItem>
                      </DropdownMenuContent>
                    </DropdownMenu>
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => setShowTableModal(true)}
                    >
                      <MapPin className="w-4 h-4 mr-2" />
                      Mapa de Mesas
                    </Button>
                  </>
                )}
              </div>
            </div>
          </div>

          <div className="flex flex-1">
            {/* Left Panel - Items List */}
            <div
              className={`${
                isMobile ? "w-full" : "w-1/3"
              } bg-white border-r flex flex-col`}
            >
              <div className="flex-1 p-4 overflow-y-auto">
                {selectedCustomer && (
                  <div className="mb-4 p-3 bg-blue-50 rounded-lg border border-blue-200">
                    <div className="text-sm font-medium text-blue-800 mb-2 flex items-center gap-2">
                      <Truck className="w-4 h-4" />
                      Informações de Entrega
                    </div>
                    <div className="text-blue-700 font-medium mb-1">
                      {selectedCustomer.name} - É entrega
                    </div>
                    <div className="text-sm text-blue-700 flex items-center gap-1 mb-1">
                      <Phone className="w-3 h-3" />
                      {selectedCustomer.phone}
                    </div>
                    <div className="text-sm text-blue-700 flex items-center gap-1">
                      <MapPin className="w-3 h-3" />
                      {selectedCustomer.address},{" "}
                      {selectedCustomer.neighborhood}
                    </div>
                    {deliveryInfo && (
                      <div className="text-xs text-blue-600 mt-2 flex items-center gap-2">
                        <Calculator className="w-3 h-3" />
                        Taxa: R$ {deliveryInfo.fee.toFixed(2)} •{" "}
                        {deliveryInfo.estimatedTime}
                      </div>
                    )}
                  </div>
                )}

                {comandas && comandas.length > 0
                  ? comandas.map((comanda) => (
                      <div key={comanda.id} className="mb-4">
                        <div className="text-center py-2 border-b-2 border-gray-300 mb-2">
                          <span className="font-bold">
                            ---- COMANDA {comanda.number} ----
                          </span>
                        </div>
                        {comanda.items.map((item, index) => {
                          const hasComplements = item.name.includes("(");
                          const displayName = hasComplements
                            ? item.name.split(" (")[0]
                            : item.name;
                          const isBeingCanceled = itemToCancel?.id === item.id;

                          return (
                            <div
                              key={item.id}
                              className={`p-2 mb-2 cursor-pointer border-b hover:bg-gray-50 relative ${
                                selectedItem?.id === item.id ? "bg-blue-50" : ""
                              } ${
                                isBeingCanceled
                                  ? "border-2 border-red-500 bg-red-50"
                                  : ""
                              }`}
                              onClick={() => setShowItemDetails(item)}
                            >
                              <div className="flex justify-between items-start">
                                <div className="flex-1">
                                  <div className="text-xs text-gray-600 mb-1">
                                    [{String(index + 1).padStart(3, "0")}]{" "}
                                    {item.id}
                                  </div>
                                  <div className="font-medium text-sm mb-1">
                                    {displayName}
                                    {hasComplements && (
                                      <span className="ml-2 px-2 py-1 bg-blue-100 text-blue-700 text-xs rounded">
                                        Complementos
                                      </span>
                                    )}
                                  </div>
                                  <div className="text-sm text-gray-700">
                                    {item.quantity.toFixed(3)}{" "}
                                    {hasComplements ? "UN" : "PC"} X R${" "}
                                    {item.price.toFixed(2)} = R${" "}
                                    {(item.price * item.quantity).toFixed(2)}
                                  </div>
                                </div>
                                <Button
                                  variant="ghost"
                                  size="sm"
                                  className="text-red-600 hover:text-red-800 hover:bg-red-100 ml-2"
                                  onClick={(e) => {
                                    e.stopPropagation();
                                    handleCancelItem(item);
                                  }}
                                >
                                  <X className="w-4 h-4" />
                                </Button>
                              </div>
                            </div>
                          );
                        })}
                      </div>
                    ))
                  : cartItems.map((item, index) => {
                      const hasComplements = item.name.includes("(");
                      const displayName = hasComplements
                        ? item.name.split(" (")[0]
                        : item.name;
                      const isBeingCanceled = itemToCancel?.id === item.id;

                      return (
                        <div
                          key={item.id}
                          className={`p-2 mb-2 cursor-pointer border-b hover:bg-gray-50 relative ${
                            selectedItem?.id === item.id ? "bg-blue-50" : ""
                          } ${
                            isBeingCanceled
                              ? "border-2 border-red-500 bg-red-50"
                              : ""
                          }`}
                          onClick={() => setShowItemDetails(item)}
                        >
                          <div className="flex justify-between items-start">
                            <div className="flex-1">
                              <div className="text-xs text-gray-600 mb-1">
                                [{String(index + 1).padStart(3, "0")}] {item.id}
                              </div>
                              <div className="font-medium text-sm mb-1">
                                {displayName}
                                {hasComplements && (
                                  <span className="ml-2 px-2 py-1 bg-blue-100 text-blue-700 text-xs rounded">
                                    Complementos
                                  </span>
                                )}
                              </div>
                              <div className="text-sm text-gray-700">
                                {item.quantity.toFixed(3)}{" "}
                                {hasComplements ? "UN" : "PC"} X R${" "}
                                {item.price.toFixed(2)} = R${" "}
                                {(item.price * item.quantity).toFixed(2)}
                              </div>
                            </div>
                            <Button
                              variant="ghost"
                              size="sm"
                              className="text-red-600 hover:text-red-800 hover:bg-red-100 ml-2"
                              onClick={(e) => {
                                e.stopPropagation();
                                handleCancelItem(item);
                              }}
                            >
                              <X className="w-4 h-4" />
                            </Button>
                          </div>
                        </div>
                      );
                    })}
              </div>

              {/* Total Section */}
              <div className="p-4 border-t bg-white">
                <div className="flex justify-between text-sm mb-2">
                  <span>
                    Itens: {String(cartItems.length).padStart(4, "0")}
                  </span>
                  <span>Total quantidade: {totalQuantity.toFixed(3)}</span>
                </div>

                <div className="text-right mb-2">
                  <div className="text-sm">Subtotal</div>
                  <div className="font-bold">R$ {subtotal.toFixed(2)}</div>
                </div>

                {/* Taxa de delivery - Nova linha adicionada aqui */}
                {deliveryInfo && (
                  <div className="flex justify-between text-sm mb-2 border-t pt-2">
                    <span>Taxa de entrega:</span>
                    <span
                      className={
                        isDeliveryFree
                          ? "line-through text-gray-500"
                          : "text-blue-600 font-medium"
                      }
                    >
                      R$ {deliveryFee.toFixed(2)}
                      {isDeliveryFree && (
                        <span className="ml-2 text-green-600 font-normal">
                          (Grátis)
                        </span>
                      )}
                    </span>
                  </div>
                )}

                {/* Delivery fee section */}
                {deliveryInfo && (
                  <div className="mb-3">
                    {isDeliveryFree && (
                      <div className="text-xs text-green-600">
                        Entrega grátis!
                      </div>
                    )}
                    {deliveryInfo.zone.minOrder && !meetsMinimumOrder && (
                      <div className="text-xs text-red-600">
                        Pedido mínimo: R${" "}
                        {deliveryInfo.zone.minOrder.toFixed(2)}
                      </div>
                    )}
                  </div>
                )}

                {/* Valor total da venda */}
                <div
                  className={`p-3 text-center rounded mb-3 ${
                    deliveryInfo ? "bg-blue-500 text-white" : "bg-yellow-500"
                  }`}
                >
                  <div className="text-sm">
                    {deliveryInfo
                      ? "Total com entrega"
                      : "Valor total da venda"}
                  </div>
                  <div className="text-xl font-bold">
                    R${" "}
                    {(deliveryInfo ? totalWithDelivery : subtotal).toFixed(2)}
                  </div>
                </div>

                {/* Minimum order warning */}
                {deliveryInfo && !meetsMinimumOrder && (
                  <div className="bg-red-100 border border-red-300 p-2 rounded mb-3">
                    <div className="text-xs text-red-700">
                      Adicione mais R${" "}
                      {(deliveryInfo.zone.minOrder! - subtotal).toFixed(2)} para
                      atingir o pedido mínimo
                    </div>
                  </div>
                )}

                {/* Action buttons */}
                <div className="space-y-2">
                  {/* Close Bill Button */}
                  <Button
                    onClick={() => setShowBillSplitModal(true)}
                    className="w-full bg-orange-600 hover:bg-orange-700 text-white text-sm"
                    disabled={cartItems.length === 0}
                  >
                    <Receipt className="w-4 h-4 mr-2" />
                    Fechar Conta
                  </Button>

                  {/* Payment buttons */}
                  <div className="flex gap-2">
                    <Button
                      onClick={() => setShowPaymentModal(true)}
                      className="flex-1 bg-green-600 hover:bg-green-700 text-white text-sm"
                      disabled={deliveryInfo && !meetsMinimumOrder}
                    >
                      ✓ Pagar
                    </Button>
                    <Button
                      onClick={() => setShowPaymentModal(true)}
                      className="flex-1 bg-gray-600 hover:bg-gray-700 text-white text-sm"
                      disabled={deliveryInfo && !meetsMinimumOrder}
                    >
                      $ Pagar em dinheiro
                    </Button>
                  </div>
                </div>
              </div>
            </div>

            {/* Center Panel - Item Details (Hidden on mobile) */}
            {!isMobile && (
              <div className="flex-1 p-4 bg-white">
                {selectedItem && (
                  <div className="space-y-4">
                    <div className="flex justify-between items-center mb-4">
                      <Button variant="outline" size="sm">
                        <Edit className="w-4 h-4 mr-2" />
                        Alterar para canhoto
                      </Button>
                      <Button variant="outline" size="sm">
                        Digitar código
                      </Button>
                    </div>

                    <div>
                      <label className="text-sm font-medium">Item:</label>
                      <Card className="bg-blue-600 text-white p-4 mt-2">
                        <div className="text-sm">{selectedItem.id}</div>
                        <div className="font-bold">{selectedItem.name}</div>
                        <div className="text-right text-2xl font-bold mt-2">
                          R$ {selectedItem.price.toFixed(2)}
                        </div>
                      </Card>
                    </div>

                    <div>
                      <label className="text-sm font-medium">
                        Quantidade [PC]
                      </label>
                      <Input
                        type="number"
                        value={selectedItem.quantity}
                        onChange={(e) =>
                          onUpdateQuantity(
                            selectedItem.id,
                            Number.parseFloat(e.target.value) || 0
                          )
                        }
                        className="mt-2 text-center text-lg"
                        step="0.001"
                      />
                    </div>

                    <div>
                      <label className="text-sm font-medium">
                        Valor total do item
                      </label>
                      <div className="bg-gray-100 p-4 text-center text-xl font-bold mt-2 rounded">
                        R${" "}
                        {(selectedItem.price * selectedItem.quantity).toFixed(
                          2
                        )}
                      </div>
                    </div>

                    <div className="flex gap-2 mt-6">
                      <Button className="bg-blue-600 hover:bg-blue-700">
                        <Edit className="w-4 h-4 mr-2" />
                        Alterar
                      </Button>
                      <Button
                        variant="destructive"
                        onClick={() => handleCancelItem(selectedItem)}
                      >
                        <X className="w-4 h-4 mr-2" />
                        Excluir item
                      </Button>
                    </div>
                  </div>
                )}
              </div>
            )}

            {/* Right Panel - Product Selection (Desktop only) */}
            {!isMobile && (
              <div className="w-1/2 bg-gray-100 flex flex-col">
                <ProductSelection onAddItem={handleAddItem} />
              </div>
            )}
          </div>

          {/* Comanda Selection Modal */}
          {showComandaSelection && comandas && (
            <ComandaSelectionModal
              isOpen={showComandaSelection}
              onClose={() => {
                setShowComandaSelection(false);
                setPendingItem(null);
              }}
              comandas={comandas}
              tableName={
                selectedTable?.replace("-", " ").toUpperCase() || "Mesa"
              }
              onSelectComanda={handleComandaSelection}
            />
          )}

          {/* Cancel Item Confirmation Modal */}
          <Dialog open={showCancelModal} onOpenChange={setShowCancelModal}>
            <DialogContent className="sm:max-w-md">
              <DialogHeader>
                <DialogTitle className="flex items-center gap-2 text-red-600">
                  <AlertTriangle className="w-5 h-5" />
                  Cancelar Item
                </DialogTitle>
                <DialogDescription>
                  Tem certeza que deseja remover este item do pedido?
                </DialogDescription>
              </DialogHeader>

              {itemToCancel && (
                <div className="bg-red-50 border border-red-200 rounded-lg p-4 my-4">
                  <div className="font-medium text-red-800 mb-1">
                    {itemToCancel.name.includes("(")
                      ? itemToCancel.name.split(" (")[0]
                      : itemToCancel.name}
                  </div>
                  <div className="text-sm text-red-700">
                    Quantidade: {itemToCancel.quantity.toFixed(3)} • Valor: R${" "}
                    {(itemToCancel.price * itemToCancel.quantity).toFixed(2)}
                  </div>
                </div>
              )}

              <DialogFooter className="flex gap-2">
                <Button
                  variant="outline"
                  onClick={cancelCancelItem}
                  className="flex-1 bg-transparent"
                >
                  Cancelar
                </Button>
                <Button
                  variant="destructive"
                  onClick={confirmCancelItem}
                  className="flex-1"
                >
                  <X className="w-4 h-4 mr-2" />
                  Sim, Remover
                </Button>
              </DialogFooter>
            </DialogContent>
          </Dialog>

          {/* Product Modal */}
          <ProductModal
            isOpen={showProductModal}
            onClose={() => setShowProductModal(false)}
            onAddItem={handleAddItem}
          />

          {/* Item Details Modal */}
          {showItemDetails && (
            <ItemDetailsModal
              item={showItemDetails}
              onClose={() => setShowItemDetails(null)}
            />
          )}

          {/* Payment Modal */}
          {showPaymentModal && (
            <PaymentModal
              total={deliveryInfo ? totalWithDelivery : subtotal}
              onClose={() => setShowPaymentModal(false)}
              onConfirmPayment={(payments, discount) => {
                console.log("Pagamento confirmado:", payments, discount);
                setShowPaymentModal(false);
                // Aqui você pode implementar a lógica de finalização do pagamento
              }}
            />
          )}

          {/* Bill Split Modal */}
          {showBillSplitModal && (
            <BillSplitModal
              total={deliveryInfo ? totalWithDelivery : subtotal}
              tableName={
                selectedTable?.replace("-", " ").toUpperCase() || "Mesa"
              }
              onClose={() => setShowBillSplitModal(false)}
              onSendToCashier={handleBillSplit}
            />
          )}

          {/* Table Modal */}
          {showTableModal && (
            <TableModal
              onClose={() => setShowTableModal(false)}
              onTableSelect={handleTableSelect}
            />
          )}
        </div>
      </SidebarInset>
    </SidebarProvider>
  );
}
