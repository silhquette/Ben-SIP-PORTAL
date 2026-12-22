"use client"

import { useState } from "react"
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetFooter,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet"
import { Button } from "@/components/ui/button"
import { LockKeyhole } from "lucide-react"
import type { PatientProfile } from "../_data/patient-types"
import { Label } from "@/components/ui/label"
import { Switch } from "@/components/ui/switch"
import { updatePatientPermissions, type PatientPermissions } from "@/app/actions/patient-permissions"

type PatientPermissionSheetProps = {
  patient: PatientProfile
}

export default function PatientPermissionSheet({ patient }: PatientPermissionSheetProps) {
  const [permissions, setPermissions] = useState<PatientPermissions>({
    medicine: patient.user.permissions.includes("patient-medicine.access"),
    control: patient.user.permissions.includes("patient-control.access"),
  })
  const [submitting, setSubmitting] = useState(false)
  const [error, setError] = useState<string | null>(null)

  async function changePermission(permission: keyof PatientPermissions, enabled: boolean) {
    const previous = permissions
    const next = { ...permissions, [permission]: enabled }

    setPermissions(next)
    setError(null)
    setSubmitting(true)

    const result = await updatePatientPermissions(patient.szPatientProfileId, next)
    setSubmitting(false)

    if (result.success) {
      setPermissions(result.permissions)
    } else {
      setPermissions(previous)
      setError(result.message)
    }
  }

  return (
    <Sheet>
      <SheetTrigger render={<Button variant="outline" size="sm" />}>
        <LockKeyhole />
        Permission
      </SheetTrigger>
      <SheetContent>
        <SheetHeader>
          <SheetTitle>Permission for {patient.user.szName}</SheetTitle>
        </SheetHeader>
        <div className="min-h-40 flex-1 p-4 space-y-5 mx-2">
            <div className="flex items-center">
                <Label htmlFor="permission-obatku" className="flex-col items-start gap-0! grow">
                    <h2 className="text-base font-semibold text-primary">Permission for Obatku</h2>
                    <p className="text-sm font-normal text-gray-500">Berikan akses ke pasien agar dapat melihat halaman <span className="text-black font-semibold">Obatku.</span></p>
                </Label>
                <Switch
                  id={`permission-obatku-${patient.szPatientProfileId}`}
                  checked={permissions.medicine}
                  disabled={submitting}
                  onCheckedChange={(checked) => void changePermission("medicine", checked)}
                  className={'scale-110'}
                />
            </div>
            <div className="flex items-center">
                <Label htmlFor="permission-kontrolku" className="flex-col items-start gap-0! grow">
                    <h2 className="text-base font-semibold text-primary">Permission for Kontrolku</h2>
                    <p className="text-sm font-normal text-gray-500">Berikan akses ke pasien agar dapat melihat halaman <span className="text-black font-semibold">Kontrolku.</span></p>
                </Label>
                <Switch
                  id={`permission-kontrolku-${patient.szPatientProfileId}`}
                  checked={permissions.control}
                  disabled={submitting}
                  onCheckedChange={(checked) => void changePermission("control", checked)}
                  className={'scale-110'}
                />
            </div>
            {error && <p className="text-sm text-destructive">{error}</p>}
        </div>
        <SheetFooter>
          <SheetClose render={<Button variant="outline" />}>Close</SheetClose>
        </SheetFooter>
      </SheetContent>
    </Sheet>
  );
}
