"use client";

import Link from "next/link";
import { useActionState, useState } from "react";
import { registerAction, type AuthState } from "@/app/actions/auth";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Field, FieldDescription, FieldGroup, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";

const initialState: AuthState = {};

const initialValues = {
  szName: "",
  szNIK: "",
  szUsername: "",
  szPhone: "",
  szPassword: "",
  szPassword_confirmation: "",
};

export function SignupForm({ ...props }: React.ComponentProps<typeof Card>) {
  const [state, action] = useActionState(registerAction, initialState);
  const [values, setValues] = useState(initialValues);
  const error = (name: string) => state.fields?.[name]?.[0];

  return (
    <Card {...props}>
      <CardHeader>
        <CardTitle>Buat akun portal</CardTitle>
        <CardDescription>Daftarkan akun karyawan atau nakes.</CardDescription>
      </CardHeader>
      <CardContent>
        <form action={action}>
          <FieldGroup>
            {state.message && <p className="text-sm text-destructive" role="alert">{state.message}</p>}
            {[
              ["szName", "Nama lengkap", "text", "Nama lengkap"],
              ["szNIK", "NIK", "text", "NIK"],
              ["szUsername", "Username", "text", "Username"],
              ["szPhone", "Nomor HP", "tel", "628xxxxxxxxx"],
              ["szPassword", "Password", "password", "Password"],
              ["szPassword_confirmation", "Konfirmasi password", "password", "Konfirmasi password"],
            ].map(([name, label, type, placeholder]) => (
              <Field key={name} data-invalid={Boolean(error(name))}>
                <FieldLabel htmlFor={name}>{label}</FieldLabel>
                <Input id={name} name={name} type={type} placeholder={placeholder} value={values[name as keyof typeof values]} onChange={(event) => setValues((current) => ({ ...current, [name]: event.target.value }))} autoComplete={type === "password" ? "new-password" : undefined} aria-invalid={Boolean(error(name))} />
                {error(name) && <p className="text-sm text-destructive">{error(name)}</p>}
              </Field>
            ))}
            <Field>
              <Button type="submit">Buat akun</Button>
              <FieldDescription className="px-6 text-center">
                Sudah punya akun? <Link href="/login">Login</Link>
              </FieldDescription>
            </Field>
          </FieldGroup>
        </form>
      </CardContent>
    </Card>
  );
}
