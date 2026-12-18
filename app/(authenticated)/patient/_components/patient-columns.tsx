"use client"

import { type ColumnDef } from "@tanstack/react-table"
import { type TableFeatures } from "@tanstack/table-core"
import { type PatientProfile } from "@/app/(authenticated)/patient/_data/patient-types"

export const columns: ColumnDef<TableFeatures, PatientProfile>[] = [
  {
    accessorKey: "szPatientProfileId",
    header: () => <div className="px-4 py-1">Patient ID</div>,
    cell: ({ row }) => <div className="px-4 py-1">{row.original.szPatientProfileId}</div>,
  },
  {
    id: "name",
    header: () => <div className="px-4 py-1">Name</div>,
    cell: ({ row }) => <div className="px-4 py-1 max-w-60 truncate">{row.original.user.szName}</div>,
  },
  {
    id: "nik",
    header: () => <div className="px-4 py-1">NIK</div>,
    cell: ({ row }) => <div className="px-4 py-1">{row.original.user.szNIK}</div>,
  },
  {
    accessorKey: "iAge",
    header: () => <div className="px-4 py-1 text-center">Age</div>,
    cell: ({ row }) => <div className="px-4 py-1 text-center">{row.original.iAge}</div>,
  },
  {
    accessorKey: "szSex",
    header: () => <div className="px-4 py-1">Sex</div>,
    cell: ({ row }) => <div className="px-4 py-1">{row.original.szSex}</div>,
  },
  {
    id: "diagnose",
    header: () => <div className="px-4 py-1">Diagnosis</div>,
    cell: ({ row }) => <div className="px-4 py-1">{row.original.diagnose?.szDiagnose ?? "-"}</div>,
  },
  {
    id: "phone",
    header: () => <div className="px-4 py-1">Phone</div>,
    cell: ({ row }) => <div className="px-4 py-1">{row.original.user.szPhone}</div>,
  },
  {
    id: "actions",
    cell: () => <div />,
  },
]
