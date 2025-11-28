import React from 'react'
import {
  Container, Stack, Snackbar, Alert,
  TextField, Button, Card, CardContent, Typography,
  TablePagination, Grid
} from '@mui/material'
import { attendanceApi } from '../services/api'
import { Attendance } from '../types'



export default function Attendances() {
  const [data, setData] = React.useState<Attendance[]>([])
  const [page, setPage] = React.useState(0)
  const [rowsPerPage, setRowsPerPage] = React.useState(5)
  const [total, setTotal] = React.useState(0)

  const [loading, setLoading] = React.useState(false)
  const [toast, setToast] = React.useState<{ message: string; severity: 'error' | 'success' } | null>(null)

  const today = new Date()
  const startOfMonth = new Date(today.getFullYear(), today.getMonth(), 2)
  const [from, setFrom] = React.useState(startOfMonth.toISOString().slice(0, 10))
  const [to, setTo] = React.useState(today.toISOString().slice(0, 10))

  async function fetchList(p = page, l = rowsPerPage) {
    setLoading(true)
    try {
      const res = await attendanceApi.post('/admin/list', {
        page: p + 1,
        limit: l,
        from,
        to,
      })
      setData(res.data.items || [])
      setTotal(res.data.total || 0)
    } catch (e) {
      console.error(e)
      setToast({ message: 'Failed to fetch attendance', severity: 'error' })
    } finally {
      setLoading(false)
    }
  }

  function formatDate(dateStr: string) {
    const d = new Date(dateStr)
    return d.toLocaleDateString('id-ID', {
      day: '2-digit',
      month: '2-digit',
      year: 'numeric',
    }) // hasil: dd/mm/yyyy
  }

  function formatTime(timeStr: string) {
    const d = new Date(timeStr)
    return d.toLocaleTimeString('id-ID', {
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit',
    }) + ' WIB'
  }


  React.useEffect(() => { fetchList() }, [page, rowsPerPage])

  return (
    <Container sx={{ mt: 3 }}>
      <Stack direction="row" spacing={2} sx={{ mb: 2 }}>
        <TextField
          type="date"
          label="From"
          size="small"
          InputLabelProps={{ shrink: true }}
          value={from}
          onChange={(e) => setFrom(e.target.value)}
        />
        <TextField
          type="date"
          label="To"
          size="small"
          InputLabelProps={{ shrink: true }}
          value={to}
          onChange={(e) => setTo(e.target.value)}
        />
        <Button variant="contained" onClick={() => { setPage(0); fetchList(0, rowsPerPage) }}>
          Filter
        </Button>
      </Stack>

      <Stack spacing={2}>
  {data.map((row) => (
    <Card key={row.id || Math.random()}>
      <CardContent>
  <Stack spacing={1}>
    <Stack direction="row" spacing={2}>
      <Typography variant="body2" sx={{ fontWeight: 'bold', minWidth: 120 }}>
        Date Attendance
      </Typography>
      <Typography variant="body2">{formatDate(row.date)}</Typography>
    </Stack>

    <Stack direction="row" spacing={2}>
      <Typography variant="body2" sx={{ fontWeight: 'bold', minWidth: 120 }}>
        Name
      </Typography>
      <Typography variant="body2">{row.name}</Typography>
    </Stack>

    <Stack direction="row" spacing={2}>
      <Typography variant="body2" sx={{ fontWeight: 'bold', minWidth: 120 }}>
        Email
      </Typography>
      <Typography variant="body2">{row.email}</Typography>
    </Stack>

    <Stack direction="row" spacing={2}>
      <Typography variant="body2" sx={{ fontWeight: 'bold', minWidth: 120 }}>
        Time Attendance
      </Typography>
      <Typography variant="body2">{formatTime(row.time)}</Typography>
    </Stack>

    <Stack direction="row" spacing={2}>
      <Typography variant="body2" sx={{ fontWeight: 'bold', minWidth: 120 }}>
        Status Attendance
      </Typography>
      <Typography variant="body2">{row.typeStatus}</Typography>
    </Stack>
  </Stack>
</CardContent>

    </Card>
  ))}
</Stack>


      {/* Pagination */}
      <TablePagination
        component="div"
        count={total}
        page={page}
        onPageChange={(_, newPage) => setPage(newPage)}
        rowsPerPage={rowsPerPage}
        onRowsPerPageChange={(e) => setRowsPerPage(parseInt(e.target.value, 10))}
        rowsPerPageOptions={[5, 10, 25]}
      />

      {/* Snackbar */}
      <Snackbar
        open={!!toast}
        autoHideDuration={4000}
        onClose={() => setToast(null)}
        anchorOrigin={{ vertical: 'bottom', horizontal: 'center' }}
        sx={{ mb: 2 }}
      >
        {toast ? (
          <Alert severity={toast.severity} sx={{ width: '100%' }}>
            {toast.message}
          </Alert>
        ) : undefined}
      </Snackbar>
    </Container>
  )
}
