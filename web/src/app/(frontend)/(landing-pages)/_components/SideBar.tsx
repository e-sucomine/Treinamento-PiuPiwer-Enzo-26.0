import {
  SidebarProvider,
  Sidebar,
  SidebarContent,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
  SidebarInset,
  SidebarTrigger
} from "@/components/ui/sidebar"

import LandingPagesNav from "@/components/base/nav/InitialNav"
import { House, User } from 'lucide-react';
import { UserRound } from 'lucide-react';
import Link from "next/link";

export default function LayoutWithSidebar({ 
  children,
  isLogged 
}: { 
  children: React.ReactNode 
  isLogged: boolean
}) {
  return (
    <SidebarProvider>
      <Sidebar collapsible="icon" className="border-gray-200">
        <SidebarContent className="bg-white px-2">
          <SidebarMenu className="flex items-center">
            <SidebarMenuItem className="py-3 w-full text-blue-500 text-xl">
                piupiwer
            </SidebarMenuItem>

            <SidebarMenuItem className="w-full">
              <SidebarMenuButton className="font-sans flex flex-row hover:border-b hover:border-gray-200">
                 <House />
                 <Link href="/">
                  Início
                </Link>
              </SidebarMenuButton>
            </SidebarMenuItem>

            <SidebarMenuItem className="w-full">
              <SidebarMenuButton asChild className="font-sans hover:border-b hover:border-gray-200">
                <Link href="/perfil">
                  <UserRound className="size-4" />
                  <span>Perfil</span>
                </Link>
              </SidebarMenuButton>
            </SidebarMenuItem>
          </SidebarMenu>
        </SidebarContent>
      </Sidebar>

      <SidebarInset>
        {/* botão de abrir/fechar */}
        <div className="flex items-center gap-4 px-4 border-b border-gray-200 bg-gray-50">
          <SidebarTrigger className="h-8 w-8 rounded-md hover:bg-yellow-300 transition"/>
      
          <div className="flex-1">
            <LandingPagesNav isLogged={isLogged} />
          </div>
        </div>

        {children}
      </SidebarInset>
    </SidebarProvider>
  )
}