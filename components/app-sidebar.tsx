"use client";

import { useState, useEffect } from "react";
import {
  Sidebar,
  SidebarContent,
  SidebarHeader,
  SidebarFooter,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarRail,
  useSidebar,
} from "@/components/ui/sidebar";
import { Button } from "@/components/ui/button";
import {
  DollarSign,
  Search,
  FileText,
  X,
  ChevronLeft,
  Menu,
} from "lucide-react";

interface AppSidebarProps {
  onOpenCash: () => void;
}

export function AppSidebar({ onOpenCash }: AppSidebarProps) {
  const [currentTime, setCurrentTime] = useState(new Date());
  const { state, toggleSidebar, isMobile, setOpen } = useSidebar();
  const isCollapsed = state === "collapsed";

  // Forçar colapso no mobile
  useEffect(() => {
    if (isMobile) {
      setOpen(false); // Força colapso no mobile
    }
  }, [isMobile, setOpen]);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTime(new Date());
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  const formatTime = (date: Date) => {
    return date.toLocaleTimeString("pt-BR", {
      hour: "2-digit",
      minute: "2-digit",
    });
  };

  const formatDate = (date: Date) => {
    return date.toLocaleDateString("pt-BR", {
      weekday: "long",
      day: "2-digit",
      month: "long",
      year: "numeric",
    });
  };

  return (
    <Sidebar
      collapsible="icon"
      className="transition-all duration-300"
      variant="sidebar"
    >
      {isCollapsed ? (
        // Sidebar colapsada - apenas ícones
        <>
          <SidebarHeader className="p-4">
            <Button
              variant="ghost"
              size="sm"
              onClick={toggleSidebar}
              className="w-full flex justify-center"
            >
              <Menu className="w-5 h-5" />
            </Button>
          </SidebarHeader>

          <SidebarContent className="px-2">
            <SidebarMenu className="space-y-2">
              <SidebarMenuItem>
                <SidebarMenuButton
                  onClick={onOpenCash}
                  className="h-12 bg-blue-500 hover:bg-blue-600 text-white justify-center"
                  tooltip="F1 Vendas"
                >
                  <DollarSign className="w-5 h-5" />
                </SidebarMenuButton>
              </SidebarMenuItem>
              <SidebarMenuItem>
                <SidebarMenuButton
                  className="h-12 bg-green-500 hover:bg-green-600 text-white justify-center"
                  tooltip="F4 Consulta de Produtos"
                >
                  <Search className="w-5 h-5" />
                </SidebarMenuButton>
              </SidebarMenuItem>
              <SidebarMenuItem>
                <SidebarMenuButton
                  className="h-12 bg-gray-500 hover:bg-gray-600 text-white justify-center"
                  tooltip="F7 Consultar vendas"
                >
                  <FileText className="w-5 h-5" />
                </SidebarMenuButton>
              </SidebarMenuItem>
              <SidebarMenuItem>
                <SidebarMenuButton
                  className="h-12 bg-orange-500 hover:bg-orange-600 text-white justify-center"
                  tooltip="Cancelar Venda"
                >
                  <X className="w-5 h-5" />
                </SidebarMenuButton>
              </SidebarMenuItem>
            </SidebarMenu>
          </SidebarContent>

          {/* Footer com horário na sidebar colapsada */}
          <SidebarFooter className="p-2">
            <div className="text-center">
              <div className="text-lg font-bold">{formatTime(currentTime)}</div>
              <div className="text-xs text-gray-600">
                {currentTime.getDate()}/{currentTime.getMonth() + 1}
              </div>
            </div>
          </SidebarFooter>
        </>
      ) : (
        // Sidebar expandida - layout reorganizado
        <>
          <SidebarHeader className="p-6">
            <div className="flex justify-between items-center mb-6">
              {/* Logo da loja no topo */}
              <div className="text-center flex-1">
                <div className="w-16 h-16 bg-orange-500 rounded-full flex items-center justify-center mx-auto mb-3">
                  <div className="text-2xl">🍔</div>
                </div>
                <div className="text-xl font-bold text-orange-600">
                  Mundo Burguer
                </div>
                <div className="text-sm text-gray-500">Sistema PDV</div>
              </div>
              <Button variant="ghost" size="sm" onClick={toggleSidebar}>
                <ChevronLeft className="w-4 h-4" />
              </Button>
            </div>
          </SidebarHeader>

          <SidebarContent className="px-6">
            <SidebarMenu className="space-y-3">
              <SidebarMenuItem>
                <SidebarMenuButton
                  onClick={onOpenCash}
                  className="h-16 bg-blue-500 hover:bg-blue-600 text-white font-bold text-lg justify-center"
                >
                  <DollarSign className="w-6 h-6 mr-2" />
                  F1 Vendas
                </SidebarMenuButton>
              </SidebarMenuItem>
              <SidebarMenuItem>
                <SidebarMenuButton className="h-16 bg-green-500 hover:bg-green-600 text-white font-bold text-lg justify-center">
                  <Search className="w-6 h-6 mr-2" />
                  F4 Consulta de Produtos
                </SidebarMenuButton>
              </SidebarMenuItem>
              <SidebarMenuItem>
                <SidebarMenuButton className="h-16 bg-gray-500 hover:bg-gray-600 text-white font-bold text-lg justify-center">
                  <FileText className="w-6 h-6 mr-2" />
                  F7 Consultar vendas
                </SidebarMenuButton>
              </SidebarMenuItem>
              <SidebarMenuItem>
                <SidebarMenuButton className="h-16 bg-orange-500 hover:bg-orange-600 text-white font-bold text-lg justify-center">
                  <X className="w-6 h-6 mr-2" />
                  Cancelar Venda
                </SidebarMenuButton>
              </SidebarMenuItem>
            </SidebarMenu>
          </SidebarContent>

          {/* Footer com horário e data */}
          <SidebarFooter className="p-6">
            <div className="text-center">
              <div className="text-4xl font-bold mb-2">
                {formatTime(currentTime)}
              </div>
              <div className="text-sm text-gray-600">
                {formatDate(currentTime)}
              </div>
            </div>
          </SidebarFooter>
        </>
      )}

      <SidebarRail />
    </Sidebar>
  );
}
