export type DashboardDistributionBucket = {
  label: string
  patients: number
}

export type DashboardFollowUpPatient = {
  szPatientProfileId: string
  name: string
  phone: string
  last_login_at: string | null
  account_created_at: string
  inactivity_days: number
}

export type DashboardOverview = {
  summary: {
    registered_patients: number
    active_patients: number
    active_with_control: number
    active_with_medicine: number
    active_with_both: number
    routine_patients: number
    monitoring_patients: number
    total_monitoring_entries: number
    average_entries_per_patient: number
    follow_up_patients: number
    completeness_percentage: number | null
  }
  monitoring: {
    period_days: number
    min_entries_for_routine: number
    patients_with_entries: number
    total_entries: number
    average_entries_per_patient: number
    distribution: DashboardDistributionBucket[]
  }
  follow_ups: DashboardFollowUpPatient[]
  follow_up_limit: number
  generated_at: string
}
