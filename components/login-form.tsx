"use client";

import Link from "next/link";
import { useActionState, useState } from "react";
import { loginAction, type AuthState } from "@/app/actions/auth";
import { cn } from "cn";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Field, FieldDescription, FieldGroup, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";

const initialState: AuthState = {};

export function LoginForm({ className, ...props }: React.ComponentProps<"div">) {
  const [state, action] = useActionState(loginAction, initialState);
  const [values, setValues] = useState({ szUsername: "", szPassword: "" });
  const error = (name: string) => state.fields?.[name]?.[0];
  const setValue = (name: keyof typeof values, value: string) => {
    setValues((current) => ({ ...current, [name]: value }));
  };

  return (
    <div className={cn("flex flex-col gap-6", className)} {...props}>
      <Card>
        <CardHeader>
          <CardTitle>Login portal</CardTitle>
          <CardDescription>Masuk menggunakan username dan password.</CardDescription>
        </CardHeader>
        <CardContent>
          <form action={action}>
            <FieldGroup>
              {state.message && <p className="text-sm text-destructive" role="alert">{state.message}</p>}
              <Field data-invalid={Boolean(error("szUsername"))}>
                <FieldLabel htmlFor="szUsername">Username</FieldLabel>
                <Input id="szUsername" name="szUsername" value={values.szUsername} onChange={(event) => setValue("szUsername", event.target.value)} autoComplete="username" aria-invalid={Boolean(error("szUsername"))} />
                {error("szUsername") && <p className="text-sm text-destructive">{error("szUsername")}</p>}
              </Field>
              <Field data-invalid={Boolean(error("szPassword"))}>
                <FieldLabel htmlFor="szPassword">Password</FieldLabel>
                <Input id="szPassword" name="szPassword" type="password" value={values.szPassword} onChange={(event) => setValue("szPassword", event.target.value)} autoComplete="current-password" aria-invalid={Boolean(error("szPassword"))} />
                {error("szPassword") && <p className="text-sm text-destructive">{error("szPassword")}</p>}
              </Field>
              <Field>
                <Button type="submit">Login</Button>
                <FieldDescription className="text-center">
                  Belum punya akun? <Link href="/signup">Daftar</Link>
                </FieldDescription>
              </Field>
            </FieldGroup>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}
