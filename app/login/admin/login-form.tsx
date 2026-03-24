"use client";

import { useState } from "react";
import { zodResolver } from "@hookform/resolvers/zod";
import { AlertCircle, ArrowRight, LockKeyhole, ShieldCheck } from "lucide-react";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import * as z from "zod";

import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import Image from "next/image";
import { Role } from "@prisma/client";
import { toast } from "sonner";
import { createUser } from "@/lib/actions/auth.actions";

const adminLoginSchema = z.object({
     email: z.string().email({ message: "Enter a valid email address." }),
     password: z.string().min(6, { message: "Password must be at least 6 characters." }),
});

type AdminLoginValues = z.infer<typeof adminLoginSchema>;

export function AuthLoginForm() {
     const router = useRouter();
     // const [submitError, setSubmitError] = useState<string | null>(null);

     const form = useForm<AdminLoginValues>({
          resolver: zodResolver(adminLoginSchema),
          defaultValues: {
               email: "",
               password: "",
          },
     });

     const onSubmit = async (values: AdminLoginValues) => {

          form.clearErrors();

          try {
               const response = await fetch("/api/auth/login/admin", {
                    method: "POST",
                    headers: {
                         "Content-Type": "application/json",
                    },
                    body: JSON.stringify(values),
               });

               const result = await response.json().catch(() => null);

               if (!response.ok) {
                    // Show field-level errors if provided
                    if (result?.field) {
                         form.setError(result.field, { message: result.error });
                    } else {
                         toast.error(result?.error);
                    }
                    return;
               }

               router.push("/admin/dashboard");
               router.refresh();
          } catch {
               toast.error("Unable to sign in right now. Please try again in a moment.");
          }
     };

     const createUserService = async () => {
          const newUser = {
               email: "admin@zenvixpay.com",
               password: "Abcd123",
               firstName: "Mostofa",
               lastName: "Khan",
               role: Role.ADMIN,
               // company: {
               //      name: "Rohim's Store",
               //      website: "https://rohimstore.com",
               //      phone: "+1234567890"
               // }
          };
          toast.message("Creating user...");
          const r = await createUser(newUser);
          console.log(r);

     }


     return (
          <Card className="w-full max-w-md overflow-hidden border-white/60 bg-background/95 shadow-2xl shadow-black/10 backdrop-blur">
               <CardContent className="p-0">
                    <div className="border-b border-border/60 bg-[radial-gradient(circle_at_top,_hsl(var(--primary)/0.18),_transparent_55%)] px-8 py-4">
                         <div className="mb-6 flex items-center justify-between">
                              <div className="flex items-center gap-3">
                                   <Image
                                        src="/logo.png"
                                        width={30}
                                        height={30}
                                        className="size-10 object-contain"
                                        alt="shadcn ui kit png logo"
                                   />
                                   <div>
                                        <p className="text-lg font-semibold  text-primary">Zenvix Pay</p>
                                        <p className="text-xs text-muted-foreground">Admin portal</p>
                                   </div>
                              </div>
                              <div onClick={createUserService} className="flex h-10 w-10 items-center justify-center rounded-full bg-primary/10 text-primary">
                                   <ShieldCheck className="h-5 w-5" />
                              </div>
                         </div>

                         <div className="space-y-1">
                              <h1 className="text-2xl font-semibold text-foreground">Secure admin login</h1>
                              <p className="text-sm leading-6 text-muted-foreground">
                                   Sign in to manage platform settings, partner activity, and payment operations.
                              </p>
                         </div>
                    </div>

                    <div className="space-y-6 px-8 py-8">
                         {/* {submitError ? (
                              <Alert variant="destructive">
                                   <AlertCircle className="h-4 w-4 aspect-square" />
                                   <AlertTitle>Login failed</AlertTitle>
                                   <AlertDescription>{submitError}</AlertDescription>
                              </Alert>
                         ) : null} */}
                         <Form {...form}>
                              <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-5">
                                   <FormField
                                        control={form.control}
                                        name="email"
                                        render={({ field }) => (
                                             <FormItem>
                                                  <FormLabel>Email address</FormLabel>
                                                  <FormControl>
                                                       <Input
                                                            type="email"
                                                            placeholder="admin@zenvixpay.com"
                                                            autoComplete="email"
                                                            className="h-11"
                                                            {...field}
                                                       />
                                                  </FormControl>
                                                  <FormMessage />
                                             </FormItem>
                                        )}
                                   />

                                   <FormField
                                        control={form.control}
                                        name="password"
                                        render={({ field }) => (
                                             <FormItem>
                                                  <FormLabel>Password</FormLabel>
                                                  <FormControl>
                                                       <Input
                                                            type="password"
                                                            placeholder="Enter your password"
                                                            autoComplete="current-password"
                                                            className="h-11"
                                                            {...field}
                                                       />
                                                  </FormControl>
                                                  <FormMessage />
                                             </FormItem>
                                        )}
                                   />

                                   <Button type="submit" className="h-11 w-full rounded-xl text-sm font-semibold" disabled={form.formState.isSubmitting}>
                                        {form.formState.isSubmitting ? "Signing in..." : "Continue to dashboard"}
                                        <ArrowRight className="h-4 w-4" />
                                   </Button>
                              </form>
                         </Form>
                    </div>
               </CardContent>
          </Card>
     );
}
