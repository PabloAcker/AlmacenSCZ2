"use client";

import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";

export default function HomePage() {
  const router = useRouter();

  return (
    <main className="relative min-h-screen flex items-center justify-center px-4 text-foreground bg-[#fff1f2]">
      {/* Fondo SVG decorativo */}
      <svg
        className="absolute inset-0 w-full h-full opacity-20"
        xmlns="http://www.w3.org/2000/svg"
        width="100%"
        height="100%"
      >
        <defs>
          <pattern
            id="circles"
            x="0"
            y="0"
            width="40"
            height="40"
            patternUnits="userSpaceOnUse"
          >
            <circle cx="5" cy="5" r="2" fill="#fca5a5" />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#circles)" />
      </svg>

      {/* Contenido */}
      <div className="relative z-10 bg-white/80 backdrop-blur-md shadow-lg border border-border rounded-xl p-8 max-w-md w-full text-center space-y-6">
        <h1 className="text-3xl font-bold">Bienvenido al Inventario</h1>
        <Button
          onClick={() => router.push("/auth/login")}
          className="w-full"
        >
          Ingresar
        </Button>
      </div>
    </main>
  );
}
