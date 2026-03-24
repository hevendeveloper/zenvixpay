import { Metadata } from "next";

import { AuthLoginForm } from "./login-form";

export const metadata: Metadata = {
     title: "Admin Login | ZenvixPay",
     description: "Admin login panel for ZenvixPay payment gateway.",
};

export default function AdminLogin() {
     return (
          <main >
               <AuthLoginForm />
          </main>
     );
}
