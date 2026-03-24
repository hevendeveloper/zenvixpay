"use client";

import { useEffect, useState } from "react";

export type SessionUser = {
  authenticated: boolean;
  userId?: string;
  role?: string;
  email?: string;
  firstName?: string | null;
  lastName?: string | null;
  avatar?: string | null;
  company?: {
    name: string;
    website?: string | null;
    logo?: string | null;
  } | null;
};

export function useAuth() {
  const [user, setUser] = useState<SessionUser>({ authenticated: false });
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    let isMounted = true;

    const loadSession = async () => {
      try {
        const response = await fetch("/api/auth/session", { cache: "no-store" });
        const data = (await response.json()) as SessionUser;

        if (isMounted) {
          setUser(data);
        }
      } catch {
        if (isMounted) {
          setUser({ authenticated: false });
        }
      } finally {
        if (isMounted) {
          setIsLoading(false);
        }
      }
    };

    void loadSession();

    return () => {
      isMounted = false;
    };
  }, []);

  return { user, isLoading };
}
