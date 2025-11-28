import React from 'react'
import {
  Dialog, DialogTitle, DialogContent, DialogActions,
  Button, TextField, Stack, MenuItem, Snackbar, Alert
} from '@mui/material'

type Props = {  
  open: boolean
  editing: boolean
  title?: string
  initial?: Record<string, any>
  onClose: () => void
  onSubmit: (values: Record<string, any>) => void
}

export default function ModalForm({ open, editing, title, initial = {}, onClose, onSubmit }: Props) {
  const [values, setValues] = React.useState<Record<string, any>>({
    role: 'EMPLOYEE', // default role
    ...initial
  })
  const [errors, setErrors] = React.useState<Record<string, string>>({})
  const [toast, setToast] = React.useState<{ message: string; severity: 'error' | 'success' } | null>(null)

  React.useEffect(() => setValues({ role: 'EMPLOYEE', ...initial }), [open])

  const validate = () => {
    const errs: Record<string, string> = {}

    // name
    if (!values.name) errs.name = 'Name is required'
    else if (values.name.length > 255) errs.name = 'Max 255 characters'

    // email
    if (!values.email) errs.email = 'Email is required'
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email)) errs.email = 'Invalid email format'
    else if (values.email.length > 255) errs.email = 'Max 255 characters'

    // role
    if (!values.role) errs.role = 'Role is required'

    // phone (optional)
    if (values.phone && values.phone.length > 50) errs.phone = 'Max 50 characters'
    else if (values.phone && !/^[0-9+\-()\s]+$/.test(values.phone)) errs.phone = 'Invalid phone format'

    // password
    if (!editing){
      if (!values.password) errs.password = 'Password is required'
      else if (values.password.length > 255) errs.password = 'Max 255 characters'
      else if (!/(?=.*[A-Za-z])(?=.*\d)(?=.*[^A-Za-z\d]).{8,}/.test(values.password)) {
        errs.password = 'Password must contain letters, numbers, and symbols'
      }
    }

    setErrors(errs)
    return Object.keys(errs).length === 0
  }

  const handleSubmit = () => {
    if (validate()) {
        onSubmit(values)
    }
  }

  return (
    <>
      <Dialog open={open} onClose={onClose} fullWidth>
        <DialogTitle>{title}</DialogTitle>
        <DialogContent>
          <Stack spacing={2} sx={{ mt: 1 }}>
            <TextField
              label="Name"
              autoComplete="off"
              size="small"
              value={values.name || ''}
              onChange={(e) => setValues({ ...values, name: e.target.value })}
              error={!!errors.name}
              helperText={errors.name}
              required
            />
            <TextField
              label="Email"
              autoComplete="off"
              size="small"
              value={values.email || ''}
              onChange={(e) => setValues({ ...values, email: e.target.value })}
              error={!!errors.email}
              helperText={errors.email}
              required
              disabled={editing}  
            />
            <TextField
              select
              label="Role"
              autoComplete="off"
              size="small"
              value={values.role}
              onChange={(e) => setValues({ ...values, role: e.target.value })}
              error={!!errors.role}
              helperText={errors.role}
              required
            >
              <MenuItem value="EMPLOYEE">EMPLOYEE</MenuItem>
              <MenuItem value="ADMIN">ADMIN</MenuItem>
            </TextField>
            <TextField
              label="Phone"
              autoComplete="off"
              size="small"
              value={values.phone || ''}
              onChange={(e) => setValues({ ...values, phone: e.target.value })}
              error={!!errors.phone}
              helperText={errors.phone}
            />
            {!editing && (
            <TextField
              label="Password"
              autoComplete="new-password"
              type="password"
              size="small"
              value={values.password || ''}
              onChange={(e) => setValues({ ...values, password: e.target.value })}
              error={!!errors.password}
              helperText={errors.password}
              required
            />)}
          </Stack>
        </DialogContent>
        <DialogActions>
          <Button onClick={onClose}>Cancel</Button>
          <Button onClick={handleSubmit} variant="contained">Save</Button>
        </DialogActions>
      </Dialog>

      <Snackbar open={!!toast} autoHideDuration={4000} onClose={() => setToast(null)} anchorOrigin={{ vertical: 'bottom', horizontal: 'center' }}>
        {toast ? (
          <Alert severity={toast.severity} sx={{ width: '100%' }}>
            {toast.message}
          </Alert>
        ) : undefined}
      </Snackbar>
    </>
  )
}
