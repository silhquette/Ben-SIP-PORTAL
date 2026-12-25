"use client"
import type { User } from "@/lib/data/users"
import { Button } from "@/components/ui/button"
import { Dialog, DialogClose, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from "@/components/ui/dialog"
export function UserDeleteDialog({ open, user, onOpenChange, onConfirm }: { open: boolean; user: User | null; onOpenChange: (open: boolean) => void; onConfirm: () => void }) { return <Dialog open={open} onOpenChange={onOpenChange}><DialogContent><DialogHeader><DialogTitle>Hapus user?</DialogTitle><DialogDescription>Apakah Anda yakin ingin menghapus {user?.szName ?? "user ini"}?</DialogDescription></DialogHeader><DialogFooter><DialogClose render={<Button variant="outline" />}>Batal</DialogClose><Button variant="destructive" onClick={onConfirm}>Hapus</Button></DialogFooter></DialogContent></Dialog> }
