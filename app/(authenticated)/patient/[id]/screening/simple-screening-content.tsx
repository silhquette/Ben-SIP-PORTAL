"use client";

import { useEffect, useMemo, useState } from "react";
import {
  CalendarDays,
  CheckCircle2,
  ClipboardCheck,
  EllipsisVertical,
  Plus,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import type { ScreeningRecord } from "@/lib/data/screening-types";
import {
  createPatientScreening,
  deletePatientScreening,
  updatePatientScreening,
} from "@/app/actions/screening";
import SimpleDeleteDialog from "./simple-delete-dialog";
import SimpleFormDialog from "./simple-form-dialog";
import { simpleScreeningQuestions, type SimpleScreeningValues } from "./simple-screening-questions";

function formatDate(value: unknown) {
  if (!value) return "-";
  return new Date(String(value)).toLocaleString("id-ID", {
    dateStyle: "long",
    timeStyle: "short",
  });
}

function answered(record: ScreeningRecord) {
  return simpleScreeningQuestions.filter(([id]) => record.jsAnswer[id]).length;
}

function answerTone(value: unknown) {
  return value === "Ya"
    ? "default"
    : value === "Tidak"
      ? "secondary"
      : "outline";
}

export default function SimpleScreeningContent({
  profileId,
  initialRecords,
}: {
  profileId: string;
  initialRecords: ScreeningRecord[];
}) {
  const [records, setRecords] = useState(initialRecords);
  const [selected, setSelected] = useState<ScreeningRecord | null>(null);
  const [formOpen, setFormOpen] = useState(false);
  const [deleteOpen, setDeleteOpen] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => setRecords(initialRecords), [initialRecords]);

  const latest = useMemo(() => records[0], [records]);

  async function save(values: SimpleScreeningValues) {
    const result = selected
      ? await updatePatientScreening(selected, values)
      : await createPatientScreening(profileId, "SCREENING SINGKAT", values);
    if (!result.success) {
      setError(result.message ?? "Screening gagal disimpan.");
      return;
    }
    if (result.record) {
      setRecords((current) =>
        selected
          ? current.map((record) =>
              record.szScreeningId === selected.szScreeningId
                ? result.record!
                : record,
            )
          : [result.record!, ...current],
      );
    }
    setFormOpen(false);
    setSelected(null);
  }

  async function remove() {
    if (!selected) return;
    const result = await deletePatientScreening(selected);
    if (!result.success) {
      setError(result.message ?? "Screening gagal dihapus.");
      return;
    }
    setRecords((current) =>
      current.filter((record) => record.szScreeningId !== selected.szScreeningId),
    );
    setDeleteOpen(false);
    setSelected(null);
  }

  function openNew() {
    setSelected(null);
    setError(null);
    setFormOpen(true);
  }

  return (
    <div className="mt-4 flex flex-col gap-4">
      <div className="flex flex-col gap-3 border-b pb-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <div className="flex items-center gap-2">
            <ClipboardCheck className="size-5 text-primary" />
            <h2 className="text-lg font-semibold">Screening Singkat</h2>
          </div>
          <p className="mt-1 text-sm text-muted-foreground">
            Pantau kebiasaan dan faktor risiko kesehatan pasien.
          </p>
        </div>
        <Button onClick={openNew}>
          <Plus /> Isi Screening
        </Button>
      </div>

      {error && <p className="text-sm text-destructive">{error}</p>}

      {latest && (
        <div className="flex flex-wrap items-center gap-x-6 gap-y-2 rounded-lg border bg-muted/30 px-4 py-3 text-sm">
          <span className="flex items-center gap-2">
            <CalendarDays className="size-4 text-muted-foreground" />
            <span>
              <span className="text-muted-foreground">Terakhir:</span>{" "}
              {formatDate(latest.created_at)}
            </span>
          </span>
          <span>
            <span className="text-muted-foreground">Jawaban:</span>{" "}
            {answered(latest)}/{simpleScreeningQuestions.length}
          </span>
          <span>
            <span className="text-muted-foreground">Total:</span>{" "}
            {records.length} pemeriksaan
          </span>
        </div>
      )}

      {records.length === 0 ? (
        <Card>
          <CardContent className="flex flex-col items-center justify-center gap-3 py-12 text-center">
            <CheckCircle2 className="size-8 text-muted-foreground" />
            <div>
              <p className="font-semibold">Belum ada hasil screening</p>
              <p className="mt-1 text-sm text-muted-foreground">
                Mulai dengan mengisi screening singkat pasien.
              </p>
            </div>
            <Button variant="outline" onClick={openNew}>
              <Plus /> Isi sekarang
            </Button>
          </CardContent>
        </Card>
      ) : (
        <div className="flex flex-col gap-4">
          {records.map((record, index) => (
            <div key={record.szScreeningId} className="relative">
              <Card
                className={index === 0 ? "border-primary/30" : "shadow-none"}
              >
                <CardHeader className="flex! flex-row! items-start justify-between gap-3">
                  <div>
                    <div className="flex items-center gap-2">
                      <CardTitle className="text-sm">
                        Pemeriksaan {records.length - index}
                      </CardTitle>
                      {index === 0 && <Badge>Terbaru</Badge>}
                    </div>
                    <CardDescription className="mt-1">
                      {formatDate(record.created_at)}
                    </CardDescription>
                  </div>
                  <DropdownMenu>
                    <DropdownMenuTrigger
                      render={
                        <Button
                          variant="ghost"
                          size="icon-sm"
                          aria-label="Aksi screening"
                        />
                      }
                    >
                      <EllipsisVertical />
                    </DropdownMenuTrigger>
                    <DropdownMenuContent align="end">
                      <DropdownMenuItem
                        onClick={() => {
                          setSelected(record);
                          setError(null);
                          setFormOpen(true);
                        }}
                      >
                        Edit jawaban
                      </DropdownMenuItem>
                      <DropdownMenuItem
                        variant="destructive"
                        onClick={() => {
                          setSelected(record);
                          setError(null);
                          setDeleteOpen(true);
                        }}
                      >
                        Hapus screening
                      </DropdownMenuItem>
                    </DropdownMenuContent>
                  </DropdownMenu>
                </CardHeader>
                <CardContent className="grid gap-2 sm:grid-cols-2">
                      {simpleScreeningQuestions.map(([id, question]) => (
                    <div
                      key={id}
                      className="flex items-start justify-between gap-3 rounded-md bg-muted/40 px-3 py-2"
                    >
                      <p className="leading-relaxed">
                        <span className="mr-1 font-semibold text-muted-foreground">
                          {simpleScreeningQuestions.findIndex(
                            ([questionId]) => questionId === id,
                            ) + 1}
                          .
                        </span>
                        {question}
                      </p>
                      <Badge
                        variant={answerTone(record.jsAnswer[id])}
                        className="shrink-0"
                      >
                        {String(record.jsAnswer[id] ?? "Belum dijawab")}
                      </Badge>
                    </div>
                  ))}
                </CardContent>
              </Card>
            </div>
          ))}
        </div>
      )}

      <SimpleFormDialog
        open={formOpen}
        record={selected}
        onOpenChange={setFormOpen}
        onSubmit={save}
      />
      <SimpleDeleteDialog open={deleteOpen} record={selected} onOpenChange={setDeleteOpen} onConfirm={() => void remove()} />
    </div>
  );
}
