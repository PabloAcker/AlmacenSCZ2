"use client";

import { CashRegisterSession, CashMovement } from "@/types";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

interface CajaResumenProps {
  sessions: CashRegisterSession[];
  movements: CashMovement[];
  activeSessionId: number;
  onHistorialClick?: (sessionId: number) => void;
}

export function CajaResumen({
  sessions,
  movements,
  onHistorialClick,
}: CajaResumenProps) {
  const getUserName = (s: CashRegisterSession): string => {
    const u = s.user as
      | (Record<string, string | number | undefined>)
      | undefined;

    if (!u) return "—";

    // 1) Intentos directos: las más típicas
    const direct =
      (u["name"] as string) ||
      (u["full_name"] as string) ||
      (u["fullName"] as string) ||
      (u["display_name"] as string) ||
      (u["username"] as string) ||
      (u["email"] as string);

    if (direct && direct.trim()) return direct;

    // 2) Compuestos (first/last o nombre/apellido)
    const composed1 = [u["first_name"], u["last_name"]]
      .filter(Boolean)
      .join(" ")
      .trim();
    if (composed1) return composed1;

    const composed2 = [u["nombre"], u["apellido"]]
      .filter(Boolean)
      .join(" ")
      .trim();
    if (composed2) return composed2;

    // 3) Último recurso: muestra el id
    return u["id"] ? `#${u["id"]}` : "—";
  };

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-lg font-semibold mb-2">Últimas Sesiones</h2>
        <div className="border rounded-md overflow-hidden text-sm">
          <table className="min-w-full">
            <thead className="bg-muted text-muted-foreground">
              <tr>
                <th className="p-2 text-left border-b">ID</th>
                <th className="p-2 text-left border-b">Inicio</th>
                <th className="p-2 text-left border-b">Final</th>
                <th className="p-2 text-left border-b">Inicial</th>
                <th className="p-2 text-left border-b">Final</th>
                <th className="p-2 text-left border-b">Estado</th>
                <th className="p-2 text-left border-b">Usuario</th>
                <th className="p-2 text-left border-b">Historial</th>
              </tr>
            </thead>
            <tbody>
              {sessions.map((s) => (
                <tr key={s.id} className="border-t">
                  <td className="p-2">{s.id}</td>
                  <td className="p-2">
                    {s.opened_at ? new Date(s.opened_at).toLocaleString() : "—"}
                  </td>
                  <td className="p-2">
                    {s.closed_at ? new Date(s.closed_at).toLocaleString() : "—"}
                  </td>
                  <td className="p-2">
                    {s.opening_amount != null
                      ? `Bs. ${Number(s.opening_amount).toFixed(2)}`
                      : "—"}
                  </td>
                  <td className="p-2">
                    {s.closing_amount != null
                      ? `Bs. ${Number(s.closing_amount).toFixed(2)}`
                      : "—"}
                  </td>
                  <td className="p-2">
                    <Badge variant={s.closing_amount ? "default" : "outline"}>
                      {s.closing_amount ? "Cerrada" : "Abierta"}
                    </Badge>
                  </td>
                  <td className="p-2">{getUserName(s)}</td>
                  <td className="p-2">
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => onHistorialClick?.(s.id)}
                    >
                      Ver
                    </Button>
                  </td>
                </tr>
              ))}
              {sessions.length === 0 && (
                <tr>
                  <td colSpan={8} className="text-center py-4 text-muted-foreground">
                    No hay sesiones registradas.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      <div>
        <h2 className="text-lg font-semibold mb-2">Movimientos</h2>
        <div className="border rounded-md overflow-hidden text-sm">
          <table className="min-w-full">
            <thead className="bg-muted text-muted-foreground">
              <tr>
                <th className="p-2 text-left border-b">Fecha</th>
                <th className="p-2 text-left border-b">Tipo</th>
                <th className="p-2 text-left border-b">Monto</th>
                <th className="p-2 text-left border-b">Descripción</th>
              </tr>
            </thead>
            <tbody>
              {movements.map((m) => (
                <tr key={m.id} className="border-t">
                  <td className="p-2">
                    {m.timestamp ? new Date(m.timestamp).toLocaleString() : "—"}
                  </td>
                  <td className="p-2 capitalize">{m.type}</td>
                  <td className="p-2">Bs. {Number(m.amount).toFixed(2)}</td>
                  <td className="p-2">{m.description}</td>
                </tr>
              ))}
              {movements.length === 0 && (
                <tr>
                  <td colSpan={4} className="text-center py-4 text-muted-foreground">
                    No hay movimientos registrados.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
