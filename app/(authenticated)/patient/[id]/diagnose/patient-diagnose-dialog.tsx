"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Dialog, DialogClose, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { createPatientDiagnose, deletePatientDiagnose, type PatientDiagnose } from "@/app/actions/patient-diagnose"

export default function PatientDiagnoseDialog({ open, onOpenChange, profileId, initialValue, onSaved, onDeleted }: { open: boolean; onOpenChange: (open: boolean) => void; profileId: string; initialValue: string; onSaved: (diagnose: PatientDiagnose) => void; onDeleted: () => void }) {
  const [value, setValue] = useState(initialValue)
  const [error, setError] = useState<string | null>(null)
  const [saving, setSaving] = useState(false)

  async function save(event: React.FormEvent) {
    event.preventDefault()
    setSaving(true)
    setError(null)
    const result = await createPatientDiagnose({ szPatientProfileId: profileId, szDiagnose: value })
    setSaving(false)
    if (!result.success) { setError(result.message ?? "Diagnosis gagal disimpan."); return }
    onSaved(result.diagnose)
    onOpenChange(false)
  }

  async function remove() {
    setSaving(true)
    const result = await deletePatientDiagnose(profileId)
    setSaving(false)
    if (!result.success) { setError(result.message ?? "Diagnosis gagal dihapus."); return }
    onDeleted()
    onOpenChange(false)
  }

  return <Dialog open={open} onOpenChange={onOpenChange}>
    <DialogContent>
      <DialogHeader>
        <DialogTitle>Edit Diagnosis</DialogTitle>
        <DialogDescription>Diagnosis manual akan menggantikan hasil risiko otomatis.</DialogDescription>
      </DialogHeader>
      <form className="grid gap-4" onSubmit={save}>
        <div className="grid gap-2"><Label htmlFor="patient-diagnose">Diagnosis</Label><Input id="patient-diagnose" value={value} onChange={(event) => setValue(event.target.value)} maxLength={255} required /></div>
        {error && <p className="text-sm text-destructive">{error}</p>}
        <DialogFooter>
          <Button type="button" variant="destructive" onClick={() => void remove()} disabled={saving}>Hapus</Button>
          <DialogClose render={<Button type="button" variant="outline" disabled={saving} />}>Batal</DialogClose>
          <Button type="submit" disabled={saving}>{saving ? "Menyimpan..." : "Simpan"}</Button>
        </DialogFooter>
      </form>
    </DialogContent>
  </Dialog>
}
