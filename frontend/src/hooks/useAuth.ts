"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";

interface AuthUser {
  id: number;
  name: string;
  role: string;
}

export function useAuth(requiredRoles?: string[]) {
  const pathname = usePathname();
  const [user, setUser] = useState<AuthUser | null>(null);
  const [loading, setLoading] = useState(true);
  const [unauthorized, setUnauthorized] = useState(false);

  useEffect(() => {
    try {
      const userData = localStorage.getItem("user");

      if (!userData || userData.trim() === "") {
        setUnauthorized(true);
        setUser(null);
        return;
      }

      const parsed = JSON.parse(userData);

      // Verifica que tenga estructura válida
      if (!parsed.id || !parsed.name || !parsed.role) {
        setUnauthorized(true);
        return;
      }

      setUser(parsed);

      const isAuthorized =
        !requiredRoles || requiredRoles.length === 0 || requiredRoles.includes(parsed.role);

      setUnauthorized(!isAuthorized);
    } catch (err) {
      console.error("Error parsing user from localStorage:", err);
      setUnauthorized(true);
      setUser(null);
    } finally {
      setLoading(false);
    }
  }, [pathname, requiredRoles]);

  return { user, loading, unauthorized };
}
