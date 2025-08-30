// src/app/cajero/dashboard/page.tsx
"use client";

import { useEffect, useMemo, useState } from "react";
import { ClientSidebar } from "@/components/ClientSidebar";
import { Button } from "@/components/ui/button";
import { Chart as ChartJS, registerables } from "chart.js";
import { Bar, Pie, Line } from "react-chartjs-2";
import { api } from "@/lib/axios";
import * as XLSX from "xlsx";
import { saveAs } from "file-saver";

ChartJS.register(...registerables);

// ---- Tipos de los endpoints existentes ----
type MonthlySalesByCategory = { category: string; total: number };
type TopProducts = { name: string; quantity: number };
type StockByCategory = { category: string; stock: number };
type MonthlyEarnings = { month: string; earnings: number };
type CashFlowMonthly = { month: string; ingresos: number; egresos: number };

type SessionLite = {
  id: number;
  user?: { id: number; username: string } | null;
};

type CashMovementResp = {
  id: number;
  type: "income" | "expense";
  description: string | null;
  amount: string | number | null; // numeric PG puede llegar como string
  timestamp: string; // ISO
  session: SessionLite | null;
};

export default function AdminDashboard() {
  const [salesByCategory, setSalesByCategory] = useState<MonthlySalesByCategory[]>([]);
  const [topProducts, setTopProducts] = useState<TopProducts[]>([]);
  const [stockData, setStockData] = useState<StockByCategory[]>([]);
  const [earnings, setEarnings] = useState<MonthlyEarnings[]>([]);
  const [cashFlowMonthly, setCashFlowMonthly] = useState<CashFlowMonthly[]>([]);

  // nuevos estados para movimientos/usuarios/sesiones
  const [cashMovements, setCashMovements] = useState<CashMovementResp[]>([]);
  const [sessions, setSessions] = useState<SessionLite[]>([]); // opcional; si existe endpoint

  useEffect(() => {
    api.get("/dashboard/sales-by-category").then((res) => setSalesByCategory(res.data));
    api.get("/dashboard/top-products").then((res) => setTopProducts(res.data));
    api.get("/dashboard/stock-by-category").then((res) => setStockData(res.data));
    api.get("/dashboard/monthly-earnings").then((res) => setEarnings(res.data));
    api.get("/dashboard/cash-flow").then((res) => setCashFlowMonthly(res.data));

    // datos para agrupado por usuario/día
    api.get("/cash-movements").then((res) => setCashMovements(res.data));

    // Intento opcional de traer sesiones con su usuario para mapear session_id → usuario
    // Si no existe este endpoint, se ignora silenciosamente.
    api
      .get("/cash-register-sessions")
      .then((res) => {
        const list = res.data as Array<{ id: number; user?: { id: number; username: string } | null }>;
        setSessions(list);
      })
      .catch(() => {
        // sin sesiones disponibles; usamos solo /users + movimientos.session.user si viene
      });
  }, []);

  // --------- Utilidades y mapas ---------
  const safeNumber = (v: string | number | null | undefined): number =>
    v == null ? 0 : typeof v === "string" ? Number(v) : v;

  const fmtDateKey = (iso: string): string => {
    const d = new Date(iso);
    const y = d.getFullYear();
    const m = `${d.getMonth() + 1}`.padStart(2, "0");
    const day = `${d.getDate()}`.padStart(2, "0");
    return `${y}-${m}-${day}`;
  };

  const sessionUserMap = useMemo(() => {
    const m = new Map<number, string>();
    sessions.forEach((s) => {
      if (s.user && typeof s.user.id === "number") {
        m.set(s.id, s.user.username);
      }
    });
    return m;
  }, [sessions]);

  const resolveUsername = (s: SessionLite | null): string => {
    if (!s) return "Sin usuario";
    if (s.user?.username) return s.user.username;
    const bySession = sessionUserMap.get(s.id);
    if (bySession) return bySession;
    return "Sin usuario";
  };

  // ---------- Agrupado por día y usuario ----------
  type DayUserAgg = {
    [date: string]: {
      [username: string]: {
        ingresos: number;
        egresos: number;
        movimientos: Array<{
          id: number;
          hora: string;
          tipo: "income" | "expense";
          monto: number;
          descripcion: string | null;
          sessionId: number | null;
        }>;
      };
    };
  };

  const dayUserAgg: DayUserAgg = useMemo(() => {
    const agg: DayUserAgg = {};
    for (const m of cashMovements) {
      const dateKey = fmtDateKey(m.timestamp);
      const username = resolveUsername(m.session);
      const monto = safeNumber(m.amount);
      const hora = new Date(m.timestamp).toLocaleTimeString("es-BO", { hour: "2-digit", minute: "2-digit" });

      if (!agg[dateKey]) agg[dateKey] = {};
      if (!agg[dateKey][username]) agg[dateKey][username] = { ingresos: 0, egresos: 0, movimientos: [] };

      if (m.type === "income") agg[dateKey][username].ingresos += monto;
      else agg[dateKey][username].egresos += monto;

      agg[dateKey][username].movimientos.push({
        id: m.id,
        hora,
        tipo: m.type,
        monto,
        descripcion: m.description ?? null,
        sessionId: m.session?.id ?? null,
      });
    }
    return agg;
  }, [cashMovements, sessionUserMap]);

  // ---------- Datos para gráfico diario por usuario (apilado) ----------
  const dailyUserChart = useMemo(() => {
    const dates = Object.keys(dayUserAgg).sort();
    const userSet = new Set<string>();
    dates.forEach((d) => Object.keys(dayUserAgg[d]).forEach((u) => userSet.add(u)));
    const userList = Array.from(userSet);

    const datasets = userList.map((username) => {
      const data = dates.map((date) => {
        const u = dayUserAgg[date][username];
        if (!u) return 0;
        return u.ingresos - u.egresos; // neto por día
      });
      return {
        label: username,
        data,
        backgroundColor: undefined as unknown as string, // sin color fijo; ChartJS asignará por defecto
        stack: "neto",
      };
    });

    return { labels: dates, datasets };
  }, [dayUserAgg]);

  // ---------- Exportar Excel ----------
  const exportToExcel = () => {
    const workbook = XLSX.utils.book_new();

    // 1. Ventas por categoría
    const sheet1 = XLSX.utils.json_to_sheet(
      salesByCategory.map((s) => ({ Categoría: s.category, "Total (Bs)": Number(s.total).toFixed(2) }))
    );
    XLSX.utils.book_append_sheet(workbook, sheet1, "Ventas por categoría");

    // 2. Top productos
    const sheet2 = XLSX.utils.json_to_sheet(
      topProducts.map((p) => ({ Producto: p.name, "Cantidad Vendida": p.quantity }))
    );
    XLSX.utils.book_append_sheet(workbook, sheet2, "Productos más vendidos");

    // 3. Stock por categoría
    const sheet3 = XLSX.utils.json_to_sheet(stockData.map((s) => ({ Categoría: s.category, Stock: s.stock })));
    XLSX.utils.book_append_sheet(workbook, sheet3, "Stock por categoría");

    // 4. Ganancias mensuales
    const sheet4 = XLSX.utils.json_to_sheet(
      earnings.map((e) => ({ Mes: e.month, "Ganancias (Bs)": Number(e.earnings).toFixed(2) }))
    );
    XLSX.utils.book_append_sheet(workbook, sheet4, "Ganancias mensuales");

    // 5. Flujo de caja (mensual)
    const sheet5 = XLSX.utils.json_to_sheet(
      cashFlowMonthly.map((c) => ({
        Mes: c.month,
        "Ingresos (Bs)": Number(c.ingresos).toFixed(2),
        "Egresos (Bs)": Number(c.egresos).toFixed(2),
      }))
    );
    XLSX.utils.book_append_sheet(workbook, sheet5, "Movimientos de caja (mensual)");

    // 6. Movimientos detalle plano
    const sheet6 = XLSX.utils.json_to_sheet(
      cashMovements.map((m) => ({
        Fecha: fmtDateKey(m.timestamp),
        Hora: new Date(m.timestamp).toLocaleTimeString("es-BO"),
        Usuario: resolveUsername(m.session),
        Tipo: m.type === "income" ? "Ingreso" : "Egreso",
        "Monto (Bs)": safeNumber(m.amount),
        Descripción: m.description ?? "",
        "ID Sesión": m.session?.id ?? "",
        "ID Movimiento": m.id,
      }))
    );
    XLSX.utils.book_append_sheet(workbook, sheet6, "Movimientos de caja (detalle)");

    // 7. Movimientos por Usuario-Día (seccionado con subtotales)
    const rows: Array<Record<string, string | number>> = [];
    const dates = Object.keys(dayUserAgg).sort();
    for (const date of dates) {
      rows.push({
        Día: date,
        Usuario: "",
        Tipo: "",
        "Monto (Bs)": "",
        Descripción: "",
        Hora: "",
        Sesión: "",
      });

      const usersInDay = Object.keys(dayUserAgg[date]).sort();
      let totalDia = 0;

      for (const username of usersInDay) {
        const section = dayUserAgg[date][username];
        const subtotalUsuario = section.ingresos - section.egresos;
        totalDia += subtotalUsuario;

        rows.push({ Día: "", Usuario: username, Tipo: "", "Monto (Bs)": "", Descripción: "", Hora: "", Sesión: "" });
        for (const mv of section.movimientos) {
          rows.push({
            Día: "",
            Usuario: "",
            Tipo: mv.tipo === "income" ? "Ingreso" : "Egreso",
            "Monto (Bs)": mv.monto,
            Descripción: mv.descripcion ?? "",
            Hora: mv.hora,
            Sesión: mv.sessionId ?? "",
          });
        }
        rows.push({
          Día: "",
          Usuario: `Subtotal ${username}`,
          Tipo: "",
          "Monto (Bs)": subtotalUsuario,
          Descripción: "",
          Hora: "",
          Sesión: "",
        });
        rows.push({ Día: "", Usuario: "", Tipo: "", "Monto (Bs)": "", Descripción: "", Hora: "", Sesión: "" });
      }

      rows.push({
        Día: `TOTAL ${date}`,
        Usuario: "",
        Tipo: "",
        "Monto (Bs)": totalDia,
        Descripción: "",
        Hora: "",
        Sesión: "",
      });
      rows.push({ Día: "", Usuario: "", Tipo: "", "Monto (Bs)": "", Descripción: "", Hora: "", Sesión: "" });
    }

    const sheet7 = XLSX.utils.json_to_sheet(rows, { skipHeader: false });
    XLSX.utils.book_append_sheet(workbook, sheet7, "Caja usuario-día");

    const excelBuffer = XLSX.write(workbook, { bookType: "xlsx", type: "array" });
    const fileBlob = new Blob([excelBuffer], { type: "application/octet-stream" });
    saveAs(fileBlob, `reporte-dashboard-${new Date().toISOString().slice(0, 10)}.xlsx`);
  };

  return (
    <div className="flex min-h-screen bg-[#fff9f9]">
      <ClientSidebar />
      <main className="flex-1 p-6 overflow-auto">
        <div className="flex justify-between items-center mb-6">
          <div>
            <h1 className="text-3xl font-bold">Panel de administración</h1>
            <p className="text-muted-foreground">Bienvenido, Admin</p>
          </div>
          <Button onClick={exportToExcel}>Exportar Reporte</Button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-2 gap-6">
          {/* 1. Ventas por categoría */}
          <div className="bg-white p-4 rounded shadow border">
            <h2 className="font-semibold mb-2">Ventas por categoría</h2>
            <Bar
              data={{
                labels: salesByCategory.map((d) => d.category),
                datasets: [
                  {
                    label: "Total ventas (Bs)",
                    data: salesByCategory.map((d) => d.total),
                    backgroundColor: "#6C63FF",
                  },
                ],
              }}
            />
          </div>

          {/* 2. Productos más vendidos */}
          <div className="bg-white p-4 rounded shadow border">
            <h2 className="font-semibold mb-2">Productos más vendidos</h2>
            <Bar
              data={{
                labels: topProducts.map((p) => p.name),
                datasets: [
                  {
                    label: "Cantidad vendida",
                    data: topProducts.map((p) => p.quantity),
                    backgroundColor: "#34D399",
                  },
                ],
              }}
              options={{ indexAxis: "y" }}
            />
          </div>

          {/* 3. Stock por categoría */}
          <div className="bg-white p-4 rounded shadow border">
            <h2 className="font-semibold mb-2">Stock actual por categoría</h2>
            <Pie
              data={{
                labels: stockData.map((s) => s.category),
                datasets: [
                  {
                    data: stockData.map((s) => s.stock),
                    backgroundColor: ["#6C63FF", "#34D399", "#FBBF24", "#F87171"],
                  },
                ],
              }}
            />
          </div>

          {/* 4. Ganancias mensuales */}
          <div className="bg-white p-4 rounded shadow border">
            <h2 className="font-semibold mb-2">Ganancias mensuales estimadas</h2>
            <Line
              data={{
                labels: earnings.map((e) => e.month),
                datasets: [
                  {
                    label: "Ganancias (Bs)",
                    data: earnings.map((e) => e.earnings),
                    borderColor: "#6C63FF",
                    backgroundColor: "#6C63FF40",
                    fill: true,
                  },
                ],
              }}
            />
          </div>

          {/* 5. Movimientos de caja (mensual) – se mantiene */}
          <div className="bg-white p-4 rounded shadow border">
            <h2 className="font-semibold mb-2">Movimientos de caja (mensual)</h2>
            <Bar
              data={{
                labels: cashFlowMonthly.map((c) => c.month),
                datasets: [
                  {
                    label: "Ingresos",
                    data: cashFlowMonthly.map((c) => c.ingresos),
                    backgroundColor: "#34D399",
                  },
                  {
                    label: "Egresos",
                    data: cashFlowMonthly.map((c) => c.egresos),
                    backgroundColor: "#F87171",
                  },
                ],
              }}
            />
          </div>

          {/* 6. Movimientos de caja por día y usuario (NUEVO) */}
          <div className="bg-white p-4 rounded shadow border md:col-span-2">
            <h2 className="font-semibold mb-2">Movimientos de caja por día y usuario (neto)</h2>
            <Bar
              data={dailyUserChart}
              options={{
                responsive: true,
                plugins: {
                  tooltip: {
                    callbacks: {
                      label: (ctx) => {
                        const label = ctx.dataset.label ?? "";
                        const val = ctx.parsed.y ?? 0;
                        return `${label}: Bs. ${Number(val).toFixed(2)}`;
                      },
                    },
                  },
                },
                scales: {
                  x: { stacked: true },
                  y: {
                    stacked: true,
                    ticks: {
                      callback: (v) => `Bs. ${Number(v as number).toFixed(0)}`,
                    },
                  },
                },
              }}
            />
          </div>
        </div>
      </main>
    </div>
  );
}
