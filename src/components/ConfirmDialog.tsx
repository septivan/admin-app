import React from 'react'
import {
  Dialog, DialogTitle, DialogContent, DialogActions,
  Button, Typography, useTheme, useMediaQuery
} from '@mui/material'

type ConfirmDialogProps = {
  open: boolean
  title?: string
  message?: string
  onClose: () => void
  onConfirm: () => void
}

export default function ConfirmDialog({ open, title, message, onClose, onConfirm }: ConfirmDialogProps) {
  const theme = useTheme()
  const isMobile = useMediaQuery(theme.breakpoints.down('sm'))

  return (
    <Dialog open={open} onClose={onClose} fullWidth maxWidth="xs">
      <DialogTitle
        sx={{
          fontSize: isMobile ? '1rem' : '1.25rem',
          textAlign: 'center'
        }}
      >
        {title || 'Confirm'}
      </DialogTitle>
      <DialogContent>
        <Typography
          sx={{
            fontSize: isMobile ? '0.9rem' : '1rem',
            textAlign: 'center'
          }}
        >
          {message || 'Are you sure?'}
        </Typography>
      </DialogContent>
      <DialogActions sx={{ justifyContent: 'center', gap: 2, pb: 2 }}>
        <Button
          onClick={onClose}
          variant="outlined"
          size={isMobile ? 'small' : 'medium'}
        >
          Cancel
        </Button>
        <Button
          onClick={onConfirm}
          variant="contained"
          color="error"
          size={isMobile ? 'small' : 'medium'}
        >
          Delete
        </Button>
      </DialogActions>
    </Dialog>
  )
}
