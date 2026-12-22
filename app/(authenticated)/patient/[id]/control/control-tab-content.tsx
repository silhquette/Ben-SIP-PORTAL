"use client";

import { useMemo, useState } from "react";
import {
  ChevronLeft,
  ChevronRight,
  ChevronsLeft,
  ChevronsRight,
  EllipsisVertical,
  Plus,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { ControlDeleteDialog } from "./control-delete-dialog";
import { ControlFormDialog } from "./control-form-dialog";
import type { PatientControl } from "./control-types";
import type { ControlValues } from "@/app/actions/control";
import {
  createPatientControl,
  deletePatientControl,
  updatePatientControl,
} from "@/app/actions/control";

const pageSizes = [10, 20, 30, 50];
type SortKey = "dtmControl" | "dtmControlTime" | "szLocation" | "szDescription";

export default function ControlTabContent({
  profileId,
  initialControls,
}: {
  profileId: string;
  initialControls: PatientControl[];
}) {
  const [controls, setControls] = useState(initialControls);
  const [search, setSearch] = useState("");
  const [sortKey, setSortKey] = useState<SortKey>("dtmControl");
  const [descending, setDescending] = useState(false);
  const [page, setPage] = useState(0);
  const [pageSize, setPageSize] = useState(10);
  const [formOpen, setFormOpen] = useState(false);
  const [deleteOpen, setDeleteOpen] = useState(false);
  const [selected, setSelected] = useState<PatientControl | null>(null);
  const [error, setError] = useState<string | null>(null);

  const filtered = useMemo(
    () =>
      controls
        .filter((control) =>
           Object.values(control).some((value) =>
             String(value ?? "").toLowerCase().includes(search.toLowerCase()),
          ),
        )
        .sort((a, b) => {
          const result = a[sortKey].localeCompare(b[sortKey]);
          return descending ? -result : result;
        }),
    [controls, search, sortKey, descending],
  );
  const pageCount = Math.max(1, Math.ceil(filtered.length / pageSize));
  const currentPage = Math.min(page, pageCount - 1);
  const rows = filtered.slice(
    currentPage * pageSize,
    (currentPage + 1) * pageSize,
  );

  function sortBy(key: SortKey) {
    if (key === sortKey) setDescending((value) => !value);
    else {
      setSortKey(key);
      setDescending(false);
    }
  }
  async function save(values: ControlValues) {
    const result = selected
      ? await updatePatientControl(selected, values)
      : await createPatientControl(profileId, values);
    if (!result.success) {
      setError(result.message);
      return;
    }

    setControls((items) =>
      selected
        ? items.map((item) =>
            item.szControlId === selected.szControlId ? result.control : item,
          )
        : [...items, result.control],
    );
    setFormOpen(false);
    setSelected(null);
  }
  async function remove() {
    if (!selected) return;
    const result = await deletePatientControl(selected);
    if (!result.success) {
      setError(result.message);
      return;
    }

    setControls((items) =>
      items.filter((item) => item.szControlId !== selected.szControlId),
    );
    setDeleteOpen(false);
    setSelected(null);
  }
  const header = (label: string, key: SortKey) => (
    <button
      type="button"
      className="font-medium hover:underline"
      onClick={() => sortBy(key)}
    >
      {label}
      {sortKey === key ? (descending ? " ↓" : " ↑") : ""}
    </button>
  );

  return (
    <div className="mt-4 flex flex-col gap-4">
      <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex flex-1 items-center gap-2">
          <Label htmlFor="control-search" className="sr-only">
            Cari jadwal kontrol
          </Label>
          <Input
            id="control-search"
            placeholder="Cari jadwal kontrol..."
            value={search}
            onChange={(event) => {
              setSearch(event.target.value);
              setPage(0);
            }}
            className="max-w-sm"
          />
        </div>
        <Button
          onClick={() => {
            setSelected(null);
            setError(null);
            setFormOpen(true);
          }}
        >
          <Plus /> Tambah Kontrol
        </Button>
      </div>
      {error && <p className="text-sm text-destructive">{error}</p>}
      <div className="rounded-lg border">
        <Table>
          <TableHeader className="bg-muted">
            <TableRow>
              <TableHead>{header("Tanggal", "dtmControl")}</TableHead>
              <TableHead>{header("Jam", "dtmControlTime")}</TableHead>
              <TableHead>{header("Lokasi", "szLocation")}</TableHead>
              <TableHead>{header("Catatan", "szDescription")}</TableHead>
              <TableHead className="w-12" />
            </TableRow>
          </TableHeader>
          <TableBody>
            {rows.length === 0 ? (
              <TableRow>
                <TableCell colSpan={5} className="h-24 text-center">
                  Tidak ada jadwal kontrol.
                </TableCell>
              </TableRow>
            ) : (
              rows.map((control) => (
                <TableRow key={control.szControlId}>
                  <TableCell>{control.dtmControl}</TableCell>
                  <TableCell>{control.dtmControlTime}</TableCell>
                  <TableCell>{control.szLocation}</TableCell>
                  <TableCell>{control.szDescription || "-"}</TableCell>
                  <TableCell>
                    <DropdownMenu>
                      <DropdownMenuTrigger
                        render={
                          <Button
                            variant="ghost"
                            size="icon-sm"
                            aria-label="Aksi jadwal kontrol"
                          />
                        }
                      >
                        <EllipsisVertical />
                      </DropdownMenuTrigger>
                      <DropdownMenuContent align="end">
                        <DropdownMenuItem
                          onClick={() => {
                            setSelected(control);
                            setError(null);
                            setFormOpen(true);
                          }}
                        >
                          Edit
                        </DropdownMenuItem>
                        <DropdownMenuItem
                          variant="destructive"
                          onClick={() => {
                            setSelected(control);
                            setDeleteOpen(true);
                          }}
                        >
                          Delete
                        </DropdownMenuItem>
                      </DropdownMenuContent>
                    </DropdownMenu>
                  </TableCell>
                </TableRow>
              ))
            )}
          </TableBody>
        </Table>
      </div>
      <div className="flex flex-col gap-3 text-sm sm:flex-row sm:items-center sm:justify-between">
        <span className="text-muted-foreground">
          {filtered.length === 0 ? 0 : currentPage * pageSize + 1}-
          {Math.min((currentPage + 1) * pageSize, filtered.length)} dari{" "}
          {filtered.length}
        </span>
        <div className="flex items-center gap-2">
          <Label htmlFor="control-page-size">Baris</Label>
          <Select
            value={`${pageSize}`}
            onValueChange={(value) => {
              setPageSize(Number(value));
              setPage(0);
            }}
          >
            <SelectTrigger id="control-page-size" size="sm" className="w-20">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              {pageSizes.map((size) => (
                <SelectItem key={size} value={`${size}`}>
                  {size}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
          <span>
            Halaman {currentPage + 1} dari {pageCount}
          </span>
          <Button
            variant="outline"
            size="icon-sm"
            onClick={() => setPage(0)}
            disabled={currentPage === 0}
          >
            <ChevronsLeft />
          </Button>
          <Button
            variant="outline"
            size="icon-sm"
            onClick={() => setPage((value) => Math.max(0, value - 1))}
            disabled={currentPage === 0}
          >
            <ChevronLeft />
          </Button>
          <Button
            variant="outline"
            size="icon-sm"
            onClick={() =>
              setPage((value) => Math.min(pageCount - 1, value + 1))
            }
            disabled={currentPage === pageCount - 1}
          >
            <ChevronRight />
          </Button>
          <Button
            variant="outline"
            size="icon-sm"
            onClick={() => setPage(pageCount - 1)}
            disabled={currentPage === pageCount - 1}
          >
            <ChevronsRight />
          </Button>
        </div>
      </div>
      <ControlFormDialog
        key={`${formOpen}-${selected?.szControlId ?? "new"}`}
        open={formOpen}
        control={selected}
        onOpenChange={setFormOpen}
         onSubmit={(values) => void save(values)}
      />
      <ControlDeleteDialog
        open={deleteOpen}
        control={selected}
        onOpenChange={setDeleteOpen}
         onConfirm={() => void remove()}
      />
    </div>
  );
}
