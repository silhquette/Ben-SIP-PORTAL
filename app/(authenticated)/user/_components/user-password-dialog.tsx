"use client"

import type { User } from "@/lib/data/users"
import { Button } from "@/components/ui/button"
import { Dialog, DialogClose, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"

export function UserPasswordDialog({ open, user, onOpenChange, onSubmit }: { open: boolean; user: User | null; onOpenChange: (open: boolean) => void; onSubmit: (values: FormData) => void }) {
  return <Dialog open={open} onOpenChange={onOpenChange}><DialogContent><DialogHeader><DialogTitle>Reset Password</DialogTitle><DialogDescription>Atur password baru untuk {user?.szName ?? "user ini"}.</DialogDescription></DialogHeader><form id="user-password-form" className="grid gap-4" onSubmit={(event) => { event.preventDefault(); const form = event.currentTarget; const values = new FormData(form); if (values.get("password") !== values.get("password_confirmation")) { const confirmation = form.elements.namedItem("password_confirmation"); if (confirmation instanceof HTMLInputElement) confirmation.setCustomValidity("Password confirmation tidak sama"); return } onSubmit(values) }}><div className="grid gap-2"><Label htmlFor="user-password">Password</Label><Input id="user-password" name="password" type="password" minLength={8} required /></div><div className="grid gap-2"><Label htmlFor="user-password-confirmation">Password Confirmation</Label><Input id="user-password-confirmation" name="password_confirmation" type="password" minLength={8} required onChange={(event) => event.currentTarget.setCustomValidity("")} /></div></form><DialogFooter><DialogClose render={<Button type="button" variant="outline" />}>Batal</DialogClose><Button type="submit" form="user-password-form">Simpan</Button></DialogFooter></DialogContent></Dialog>
}
