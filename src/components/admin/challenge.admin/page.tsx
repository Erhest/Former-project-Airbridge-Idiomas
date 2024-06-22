import React from 'react';
import { Box, Grid } from '@mui/material';
import CreateExercise from '../addExercicio.admin/page';
import CreateChallenge from '../createChallenge.admin/page';


const AdminPage: React.FC = () => {
  return (
    <Box sx={{ padding: 4 }}>
      <Grid container spacing={4}>
        <Grid item xs={12} md={6}>
          <CreateExercise />
        </Grid>
        <Grid item xs={12} md={6}>
          <CreateChallenge />
        </Grid>
      </Grid>
    </Box>
  )
}

export default AdminPage