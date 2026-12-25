"use client"
import type { User } from "@/lib/data/users"
import { Button } from "@/components/ui/button"
import { Dialog, DialogClose, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"

export function UserFormDialog({ open, user, onOpenChange, onSubmit }: { open: boolean; user: User | null; onOpenChange: (open: boolean) => void; onSubmit: (values: FormData) => void }) { return <Dialog open={open} onOpenChange={onOpenChange}><DialogContent><DialogHeader><DialogTitle>{user ? "Update User" : "Tambah User"}</DialogTitle><DialogDescription>Lengkapi informasi user.</DialogDescription></DialogHeader><form id="user-form" className="grid gap-4" onSubmit={(e) => { e.preventDefault(); onSubmit(new FormData(e.currentTarget)) }}><div className="grid gap-2"><Label htmlFor="user-name">Nama</Label><Input id="user-name" name="name" defaultValue={user?.szName} required /></div><div className="grid gap-2"><Label htmlFor="user-username">Username</Label><Input id="user-username" name="username" defaultValue={user?.szUsername} required /></div><div className="grid gap-2"><Label htmlFor="user-nik">NIK</Label><Input id="user-nik" name="nik" defaultValue={user?.szNIK} required /></div></form><DialogFooter><DialogClose render={<Button type="button" variant="outline" />}>Batal</DialogClose><Button type="submit" form="user-form">Simpan</Button></DialogFooter></DialogContent></Dialog> }
