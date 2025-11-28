import { createContext, useContext, useState, ReactNode  } from 'react'
import { employeeApi } from '../services/api'

type AdminContextType = {
  employeeName: string | null
  email: string | null
  phone: string | null
  token: string | null
  role: string | null
  login: (tokenValue: string, email: string) => Promise<void>
  logout: () => void
  isAdmin: boolean
}

const AdminContext = createContext<AdminContextType | null>(null)

export function AdminProvider({ children }: { children: ReactNode }) {
  const [employeeName, setEmployeeName] = useState<string | null>(localStorage.getItem('employeeName'))
  const [email, setEmail] = useState<string | null>(localStorage.getItem('email'))
  const [phone, setPhone] = useState<string | null>(localStorage.getItem('phone'))
  const [token, setToken] = useState<string | null>(localStorage.getItem('token'))
  const [role, setRole] = useState<string | null>(localStorage.getItem('role'))

  async function login(tokenValue: string, email: string) {
    
    try {
      const res = await employeeApi.post('/getEmployeeByEmail', 
        { email },
        { headers: { Authorization: `Bearer ${tokenValue}` }}
      )
      setEmployeeName(res.data?.name || null);
      setEmail(email);
      setPhone(res.data?.phone || null);
      setToken(tokenValue)
      setRole(res.data?.role || null)
      
      localStorage.setItem('employeeName', res.data?.name || '')
      localStorage.setItem('email', email || '')
      localStorage.setItem('phone', res.data?.phone || '')
      localStorage.setItem('token', tokenValue)
      localStorage.setItem('role', res.data?.role || '')
    } catch (err) {
      console.error(err)
    }
  }

  function logout() {
    setToken(null)
    setRole(null)
    setEmployeeName(null)
    setEmail(null)
    setPhone(null)
    localStorage.removeItem('employeeName')
    localStorage.removeItem('email')
    localStorage.removeItem('phone')
    localStorage.removeItem('token')
    localStorage.removeItem('role')
  }

  return (
    <AdminContext.Provider value={{ employeeName, email, phone, token, role, login, logout, isAdmin: role === 'ADMIN'  }}>
      {children}
    </AdminContext.Provider>
  )
}

export function useAdmin() {
  const ctx = useContext(AdminContext)
  if (!ctx) {
    throw new Error('useAdmin must be used within AdminProvider')
  }
  return ctx
}
