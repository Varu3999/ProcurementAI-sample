"use client";
import { createContext, useContext, ReactNode } from "react";
import { useStore } from "@/lib/store";
import type { Role } from "@/lib/types";

const RoleContext = createContext<{
  role: Role;
  setRole: (r: Role) => void;
}>({ role: "sc", setRole: () => {} });

export function RoleProvider({ children }: { children: ReactNode }) {
  const role = useStore((s) => s.role);
  const setRole = useStore((s) => s.setRole);
  return (
    <RoleContext.Provider value={{ role, setRole }}>
      {children}
    </RoleContext.Provider>
  );
}

export function useRole() {
  return useContext(RoleContext);
}
