export type Employee = {
  id: string
  name: string
  email: string
  phone: string
  role: string
  active: boolean
  photo_url?: string
  created_at: string
  updated_at: string
}

export type Attendance = {
  id: string
  employeeId: string
  name: string
  email: string
  date: string
  time: string
  typeStatus: string
}