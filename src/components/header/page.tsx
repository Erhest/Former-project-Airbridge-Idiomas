import React from 'react';
import { Box, Typography, Avatar } from '@mui/material';

const Header: React.FC = () => {
    return (
        <Box
            sx={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                padding: '25px',
                backgroundColor: '#48486A',
                borderRadius: '25px',
                marginBottom: '20px'
            }}
        >
            <Box sx={{ display: 'flex', alignItems: 'center' }}>
                <img src="/path/to/logo.png" alt="Airbridge Logo" width="45px" height="auto" />
                <Typography variant="h6" sx={{ marginLeft: '10px', color: 'white' }}>
                    AIRBRIDGE CURSO DE IDIOMAS
                </Typography>
            </Box>
            <Avatar sx={{ bgcolor: 'white', cursor: 'pointer' }} />
        </Box>
    )
}

export default Header