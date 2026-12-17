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

type PatientPermissionSheetProps = {
  patient: PatientProfile
}

export default function PatientPermissionSheet({ patient }: PatientPermissionSheetProps) {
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
                <Switch id="permission-obatku" className={'scale-110'} />
            </div>
            <div className="flex items-center">
                <Label htmlFor="permission-kontrolku" className="flex-col items-start gap-0! grow">
                    <h2 className="text-base font-semibold text-primary">Permission for Kontrolku</h2>
                    <p className="text-sm font-normal text-gray-500">Berikan akses ke pasien agar dapat melihat halaman <span className="text-black font-semibold">Kontrolku.</span></p>
                </Label>
                <Switch id="permission-kontrolku" className={'scale-110'} />
            </div>
        </div>
        <SheetFooter>
          <SheetClose render={<Button variant="outline" />}>Close</SheetClose>
        </SheetFooter>
      </SheetContent>
    </Sheet>
  );
}
