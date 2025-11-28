import axios from 'axios'


export const authApi = axios.create({
  baseURL: import.meta.env.VITE_AUTH_API,
  headers: { 'Content-Type': 'application/json' }
})

authApi.interceptors.request.use((config) => {
  try {
    const token = localStorage.getItem('token')
    if (token && config.headers) config.headers['Authorization'] = `Bearer ${token}`
  } catch (e) {}
  return config
})

export const employeeApi = axios.create({
  baseURL: import.meta.env.VITE_EMPLOYEE_API,
  headers: { 'Content-Type': 'application/json' }
})

employeeApi.interceptors.request.use((config) => {
  try {
    const token = localStorage.getItem('token')
    if (token && config.headers) config.headers['Authorization'] = `Bearer ${token}`
  } catch (e) {}
  return config
})


export const attendanceApi = axios.create({
  baseURL: import.meta.env.VITE_ATTENDANCE_API,
  headers: { 'Content-Type': 'application/json' }
})

attendanceApi.interceptors.request.use((config) => {
  try {
    const token = localStorage.getItem('token')
    if (token && config.headers) config.headers['Authorization'] = `Bearer ${token}`
  } catch (e) {}
  return config
})
