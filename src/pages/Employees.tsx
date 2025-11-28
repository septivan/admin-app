import React from 'react'
import { Container, Button, Stack, Snackbar, Alert } from '@mui/material'
import { employeeApi } from '../services/api'
import ReusableTable from '../components/ReusableTable'
import ModalForm from '../components/ModalForm'
import ConfirmDialog from '../components/ConfirmDialog'
import { Employee } from '../types'

export default function Employees() {
  const [data, setData] = React.useState<Employee[]>([])
  const [page, setPage] = React.useState(0)
  const [rowsPerPage, setRowsPerPage] = React.useState(5)
  const [total, setTotal] = React.useState(0)

  const [loading, setLoading] = React.useState(false)
  const [open, setOpen] = React.useState(false)
  const [editing, setEditing] = React.useState<Employee | null>(null)
  const [toast, setToast] = React.useState<{ message: string; severity: 'error' | 'success' } | null>(null)

  const [confirmOpen, setConfirmOpen] = React.useState(false)
  const [selectedRow, setSelectedRow] = React.useState<Employee | null>(null)

  async function fetchList(p = page, l = rowsPerPage) {
    setLoading(true)
    try {
      const res = await employeeApi.post('/listemployee', { page: p + 1, limit: l })
      setData(res.data.items || [])
      setTotal(res.data.total || 0)
    } catch (e) {
      console.error(e)
    } finally { setLoading(false) }
  }

  React.useEffect(() => { fetchList() }, [page, rowsPerPage])

  async function onSubmit(values: any) {
    try {
       const payload = {
        ...values,
        password_hash: values.password,
      }
      if (editing) {
        await employeeApi.post('/updateEmployee', { id: editing.id, ...payload })
      } else {
        await employeeApi.post('/createEmployee', payload)
      }
      setOpen(false)
      setEditing(null)
      await fetchList()
    } catch (e) { 
      console.error(e); 
      setToast({ message: 'Validation failed, please check inputs', severity: 'error' })
    }
  }

  async function onDeactivate(row: Employee) {
    setSelectedRow(row)
    setConfirmOpen(true)  
  }

  async function handleConfirmDelete() {
    if (!selectedRow) return
    try {
      await employeeApi.post('/deleteEmployee', { id: selectedRow.id })
      fetchList()
      setToast({ message: 'Deactive Succes', severity: 'success' })
    } catch (e) {
      console.error(e)
    } finally {
      setConfirmOpen(false)
      setSelectedRow(null)
    }
  }

  return (
    <Container sx={{ mt: 3 }}>
      <Stack direction="row" justifyContent="space-between" sx={{ mb: 2 }}>
        <Button variant="contained" onClick={() => { setEditing(null); setOpen(true) }}>Create Employee</Button>
      </Stack>

      <ReusableTable
        columns={[
          { key: 'name', label: 'Name' },
          { key: 'email', label: 'Email' },
          { key: 'phone', label: 'Phone' },
          { key: 'role', label: 'Role' },
          { key: 'active', label: 'Active' },
          { key: 'photo_url', label: 'Photo'},
        ]}
        data={data}
        total={total}
        page={page}
        rowsPerPage={rowsPerPage}
        onPageChange={(newPage) => setPage(newPage)}
        onRowsPerPageChange={(newRows) => setRowsPerPage(newRows)}
        onEdit={(r) => { setEditing(r); setOpen(true) }}
        onDeactivate={onDeactivate}
      />

      <ModalForm open={open} editing={editing? true : false} title={editing ? 'Edit Employee' : 'Create Employee'} initial={editing || {}} onClose={() => setOpen(false)} onSubmit={onSubmit} />
      
      <Snackbar open={!!toast} autoHideDuration={4000} onClose={() => setToast(null)} anchorOrigin={{ vertical: 'bottom', horizontal: 'center' }} sx={{ mb: 2 }}>
        {toast ? (
          <Alert severity={toast.severity} sx={{ width: '100%' }}>
            {toast.message}
          </Alert>
        ) : undefined}
      </Snackbar>

      <ConfirmDialog
        open={confirmOpen}
        title="Deactivate Employee"
        message={`Are you sure you want to deactivate ${selectedRow?.name}?`}
        onClose={() => setConfirmOpen(false)}
        onConfirm={handleConfirmDelete}
      />
    </Container>
  )
}
