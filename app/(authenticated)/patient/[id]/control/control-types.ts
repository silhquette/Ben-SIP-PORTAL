export interface PatientControl {
  szControlId: string
  szPatientProfileId: string
  dtmControl: string
  dtmControlTime: string
  szLocation: string
  szDescription: string
  bActive: boolean
  bFinished: boolean
  created_at: string
  updated_at: string
  deleted_at: string | null
}
