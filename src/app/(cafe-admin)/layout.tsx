"use client";

import { DashboardLayout } from "@/components/layout/DashboardLayout";

export default function CafeAdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <DashboardLayout requiredRole="cafe_admin">{children}</DashboardLayout>
  );
}
