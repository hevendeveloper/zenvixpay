import React from "react";
import { cookies } from "next/headers";
import { verify } from "jsonwebtoken";
import { redirect } from "next/navigation";

import { SidebarInset, SidebarProvider } from "@/components/ui/sidebar";
import { AppSidebar } from "./components/layout/sidebar/app-sidebar";
import { SiteHeader } from "./components/layout/header";
// import { AppSidebar } from "@/components/layout/sidebar/app-sidebar";
// import { SiteHeader } from "@/components/layout/header";

const JWT_SECRET = process.env.JWT_SECRET || "changeme";

export default async function PartnerDashboardLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  const cookieStore = await cookies();
  const defaultOpen =
    cookieStore.get("sidebar_state")?.value === "true" ||
    cookieStore.get("sidebar_state") === undefined;

  const token = cookieStore.get("token")?.value;
  let isPartner = false;
  if (token) {
    try {
      const payload = verify(token, JWT_SECRET) as { userId: string; role: string };
      isPartner = payload.role === "PARTNER";
    } catch { }
  }
  if (!isPartner) {
    redirect("/dashboard/error/403");
  }

  return (
    <SidebarProvider
      defaultOpen={defaultOpen}
      style={
        {
          "--sidebar-width": "calc(var(--spacing) * 64)",
          "--header-height": "calc(var(--spacing) * 14)",
          "--content-padding": "calc(var(--spacing) * 4)",
          "--content-margin": "calc(var(--spacing) * 1.5)",
          "--content-full-height":
            "calc(100vh - var(--header-height) - (var(--content-padding) * 2) - (var(--content-margin) * 2))"
        } as React.CSSProperties
      }>
      <AppSidebar variant="inset" />
      <SidebarInset>
        <SiteHeader />
        <div className="bg-muted/40 flex flex-1 flex-col">
          <div className="@container/main p-(--content-padding) xl:group-data-[theme-content-layout=centered]/layout:container xl:group-data-[theme-content-layout=centered]/layout:mx-auto">
            {children}
          </div>
        </div>
      </SidebarInset>
    </SidebarProvider>
  );
}
