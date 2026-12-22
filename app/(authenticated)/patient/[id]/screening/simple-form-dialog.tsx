"use client"

import { useEffect, useState } from "react"
import type { FormEvent } from "react"
import { Button } from "@/components/ui/button"
import { Dialog, DialogClose, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import type { ScreeningRecord } from "@/lib/data/screening-types"
import { emptySimpleScreeningValues, simpleScreeningQuestions, type SimpleScreeningValues } from "./simple-screening-questions"

function valuesFromRecord(record: ScreeningRecord | null): SimpleScreeningValues {
  if (!record) return emptySimpleScreeningValues
  return Object.fromEntries(simpleScreeningQuestions.map(([id]) => [id, String(record.jsAnswer[id] ?? "")]))
}

export default function SimpleFormDialog({ open, record, onOpenChange, onSubmit }: {
  open: boolean
  record: ScreeningRecord | null
  onOpenChange: (open: boolean) => void
  onSubmit: (values: SimpleScreeningValues) => void | Promise<void>
}) {
  const [values, setValues] = useState<SimpleScreeningValues>(() => valuesFromRecord(record))
  const [saving, setSaving] = useState(false)

  useEffect(() => setValues(valuesFromRecord(record)), [record, open])

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (simpleScreeningQuestions.some(([id]) => !values[id])) return
    setSaving(true)
    await onSubmit(values)
    setSaving(false)
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-h-[90vh] overflow-y-auto sm:max-w-2xl">
        <DialogHeader>
          <DialogTitle>{record ? "Edit" : "Isi"} Screening Singkat</DialogTitle>
          <DialogDescription>Pilih jawaban yang paling sesuai dengan kondisi pasien.</DialogDescription>
        </DialogHeader>
        <form className="grid gap-3" onSubmit={submit}>
          {simpleScreeningQuestions.map(([id, question, options], index) => (
            <fieldset key={id} className="rounded-lg border p-4">
              <legend className="max-w-full px-1 text-sm font-medium leading-relaxed">{index + 1}. {question}</legend>
              <div className="mt-3 grid gap-2 sm:grid-cols-2">
                {options.map((option) => (
                  <label key={option} className={`flex cursor-pointer items-center gap-3 rounded-md border px-3 py-2 text-sm transition-colors ${values[id] === option ? "border-primary bg-primary/10 font-medium" : "hover:bg-muted/60"}`}>
                    <input type="radio" name={id} value={option} checked={values[id] === option} onChange={(event) => setValues((current) => ({ ...current, [id]: event.target.value }))} className="size-4 accent-primary" />
                    {option}
                  </label>
                ))}
              </div>
            </fieldset>
          ))}
          <DialogFooter className="pt-2">
            <DialogClose render={<Button type="button" variant="outline" />}>Batal</DialogClose>
            <Button type="submit" disabled={saving}>{saving ? "Menyimpan..." : "Simpan jawaban"}</Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  )
}
