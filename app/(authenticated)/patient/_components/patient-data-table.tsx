"use client"

import { useEffect, useMemo, useState } from "react"
import { ChevronLeft, ChevronRight, ChevronsLeft, ChevronsRight, LockKeyhole } from "lucide-react"

import type { PatientProfile } from "../_data/patient-types"
import { Button, buttonVariants } from "@/components/ui/button"
import { Checkbox } from "@/components/ui/checkbox"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetFooter,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import Link from "next/link"

type SortKey =
  | "szPatientId"
  | "name"
  | "nik"
  | "iAge"
  | "szSex"
  | "szJob"
  | "diagnose"
  | "phone"

const pageSizeOptions = [10, 20, 30, 50]

function getAddress(patient: PatientProfile) {
  return [patient.szAddress1, patient.szAddress2, patient.szAddress3]
    .filter(Boolean)
    .join(", ")
}

function getSortValue(patient: PatientProfile, key: SortKey) {
  switch (key) {
    case "name":
      return patient.user.szName
    case "nik":
      return patient.user.szNIK
    case "phone":
      return patient.user.szPhone
    case "diagnose":
      return patient.diagnose.szDiagnose
    default:
      return patient[key]
  }
}

export function DataTable({ data }: { data: PatientProfile[] }) {
  const [search, setSearch] = useState("")
  const [sortKey, setSortKey] = useState<SortKey>("name")
  const [sortDirection, setSortDirection] = useState<"asc" | "desc">("asc")
  const [pageIndex, setPageIndex] = useState(0)
  const [pageSize, setPageSize] = useState(10)
  const [selectedIds, setSelectedIds] = useState<Set<string>>(new Set())
  const [permissionPatient, setPermissionPatient] = useState<PatientProfile | null>(null)

  const filteredData = useMemo(() => {
    const query = search.trim().toLowerCase()
    const result = data.filter((patient) => {
      if (!query) return true

      return [
        patient.szPatientId,
        patient.user.szName,
        patient.user.szNIK,
        patient.user.szPhone,
        patient.diagnose.szDiagnose,
        getAddress(patient),
      ].some((value) => value.toLowerCase().includes(query))
    })

    return result.sort((first, second) => {
      const firstValue = getSortValue(first, sortKey)
      const secondValue = getSortValue(second, sortKey)
      const comparison = typeof firstValue === "number" && typeof secondValue === "number"
        ? firstValue - secondValue
        : String(firstValue).localeCompare(String(secondValue))

      return sortDirection === "asc" ? comparison : -comparison
    })
  }, [data, search, sortDirection, sortKey])

  const pageCount = Math.max(1, Math.ceil(filteredData.length / pageSize))
  const currentPage = Math.min(pageIndex, pageCount - 1)
  const pageData = filteredData.slice(currentPage * pageSize, (currentPage + 1) * pageSize)
  const pageIds = pageData.map((patient) => patient.szPatientId)
  const allPageSelected = pageIds.length > 0 && pageIds.every((id) => selectedIds.has(id))
  const somePageSelected = pageIds.some((id) => selectedIds.has(id))

  useEffect(() => {
    setPageIndex(0)
  }, [search, pageSize, sortKey, sortDirection])

  function toggleSort(key: SortKey) {
    if (sortKey === key) {
      setSortDirection((current) => current === "asc" ? "desc" : "asc")
    } else {
      setSortKey(key)
      setSortDirection("asc")
    }
  }

  function toggleSelected(id: string, checked: boolean) {
    setSelectedIds((current) => {
      const next = new Set(current)
      if (checked) next.add(id)
      else next.delete(id)
      return next
    })
  }

  function togglePageSelection(checked: boolean) {
    setSelectedIds((current) => {
      const next = new Set(current)
      pageIds.forEach((id) => checked ? next.add(id) : next.delete(id))
      return next
    })
  }

  const sortableHeader = (label: string, key: SortKey, className = "") => (
    <button
      type="button"
      className={`font-medium cursor-pointer hover:underline ${className}`}
      onClick={() => toggleSort(key)}
    >
      {label}{sortKey === key ? (sortDirection === "asc" ? " ↑" : " ↓") : ""}
    </button>
  )

  return (
    <div className="flex w-full flex-col gap-4 px-4 lg:px-6">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex flex-1 items-center gap-2">
          <Label htmlFor="patient-search" className="sr-only">Search patients</Label>
          <Input
            id="patient-search"
            value={search}
            onChange={(event) => setSearch(event.target.value)}
            placeholder="Search patients..."
            className="max-w-md"
          />
          {selectedIds.size > 0 && (
            <span className="text-sm text-muted-foreground">{selectedIds.size} selected</span>
          )}
        </div>
      </div>

      <div className="overflow-x-auto rounded-lg border">
        <table className="w-full min-w-[1100px] caption-bottom text-sm">
          <thead className="bg-muted">
            <tr className="border-b">
              <th className="w-12 px-4 py-3">
                <Checkbox
                  checked={allPageSelected}
                  indeterminate={somePageSelected && !allPageSelected}
                  onCheckedChange={(checked) => togglePageSelection(checked === true)}
                  aria-label="Select all patients on this page"
                />
              </th>
              <th className="px-4 py-3 text-left">{sortableHeader("Patient ID", "szPatientId")}</th>
              <th className="px-4 py-3 text-left">{sortableHeader("Name", "name")}</th>
              <th className="px-4 py-3 text-left">{sortableHeader("NIK", "nik")}</th>
              <th className="px-4 py-3 text-center">{sortableHeader("Age", "iAge", "text-center")}</th>
              <th className="px-4 py-3 text-left">{sortableHeader("Sex", "szSex")}</th>
              <th className="px-4 py-3 text-left">{sortableHeader("Job", "szJob")}</th>
              <th className="px-4 py-3 text-left">{sortableHeader("Diagnosis", "diagnose")}</th>
              <th className="px-4 py-3 text-left font-medium">Address</th>
              <th className="px-4 py-3 text-left">{sortableHeader("Phone", "phone")}</th>
              <th className="px-4 py-3 text-center">Action</th>
            </tr>
          </thead>
          <tbody>
            {pageData.length === 0 ? (
              <tr><td colSpan={11} className="h-24 text-center">No patients found.</td></tr>
            ) : pageData.map((patient) => (
              <tr key={patient.szPatientId} className="border-b last:border-0">
                <td className="px-4 py-3">
                  <Checkbox
                    checked={selectedIds.has(patient.szPatientId)}
                    onCheckedChange={(checked) => toggleSelected(patient.szPatientId, checked === true)}
                    aria-label={`Select ${patient.user.szName}`}
                  />
                </td>
                <td className="px-4 py-3">{patient.szPatientId}</td>
                <td className="px-4 py-3">{patient.user.szName}</td>
                <td className="px-4 py-3">{patient.user.szNIK}</td>
                <td className="px-4 py-3 text-center">{patient.iAge}</td>
                <td className="px-4 py-3">{patient.szSex}</td>
                <td className="px-4 py-3">{patient.szJob}</td>
                <td className="px-4 py-3">{patient.diagnose.szDiagnose}</td>
                <td className="px-4 py-3">
                  <div className="max-w-60 line-clamp-2 overflow-hidden whitespace-normal">
                    {getAddress(patient) || "-"}
                  </div>
                </td>
                <td className="px-4 py-3">{patient.user.szPhone}</td>
                <td className="px-4 py-3">
                  <div className="inline-flex gap-2">
                    <Button variant="outline" size="sm" onClick={() => setPermissionPatient(patient)}>
                      <LockKeyhole />
                      Permission
                    </Button>
                    <Link
                      href={`/patient/${patient.szPatientId}`}
                      className={buttonVariants({ variant: "default", size: "sm" })}
                    >
                      Detail
                      <ChevronRight />
                    </Link>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="flex flex-col gap-3 text-sm sm:flex-row sm:items-center sm:justify-between">
        <span className="text-muted-foreground">
          {filteredData.length === 0 ? 0 : currentPage * pageSize + 1}-{Math.min((currentPage + 1) * pageSize, filteredData.length)} of {filteredData.length}
        </span>
        <div className="flex flex-wrap items-center gap-2">
          <Label htmlFor="patient-page-size">Rows per page</Label>
          <Select value={`${pageSize}`} onValueChange={(value) => setPageSize(Number(value))}>
            <SelectTrigger id="patient-page-size" className="w-20" size="sm"><SelectValue /></SelectTrigger>
            <SelectContent>{pageSizeOptions.map((size) => <SelectItem key={size} value={`${size}`}>{size}</SelectItem>)}</SelectContent>
          </Select>
          <span>Page {currentPage + 1} of {pageCount}</span>
          <Button variant="outline" size="icon-sm" onClick={() => setPageIndex(0)} disabled={currentPage === 0} aria-label="First page"><ChevronsLeft /></Button>
          <Button variant="outline" size="icon-sm" onClick={() => setPageIndex((page) => Math.max(0, page - 1))} disabled={currentPage === 0} aria-label="Previous page"><ChevronLeft /></Button>
          <Button variant="outline" size="icon-sm" onClick={() => setPageIndex((page) => Math.min(pageCount - 1, page + 1))} disabled={currentPage >= pageCount - 1} aria-label="Next page"><ChevronRight /></Button>
          <Button variant="outline" size="icon-sm" onClick={() => setPageIndex(pageCount - 1)} disabled={currentPage >= pageCount - 1} aria-label="Last page"><ChevronsRight /></Button>
        </div>
      </div>

      <Sheet open={permissionPatient !== null} onOpenChange={(open) => !open && setPermissionPatient(null)}>
        <SheetContent>
          <SheetHeader>
            <SheetTitle>Permission</SheetTitle>
          </SheetHeader>
          <div className="min-h-40 flex-1 p-4" />
          <SheetFooter>
            <SheetClose render={<Button variant="outline" />}>Close</SheetClose>
          </SheetFooter>
        </SheetContent>
      </Sheet>
    </div>
  )
}
