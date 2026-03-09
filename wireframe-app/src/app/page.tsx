"use client";
import { useStore } from "@/lib/store";
import { users } from "@/lib/types";
import { Header } from "@/components/Header";
import { SCDashboard } from "@/components/SCDashboard";
import { EngineerDashboard } from "@/components/EngineerDashboard";
import { FinanceDashboard } from "@/components/FinanceDashboard";

export default function Home() {
  const role = useStore((s) => s.role);
  const userName = users[role].name.split(" ")[0];

  if (role === "engineer") {
    return (
      <>
        <Header title={`Hi, ${userName}!`} subtitle="Engineer Dashboard" />
        <EngineerDashboard />
      </>
    );
  }
  if (role === "finance") {
    return (
      <>
        <Header title={`Hi, ${userName}!`} subtitle="Invoices & Payments" />
        <FinanceDashboard />
      </>
    );
  }
  return (
    <>
      <Header title={`Hi, ${userName}!`} subtitle="Supply Chain Overview" />
      <SCDashboard />
    </>
  );
}
