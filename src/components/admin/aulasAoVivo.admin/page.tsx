// pages/aulasAoVivo.admin/page.tsx
import React from 'react';
import { Box, Typography, Button, TextField, Container, Card, CardContent, Grid } from '@mui/material';

const AulasAoVivo: React.FC = () => {
  return (
    <Container maxWidth="sm" sx={{ bgcolor: '#0b0d3c', color: '#fff', paddingTop: '2rem', paddingBottom: '2rem' }}>
      <Typography variant="h5" sx={{ textAlign: 'center', marginBottom: '1rem', fontWeight: 'bold' }}>
        Aulas Particulares / ao vivo
      </Typography>
      <Card sx={{ marginBottom: '2rem', bgcolor: '#3b3f70' }}>
        <CardContent>
          <Typography variant="h6">Professor: X</Typography>
          <Typography variant="body1">Assunto: X</Typography>
          <Typography variant="body2">Início: xx:xx</Typography>
          <Typography variant="body2">Até: xx:xx</Typography>
          <Box sx={{ display: 'flex', justifyContent: 'center', marginTop: '1rem' }}>
            <Button variant="contained" color="success">Assistir</Button>
          </Box>
        </CardContent>
      </Card>

      <Typography variant="h6" sx={{ marginBottom: '1rem', fontWeight: 'bold' }}>Lista de aulas</Typography>
      <Card sx={{ marginBottom: '2rem', bgcolor: '#3b3f70' }}>
        <CardContent>
          {Array(3).fill(0).map((_, index) => (
            <Box key={index} sx={{ marginBottom: '1rem' }}>
              <Typography variant="body1">Professor: X</Typography>
              <Typography variant="body1">Assunto: X</Typography>
              <Typography variant="body2">Início: xx:xx</Typography>
              <Typography variant="body2">Até: xx:xx</Typography>
            </Box>
          ))}
        </CardContent>
      </Card>

      <Typography variant="h6" sx={{ marginBottom: '1rem', fontWeight: 'bold' }}>Aula particular</Typography>
      <Box component="form" noValidate autoComplete="off" sx={{ marginBottom: '2rem' }}>
        <TextField
          fullWidth
          label="Matéria"
          margin="normal"
          variant="filled"
          sx={{ bgcolor: '#3b3f70', borderRadius: '4px' }}
        />
        <Grid container spacing={2}>
          <Grid item xs={6}>
            <TextField
              fullWidth
              label="Data"
              margin="normal"
              variant="filled"
              sx={{ bgcolor: '#3b3f70', borderRadius: '4px' }}
            />
          </Grid>
          <Grid item xs={6}>
            <TextField
              fullWidth
              label="Horário"
              margin="normal"
              variant="filled"
              sx={{ bgcolor: '#3b3f70', borderRadius: '4px' }}
            />
          </Grid>
        </Grid>
        <TextField
          fullWidth
          label="Dúvidas e observações"
          margin="normal"
          variant="filled"
          multiline
          rows={4}
          sx={{ bgcolor: '#3b3f70', borderRadius: '4px' }}
        />
        <Box sx={{ display: 'flex', justifyContent: 'center', marginTop: '1rem' }}>
          <Button variant="contained" color="success">Confirmar</Button>
        </Box>
      </Box>
    </Container>
  );
};

export default AulasAoVivo;
