"use client";
import { useStore } from "@/lib/store";
import { Header } from "@/components/Header";
import { SCDashboard } from "@/components/SCDashboard";
import { EngineerDashboard } from "@/components/EngineerDashboard";
import { FinanceDashboard } from "@/components/FinanceDashboard";

export default function Home() {
  const role = useStore((s) => s.role);

  if (role === "engineer") {
    return (
      <>
        <Header title="My Orders" subtitle="Engineer Dashboard" />
        <EngineerDashboard />
      </>
    );
  }
  if (role === "finance") {
    return (
      <>
        <Header title="Finance" subtitle="Invoices & Payments" />
        <FinanceDashboard />
      </>
    );
  }
  return (
    <>
      <Header title="Dashboard" subtitle="Supply Chain Overview" />
      <SCDashboard />
    </>
  );
}
