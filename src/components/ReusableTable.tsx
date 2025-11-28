import React from 'react'
import {
  Card, CardContent, CardActions, Typography,
  IconButton, Stack, TablePagination, Box, Avatar
} from '@mui/material'
import EditIcon from '@mui/icons-material/Edit'
import DeleteIcon from '@mui/icons-material/Delete'

type Column<T> = { key: keyof T; label: string; render?: (row: T) => React.ReactNode}

type Props<T> = {
  columns: Column<T>[]
  data: T[]
  total: number
  page: number
  rowsPerPage: number
  onPageChange: (newPage: number) => void
  onRowsPerPageChange: (newRows: number) => void
  onEdit?: (row: T) => void
  onDeactivate?: (row: T) => void
}

export default function ReusableTable<T extends { id?: string }>({
  columns,
  data,
  total,
  page,
  rowsPerPage,
  onPageChange,
  onRowsPerPageChange,
  onEdit,
  onDeactivate
}: Props<T>) {
  return (
    <>
      <Stack spacing={2}>
        {data.map((row) => (
          <Card key={(row.id as string) || Math.random()} sx={{ width: '100%' }}>
             <CardContent
              sx={{
                pb: 0,
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'flex-start', // teks rata atas
              }}
            >
              {/* Bagian kiri: teks */}
              <Box>
                {columns.map((c) =>
                  c.key === 'photo_url' ? null : (
                    <Box
                      key={String(c.key)}
                      display="flex"
                      mb={0.5}
                    >
                      <Typography
                        variant="body2"
                        sx={{ fontWeight: 'bold', minWidth: 70 }} // label lebar tetap
                      >
                        {c.label}
                      </Typography>
                      <Typography variant="body2">
                        {String(row[c.key] ?? '')}
                      </Typography>
                    </Box>
                  )
                )}
              </Box>

              {/* Bagian kanan: avatar */}
              <Stack direction="row" spacing={1} alignItems="center">
                <Avatar
                  src={import.meta.env.VITE_EMPLOYEE_API + String((row as any).photo_url)}
                  alt={String((row as any).name)}
                  sx={{
                    height: 120,
                    width: 'auto',
                    borderRadius: '50%',
                  }}
                />
              </Stack>
            </CardContent>
            <CardActions sx={{ pt: 0 }}> 
              {onEdit && (
                <IconButton onClick={() => onEdit(row)}>
                  <EditIcon />
                </IconButton>
              )}
              {onDeactivate && (
                <IconButton onClick={() => onDeactivate(row)}>
                  <DeleteIcon />
                </IconButton>
              )}
            </CardActions>
          </Card>
        ))}
      </Stack>

      <TablePagination
        component="div"
        count={total}
        page={page}
        onPageChange={(_, newPage) => onPageChange(newPage)}
        rowsPerPage={rowsPerPage}
        onRowsPerPageChange={(e) => onRowsPerPageChange(parseInt(e.target.value, 10))}
        rowsPerPageOptions={[5, 10, 25]}
      />
    </>
  )
}
