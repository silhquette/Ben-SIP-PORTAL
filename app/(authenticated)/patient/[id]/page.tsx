import { AppSidebar } from "@/components/app-sidebar"
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb"
import { Separator } from "@/components/ui/separator"
import {
  SidebarInset,
  SidebarProvider,
  SidebarTrigger,
} from "@/components/ui/sidebar"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import MedicineTabContent from "./medicine/medicine-tab-content"
import ControlTabContent from "./control/control-tab-content"
import SimpleScreeningTabContent from "./screening/simple-screening-tab-content"
import AngkakuTabContent from "./screening/angkaku-tab-content"
import { getPatient } from "@/lib/data/patients"
import { getPatientControls } from "@/lib/data/patient-controls"
import { getPatientMedicines } from "@/lib/data/patient-medicines"
import { authedFetch } from "@/lib/data/auth"
import type { ScreeningRecord } from "@/lib/data/screening-types"
import PatientRiskOverview from "./patient-risk-overview"
import PatientProfileOverview from "./patient-profile-overview"

export default async function Page({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params
  const [patient, controls, medicines, simpleScreenings, angkakuScreenings] = await Promise.all([
    getPatient(id),
    getPatientControls(id),
    getPatientMedicines(id),
    authedFetch<ScreeningRecord[]>(`/api/v1/screening/simple/${id}`),
    authedFetch<ScreeningRecord[]>(`/api/v1/screening/angkaku/${id}`),
  ])

  return (
    <SidebarProvider
      style={
        {
          "--sidebar-width": "19rem",
        } as React.CSSProperties
      }
    >
      <AppSidebar />
      <SidebarInset>
        <header className="flex h-16 shrink-0 items-center gap-2 px-4">
          <SidebarTrigger className="-ml-1" />
          <Separator
            orientation="vertical"
            className="mr-2 data-vertical:h-4 data-vertical:self-auto"
          />
          <Breadcrumb>
            <BreadcrumbList>
              <BreadcrumbItem className="hidden md:block">
                <BreadcrumbLink href="/patient">Pasien</BreadcrumbLink>
              </BreadcrumbItem>
              <BreadcrumbSeparator className="hidden md:block" />
              <BreadcrumbItem>
                 <BreadcrumbPage>{patient.user.szName}</BreadcrumbPage>
              </BreadcrumbItem>
            </BreadcrumbList>
          </Breadcrumb>
        </header>
        <div className="flex flex-1 flex-col gap-4 p-4 pt-0">
          <PatientProfileOverview patient={patient} />
          <PatientRiskOverview patient={patient} screenings={[...simpleScreenings, ...angkakuScreenings]} />
          <Tabs defaultValue="overview">
            <TabsList variant="line">
              <TabsTrigger value="screening-simple">Screening Singkat</TabsTrigger>
              <TabsTrigger value="screening-angkaku">Pantau Angkaku</TabsTrigger>
              <TabsTrigger value="medicine">Obatku</TabsTrigger>
              <TabsTrigger value="control">Kontrolku</TabsTrigger>
            </TabsList>
            <TabsContent value='screening-simple'>
              <SimpleScreeningTabContent profileId={id} />
            </TabsContent>
            <TabsContent value='screening-angkaku'>
              <AngkakuTabContent profileId={id} />
            </TabsContent>
            <TabsContent value='medicine'>
              <MedicineTabContent profileId={id} initialMedicines={medicines} />
            </TabsContent>
            <TabsContent value='control'>
              <ControlTabContent profileId={id} initialControls={controls} />
            </TabsContent>
          </Tabs>
        </div>
      </SidebarInset>
    </SidebarProvider>
  )
}
