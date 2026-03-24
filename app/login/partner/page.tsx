import { Metadata } from "next";

import { PartnerLoginForm } from "./login-form";

export const metadata: Metadata = {
     title: "Partner Login | ZenvixPay",
     description: "Partner login panel for ZenvixPay payment gateway.",
};

export default function PartnerLoginPage() {
     return (
          <main >
               <PartnerLoginForm />
          </main>
     );
}
