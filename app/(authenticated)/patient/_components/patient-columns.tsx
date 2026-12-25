"use client"

import Link from "next/link"
import { ChevronRight } from "lucide-react"
import { createColumnHelper } from "@tanstack/react-table"

import type { PatientProfile } from "../_data/patient-types"
import PatientPermissionSheet from "./patient-permission-sheet"
import { PatientTableColumnHeader } from "./patient-table-column-header"
import { type PatientTableFeatures } from "./patient-table-features"
import { Button } from "@/components/ui/button"
import { Checkbox } from "@/components/ui/checkbox"
import { maskString } from "@/lib/utils"

const columnHelper = createColumnHelper<PatientTableFeatures, PatientProfile>()

export const columns = columnHelper.columns([
  columnHelper.display({
    id: "select",
    header: ({ table }) => (
      <Checkbox
        checked={table.getIsAllPageRowsSelected()}
        indeterminate={
          table.getIsSomePageRowsSelected() && !table.getIsAllPageRowsSelected()
        }
        onCheckedChange={(value) => table.toggleAllPageRowsSelected(!!value)}
        aria-label="Select all patients on this page"
      />
    ),
    cell: ({ row }) => (
      <Checkbox
        checked={row.getIsSelected()}
        onCheckedChange={(value) => row.toggleSelected(!!value)}
        aria-label={`Select ${row.original.user.szName}`}
      />
    ),
    enableSorting: false,
  }),
  columnHelper.accessor((row) => row.szPatientProfileId, {
    id: "szPatientProfileId",
    header: ({ column }) => (
      <PatientTableColumnHeader column={column} title="Patient Profile ID" />
    ),
    cell: ({ row }) => maskString(row.original.szPatientProfileId, 8, 2, 2),
    sortFn: "alphanumeric",
  }),
  columnHelper.accessor((row) => row.user.szName, {
    id: "name",
    header: ({ column }) => (
      <PatientTableColumnHeader column={column} title="Name" />
    ),
    cell: ({ row }) => (
      <div className="max-w-60 truncate">{row.original.user.szName}</div>
    ),
    sortFn: "text",
  }),
  columnHelper.accessor((row) => row.user.szNIK, {
    id: "nik",
    header: ({ column }) => (
      <PatientTableColumnHeader column={column} title="NIK" />
    ),
    cell: ({ row }) => maskString(row.original.user.szNIK, 10, 2, 4),
    sortFn: "alphanumeric",
  }),
  columnHelper.accessor("iAge", {
    header: ({ column }) => (
      <PatientTableColumnHeader
        column={column}
        title="Age"
        className="justify-center"
      />
    ),
    cell: ({ row }) => <div className="text-center">{row.original.iAge}</div>,
    sortFn: "basic",
  }),
  columnHelper.accessor("szSex", {
    header: ({ column }) => (
      <PatientTableColumnHeader column={column} title="Sex" />
    ),
    sortFn: "text",
  }),
  columnHelper.accessor((row) => row.diagnose?.szDiagnose ?? "", {
    id: "diagnose",
    header: ({ column }) => (
      <PatientTableColumnHeader column={column} title="Diagnosis" />
    ),
    cell: ({ row }) => row.original.diagnose?.szDiagnose ?? "-",
    sortFn: "text",
  }),
  columnHelper.accessor((row) => row.user.szPhone, {
    id: "phone",
    header: "Phone",
    cell: ({ row }) => row.original.user.szPhone,
    enableSorting: false,
  }),
  columnHelper.display({
    id: "actions",
    header: () => <div className="text-center">Action</div>,
    cell: ({ row }) => (
      <div className="flex justify-center gap-2">
        <PatientPermissionSheet patient={row.original} />
        <Button
          size="sm"
          nativeButton={false}
          render={<Link href={`/patient/${row.original.szPatientProfileId}`} />}
        >
          Detail
          <ChevronRight data-icon="inline-end" />
        </Button>
      </div>
    ),
    enableSorting: false,
  }),
])
