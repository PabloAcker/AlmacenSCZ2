"use client";

import { useEffect, useState } from "react";
import { api } from "@/lib/axios";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { CajaAperturaModal } from "@/components/CajaAperturaModal";
import { CajaCierreModal } from "@/components/CajaCierreModal";
import { MovimientoForm } from "@/components/MovimientoForm";
import { CajaResumen } from "@/components/CajaResumen";
import { CajaHistorialModal } from "@/components/CajaHistorialModal";
import { ClientSidebar } from "@/components/ClientSidebar";
import { CashRegisterSession, CashMovement } from "@/types";

export default function CajaChicaPage() {
  const [sessions, setSessions] = useState<CashRegisterSession[]>([]);
  const [activeSession, setActiveSession] = useState<CashRegisterSession | null>(null);
  const [showAperturaModal, setShowAperturaModal] = useState(false);
  const [showCierreModal, setShowCierreModal] = useState(false);
  const [showMovimientoModal, setShowMovimientoModal] = useState(false);
  const [tipoMovimiento, setTipoMovimiento] = useState<"income" | "expense">("income");

  const [showHistorialModal, setShowHistorialModal] = useState(false);
  const [selectedMovements, setSelectedMovements] = useState<CashMovement[]>([]);
  const [selectedSessionId, setSelectedSessionId] = useState<number | null>(null);

  const fetchSessions = async () => {
    try {
      const res = await api.get("/cash-register-sessions");
      setSessions(res.data);
      
      console.log("Muestra de sesión:", res.data?.[0]);
      console.log("Usuario de la sesión 0:", res.data?.[0]?.user);

      const active = res.data.find((s: CashRegisterSession) => !s.closed_at);
      setActiveSession(active || null);
    } catch {
      toast.error("Error al cargar sesiones");
    }
  };

  useEffect(() => {
    fetchSessions();
  }, []);

  const totalCalculado = activeSession
    ? activeSession.cashMovements.reduce((acc, mov) => {
        return acc + (mov.type === "income" ? Number(mov.amount) : -Number(mov.amount));
      }, Number(activeSession.opening_amount) || 0)
    : 0;

  const handleOpenHistorial = (sessionId: number) => {
    const session = sessions.find((s) => s.id === sessionId);
    if (session) {
      setSelectedMovements(session.cashMovements || []);
      setSelectedSessionId(sessionId);
      setShowHistorialModal(true);
    }
  };

  return (
    <div className="flex min-h-screen">
      <ClientSidebar />
      <main className="flex-1 p-6">
        <h1 className="text-3xl font-bold mb-4">Caja Chica</h1>

        <div className="flex justify-end mb-6">
          {activeSession ? (
            <Button onClick={() => setShowCierreModal(true)}>Cerrar Caja</Button>
          ) : (
            <Button onClick={() => setShowAperturaModal(true)}>Abrir Caja</Button>
          )}
        </div>

        {activeSession ? (
          <>
            <div className="flex gap-4 mb-6">
              <Button
                variant="secondary"
                onClick={() => {
                  setTipoMovimiento("income");
                  setShowMovimientoModal(true);
                }}
              >
                Registrar Ingreso
              </Button>

              <Button
                variant="default"
                onClick={() => {
                  setTipoMovimiento("expense");
                  setShowMovimientoModal(true);
                }}
              >
                Registrar Egreso
              </Button>
            </div>

            <MovimientoForm
              open={showMovimientoModal}
              onClose={() => setShowMovimientoModal(false)}
              sessionId={activeSession.id}
              type={tipoMovimiento}
              onSuccess={fetchSessions}
            />

            <CajaResumen
              sessions={sessions}
              movements={activeSession.cashMovements}
              activeSessionId={activeSession.id}
              onHistorialClick={handleOpenHistorial}
            />
          </>
        ) : (
          <p className="text-muted-foreground italic">
            No hay una sesión de caja activa. Abre una nueva sesión para registrar movimientos.
          </p>
        )}

        {showAperturaModal && (
          <CajaAperturaModal
            open={showAperturaModal}
            onClose={() => setShowAperturaModal(false)}
            onSuccess={fetchSessions}
          />
        )}

        {showCierreModal && activeSession && (
          <CajaCierreModal
            open={showCierreModal}
            sessionId={activeSession.id}
            totalCalculado={totalCalculado}
            onClose={() => setShowCierreModal(false)}
            onSuccess={fetchSessions}
          />
        )}

        {showHistorialModal && (
          <CajaHistorialModal
            open={showHistorialModal}
            onClose={() => setShowHistorialModal(false)}
            movements={selectedMovements}
            sessionId={selectedSessionId || 0}
          />
        )}
      </main>
    </div>
  );
}
