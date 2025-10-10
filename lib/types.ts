export interface Customer {
  id: string
  name: string
  phone: string | null
  email: string | null
  created_at: string
  updated_at: string
}

export interface Job {
  id: string
  job_number: number
  customer_id: string | null
  customer_name: string
  phone_number: string | null
  vehicle_year: string | null
  vehicle_make: string | null
  vehicle_model: string | null
  license_plate: string | null
  service_description: string
  additional_notes: string | null
  estimated_cost: number | null
  status: "waiting" | "in_progress" | "completed"
  created_at: string
  updated_at: string
}

export interface ScheduledJob {
  id: string
  job_id: string | null
  job_title: string
  customer_name: string
  day_of_week: number
  start_time: string
  duration_minutes: number
  week_start_date: string
  notes: string | null
  created_at: string
  updated_at: string
}

export interface BlockedTime {
  id: string
  block_title: string
  day_of_week: number
  start_time: string
  duration_minutes: number
  week_start_date: string
  reason: string | null
  created_at: string
  updated_at: string
}
