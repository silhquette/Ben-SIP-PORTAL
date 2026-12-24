"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import PatientDiagnoseDialog from "./patient-diagnose-dialog";
import { Button } from "@/components/ui/button";

export default function PatientDiagnoseTrigger({
  profileId,
  value,
  children,
}: {
  profileId: string;
  value: string;
  children: React.ReactNode;
}) {
  const [open, setOpen] = useState(false);
  const router = useRouter();

  return (
    <>
      <Button
        type="button"
        variant="outline"
        onClick={() => setOpen(true)}
        className="self-start border-primary/15 bg-background/70 hover:bg-background sm:self-center cursor-pointer"
      >
        {children}
      </Button>
      <PatientDiagnoseDialog
        open={open}
        onOpenChange={setOpen}
        profileId={profileId}
        initialValue={value}
        onSaved={() => {
          setOpen(false);
          router.refresh();
        }}
        onDeleted={() => {
          setOpen(false);
          router.refresh();
        }}
      />
    </>
  );
}
