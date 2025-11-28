import React from 'react'
import {
  Box,
  Button,
  TextField,
  Container,
  Typography,
  Paper,
  Snackbar,
  Alert
} from '@mui/material'
import { authApi } from '../services/api'
import { useNavigate } from 'react-router-dom'
import { useAdmin } from '../contexts/adminContext'

export default function Login() {
  const [email, setEmail] = React.useState('')
  const [password, setPassword] = React.useState('')
  const [errors, setErrors] = React.useState<{ email?: string; password?: string }>({})
  const { login } = useAdmin ()

  const [open, setOpen] = React.useState(false)
  const [errorMessage, setErrorMessage] = React.useState('')
  const navigate = useNavigate()

  async function submit(e?: React.FormEvent) {
    e?.preventDefault()

    // reset error
    setErrors({})

    // validasi sederhana
    const newErrors: { email?: string; password?: string } = {}
    if (!email.trim()) newErrors.email = 'Email harus diisi'
    if (!password.trim()) newErrors.password = 'Password harus diisi'

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors)
      return
    }

    try {
      const res = await authApi.post('/loginAdmin', { email, password })
      const token = res.data?.accessToken
      if (token) {
        login(token, email);
        navigate('/');
      }
    } catch (err) {
      console.error(err)
      setErrorMessage('Login gagal, periksa email dan password')
      setOpen(true)
    }
  }



  return (
    <Box
      sx={{
        minHeight: '100vh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        background: 'linear-gradient(135deg, #f0f4f8 0%, #d9e2ec 100%)'
      }}
    >
      <Container maxWidth="sm">
        <Paper
          elevation={6}
          sx={{
            p: { xs: 3, sm: 4 },
            borderRadius: 3,
            backgroundColor: 'rgba(255, 255, 255, 0.85)',
            backdropFilter: 'blur(10px)',
          }}
        >
          <Box component="form" onSubmit={submit}>
            <Typography
              sx={{
                fontSize: 'clamp(1.4rem, 2.5vw, 2rem)',
                fontWeight: 600,
                textAlign: 'center',
                mb: 2
              }}
            >
              Company Portal
            </Typography>

            <Typography
              sx={{
                fontSize: 'clamp(0.9rem, 1.5vw, 1.1rem)',
                textAlign: 'center',
                color: 'text.secondary',
                mb: 3
              }}
            >
              Sign in to continue
            </Typography>

            <TextField
              label="Email"
              type="email"
              fullWidth
              margin="normal"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              error={Boolean(errors.email)}
              helperText={errors.email}
              InputLabelProps={{
                shrink: true,
                sx: { fontSize: 'clamp(0.8rem, 1.2vw, 1rem)' }
              }}
              sx={{
                '& .MuiInputBase-input': {
                  fontSize: 'clamp(0.9rem, 1.5vw, 1rem)'
                }
              }}
            />

            <TextField
              label="Password"
              type="password"
              fullWidth
              margin="normal"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              error={Boolean(errors.password)}
              helperText={errors.password}
              InputLabelProps={{
                shrink: true,
                sx: { fontSize: 'clamp(0.8rem, 1.2vw, 1rem)' }
              }}
              sx={{
                '& .MuiInputBase-input': {
                  fontSize: 'clamp(0.9rem, 1.5vw, 1rem)'
                }
              }}
            />

            <Button
              type="submit"
              variant="contained"
              fullWidth
              sx={{
                mt: 3,
                py: { xs: 1, sm: 1.2 },
                textTransform: 'none',
                fontWeight: 500,
                fontSize: 'clamp(0.9rem, 1.5vw, 1rem)'
              }}
            >
              Sign In
            </Button>
          </Box>
        </Paper>
      </Container>
      <Snackbar
        open={open}
        autoHideDuration={4000}
        onClose={() => setOpen(false)}
        anchorOrigin={{ vertical: 'bottom', horizontal: 'center' }}
      >
        <Alert severity="error" sx={{ width: '100%' }}>
          {errorMessage}
        </Alert>
      </Snackbar>
    </Box>
  )
}
