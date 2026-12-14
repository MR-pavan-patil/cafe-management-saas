"use client";

import { DashboardLayout } from "@/components/layout/DashboardLayout";
import { CafeOperationsProvider } from "@/context/cafe-operations-context";

export default function CafeAdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <CafeOperationsProvider>
      <DashboardLayout requiredRole="cafe_admin">{children}</DashboardLayout>
    </CafeOperationsProvider>
  );
}
