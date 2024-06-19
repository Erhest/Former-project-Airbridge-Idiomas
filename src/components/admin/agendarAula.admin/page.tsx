// components/AgendarAula.js
import React, { useState } from 'react'
import { Box, Typography, Button, TextField, MenuItem, Select, FormControl, InputLabel, Checkbox, List, ListItem, ListItemText, IconButton, Collapse } from '@mui/material'
import { ExpandLess, ExpandMore } from '@mui/icons-material'

const AgendarAula = () => {
  const [selectedProfessor, setSelectedProfessor] = useState('')
  const [data, setData] = useState('')
  const [mes, setMes] = useState('')
  const [horario, setHorario] = useState('')
  const [materia, setMateria] = useState('')
  const [open, setOpen] = useState(false)

  const handleChangeProfessor = (event) => {
    setSelectedProfessor(event.target.value)
  }

  const handleToggle = () => {
    setOpen(!open)
  }

  const handleSubmit = () => {
    // Lógica de agendamento da aula
  }

  const handleDelete = () => {
    // Lógica de deletar aula agendada
  }

  return (
    <Box sx={{ padding: 2, color: '#FFFFFF' }}>
      <Button onClick={() => window.history.back()} sx={{ marginBottom: 2, color: '#FFFFFF' }}>
        <Typography variant="body1" sx={{ color: '#FFFFFF' }}>Voltar</Typography>
      </Button>
      <Typography variant="h5" gutterBottom sx={{ color: '#FFFFFF' }}>
        Agendar Aula
      </Typography>
      <FormControl fullWidth margin="normal">
        <InputLabel id="professor-label" sx={{ color: '#FFFFFF' }}>Nome dos professores</InputLabel>
        <Select
          labelId="professor-label"
          value={selectedProfessor}
          onChange={handleChangeProfessor}
          sx={{ color: '#FFFFFF' }}
        >
          <MenuItem value=""><em>None</em></MenuItem>
          <MenuItem value="Professor 1">Professor 1</MenuItem>
          <MenuItem value="Professor 2">Professor 2</MenuItem>
        </Select>
      </FormControl>
      <TextField
        fullWidth
        margin="normal"
        label="Data"
        value={data}
        onChange={(e) => setData(e.target.value)}
        InputLabelProps={{ style: { color: '#FFFFFF' } }}
        InputProps={{ style: { color: '#FFFFFF' } }}
      />
      <TextField
        fullWidth
        margin="normal"
        label="Mês"
        value={mes}
        onChange={(e) => setMes(e.target.value)}
        InputLabelProps={{ style: { color: '#FFFFFF' } }}
        InputProps={{ style: { color: '#FFFFFF' } }}
      />
      <TextField
        fullWidth
        margin="normal"
        label="Horario"
        value={horario}
        onChange={(e) => setHorario(e.target.value)}
        InputLabelProps={{ style: { color: '#FFFFFF' } }}
        InputProps={{ style: { color: '#FFFFFF' } }}
      />
      <TextField
        fullWidth
        margin="normal"
        label="Matéria"
        value={materia}
        onChange={(e) => setMateria(e.target.value)}
        InputLabelProps={{ style: { color: '#FFFFFF' } }}
        InputProps={{ style: { color: '#FFFFFF' } }}
      />
      <Button variant="contained" color="primary" onClick={handleSubmit} fullWidth>
        Confirmar
      </Button>
      <Button onClick={handleToggle} fullWidth sx={{ marginTop: 2, color: '#FFFFFF' }}>
        <Typography variant="body1" sx={{ color: '#FFFFFF' }}>Aulas agendadas</Typography>
        {open ? <ExpandLess sx={{ color: '#FFFFFF' }} /> : <ExpandMore sx={{ color: '#FFFFFF' }} />}
      </Button>
      <Collapse in={open} timeout="auto" unmountOnExit>
        <List>
          <ListItem>
            <Checkbox sx={{ color: '#FFFFFF' }} />
            <ListItemText primary="Nome do professor" secondary="Data: xx/xx Hora: xx:xx" sx={{ color: '#FFFFFF' }} />
          </ListItem>
          <ListItem>
            <Checkbox sx={{ color: '#FFFFFF' }} />
            <ListItemText primary="Nome do professor" secondary="Data: xx/xx Hora: xx:xx" sx={{ color: '#FFFFFF' }} />
          </ListItem>
          <ListItem>
            <Checkbox sx={{ color: '#FFFFFF' }} />
            <ListItemText primary="Nome do professor" secondary="Data: xx/xx Hora: xx:xx" sx={{ color: '#FFFFFF' }} />
          </ListItem>
        </List>
        <Button variant="contained" color="secondary" onClick={handleDelete} fullWidth>
          Deletar
        </Button>
      </Collapse>
    </Box>
  )
}

export default AgendarAula