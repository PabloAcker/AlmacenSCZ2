"use client";

import { useState } from "react";
import axios from "axios";
import { api } from "@/lib/axios";
import { useRouter } from "next/navigation";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Eye, EyeOff } from "lucide-react";

type LoginResponse = {
  access_token: string;
  role: string;
  user_id: number;
  user_name?: string;
  username?: string;
};

type ErrorPayload = {
  message?: string | string[];
  error?: string;
};

export default function LoginPage() {
  const router = useRouter();
  const [username, setUsername] = useState("");
  const [passwordPlain, setPasswordPlain] = useState("");
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [showPassword, setShowPassword] = useState(false);

  const handleLogin = async () => {
    setError("");
    setSuccess("");

    try {
      // Tipamos la respuesta del login
      const res = await api.post<LoginResponse>(`/auth/login`, {
        username,
        password_hash: passwordPlain,
      });

      const { access_token, role, user_id, user_name, username: apiUsername } =
        res.data;

      // Limpiar y guardar sesión
      localStorage.clear();
      localStorage.setItem("token", String(access_token || ""));
      localStorage.setItem("rol", String(role || ""));
      localStorage.setItem("user_id", String(user_id || ""));

      const resolvedName = user_name || apiUsername || username || "";
      localStorage.setItem(
        "user",
        JSON.stringify({
          id: Number(user_id),
          name: resolvedName,
          role: role || "",
        })
      );

      setSuccess("Inicio de sesión exitoso");
      router.push("/cajero/ventas");
    } catch (err) {
      // Tipamos el error de Axios para evitar any
      if (axios.isAxiosError<ErrorPayload>(err)) {
        const data = err.response?.data;
        let msg = "Credenciales incorrectas";

        if (typeof data?.message === "string") msg = data.message;
        else if (Array.isArray(data?.message)) msg = data.message.join(", ");
        else if (typeof data?.error === "string") msg = data.error;

        setError(msg);
      } else {
        setError("Error al iniciar sesión");
      }
    }
  };

  return (
    <main className="relative min-h-screen flex items-center justify-center bg-[#fff1f2] text-foreground px-4">
      {/* Fondo SVG decorativo */}
      <svg
        className="absolute inset-0 w-full h-full opacity-20"
        xmlns="http://www.w3.org/2000/svg"
        width="100%"
        height="100%"
      >
        <defs>
          <pattern
            id="lines"
            width="40"
            height="40"
            patternUnits="userSpaceOnUse"
            patternTransform="rotate(45)"
          >
            <line x1="0" y1="0" x2="0" y2="40" stroke="#fca5a5" strokeWidth="2" />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#lines)" />
      </svg>

      {/* Card del login */}
      <div className="relative z-10 bg-white/80 backdrop-blur-md p-6 rounded-lg shadow-md w-full max-w-md">
        <h1 className="text-2xl font-bold text-center mb-4">¡Bienvenido de nuevo!</h1>
        <div className="flex items-center justify-center mb-6">
          <div className="flex-1 h-px bg-muted mx-2" />
          <h2 className="text-sm text-muted-foreground font-medium">Ingresa al sistema</h2>
          <div className="flex-1 h-px bg-muted mx-2" />
        </div>

        <Input
          type="text"
          placeholder="Nombre de usuario"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
          className="mb-3"
        />

        <div className="relative mb-4">
          <Input
            type={showPassword ? "text" : "password"}
            placeholder="Contraseña"
            value={passwordPlain}
            onChange={(e) => setPasswordPlain(e.target.value)}
          />
          <button
            type="button"
            onClick={() => setShowPassword(!showPassword)}
            className="absolute right-2 top-2.5 text-muted-foreground hover:text-foreground transition-colors"
          >
            {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
          </button>
        </div>

        <Button className="w-full" onClick={handleLogin}>
          Continuar
        </Button>

        {success && (
          <p className="text-green-600 text-sm mt-2 text-center">{success}</p>
        )}
        {error && (
          <p className="text-red-500 text-sm mt-2 text-center">{error}</p>
        )}
      </div>
    </main>
  );
}
