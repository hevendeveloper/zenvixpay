import { generateMeta } from "@/lib/utils";
import { Download } from "lucide-react";

import { Button } from "@/components/ui/button";
import CalendarDateRangePicker from "@/components/custom-date-range-picker";
import Transactions from "./components/transactions";
import KPICards from "./components/kpi-cards";

export async function generateMetadata() {
  return generateMeta({
    title: "Dashboard | ZenvixPay",
    description:
      "View your ZenvixPay dashboard to track transactions, monitor performance, and manage your account effectively.",
    canonical: "/partner/dashboard",
  });
}

export default function Page() {
  return (
    <div className="space-y-4">
      <KPICards />
      <Transactions />
    </div>
  );
}
