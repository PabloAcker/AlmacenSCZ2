"use client";

import { useRouter, usePathname } from "next/navigation";
import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import {
  Home,
  ShoppingCart,
  Users,
  DollarSign,
  UserCog,
  Building2,
  LogOut,
  BarChart2,
} from "lucide-react";
import {
  AlertDialog,
  AlertDialogTrigger,
  AlertDialogContent,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogFooter,
  AlertDialogCancel,
  AlertDialogAction,
  AlertDialogDescription,
} from "@/components/ui/alert-dialog";

import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";

export function ClientSidebar() {
  const router = useRouter();
  const pathname = usePathname();
  const [showLogoutDialog, setShowLogoutDialog] = useState(false);
  const [isAdmin, setIsAdmin] = useState(false);

  useEffect(() => {
    const rol = localStorage.getItem("rol");
    setIsAdmin(rol === "admin");
  }, []);

  const isActive = (path: string) => pathname === path;

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("rol");

    setShowLogoutDialog(true);

    setTimeout(() => {
      setShowLogoutDialog(false);
      router.push("/");
    }, 1500);
  };

  return (
    <div className="min-h-screen w-64 bg-pink-100 p-4 border-r text-sm flex flex-col justify-between">
      <nav className="flex flex-col gap-2">
        <Button
          variant={isActive("/cajero/inventario") ? "default" : "ghost"}
          onClick={() => router.push("/cajero/inventario")}
          className="justify-start"
        >
          <Home className="w-4 h-4 mr-2" />
          Inventario
        </Button>

        <Button
          variant={isActive("/cajero/ventas") ? "default" : "ghost"}
          onClick={() => router.push("/cajero/ventas")}
          className="justify-start"
        >
          <ShoppingCart className="w-4 h-4 mr-2" />
          Ventas
        </Button>

        <Button
          variant={isActive("/cajero/usuarios") ? "default" : "ghost"}
          onClick={() => router.push("/cajero/usuarios")}
          className="justify-start"
        >
          <Users className="w-4 h-4 mr-2" />
          Usuarios y Roles
        </Button>

        <Button
          variant={isActive("/cajero/proveedores") ? "default" : "ghost"}
          onClick={() => router.push("/cajero/proveedores")}
          className="justify-start"
        >
          <Building2 className="w-4 h-4 mr-2" />
          Proveedores y Compras
        </Button>

        <Button
          variant={isActive("/cajero/caja-chica") ? "default" : "ghost"}
          onClick={() => router.push("/cajero/caja-chica")}
          className="justify-start"
        >
          <DollarSign className="w-4 h-4 mr-2" />
          Caja Chica
        </Button>

        {isAdmin && (
          <Button
            variant={isActive("/cajero/dashboard") ? "default" : "ghost"}
            onClick={() => router.push("/cajero/dashboard")}
            className="justify-start"
          >
            <BarChart2 className="w-4 h-4 mr-2" />
            Dashboard
          </Button>
        )}

        <Button
          variant={isActive("/cajero/perfil") ? "default" : "ghost"}
          onClick={() => router.push("/cajero/perfil")}
          className="justify-start mt-4"
        >
          <UserCog className="w-4 h-4 mr-2" />
          Perfil
        </Button>
      </nav>

      <div className="mt-6">
        <AlertDialog>
          <AlertDialogTrigger asChild>
            <Button className="justify-start w-full text-destructive">
              <LogOut className="w-4 h-4 mr-2" />
              Cerrar sesión
            </Button>
          </AlertDialogTrigger>
          <AlertDialogContent>
            <AlertDialogHeader>
              <AlertDialogTitle>¿Estás seguro de cerrar sesión?</AlertDialogTitle>
              <AlertDialogDescription>
                Esta acción cerrará tu sesión actual y volverás al inicio.
              </AlertDialogDescription>
            </AlertDialogHeader>
            <AlertDialogFooter>
              <AlertDialogCancel>Cancelar</AlertDialogCancel>
              <AlertDialogAction onClick={handleLogout}>
                Cerrar sesión
              </AlertDialogAction>
            </AlertDialogFooter>
          </AlertDialogContent>
        </AlertDialog>
      </div>

      <Dialog open={showLogoutDialog} onOpenChange={setShowLogoutDialog}>
        <DialogContent className="max-w-sm">
          <DialogHeader>
            <DialogTitle>Sesión cerrada correctamente</DialogTitle>
          </DialogHeader>
        </DialogContent>
      </Dialog>
    </div>
  );
}
