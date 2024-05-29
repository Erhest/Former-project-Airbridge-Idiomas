import React from 'react';
import { Box, Typography, Avatar } from '@mui/material';

const Header: React.FC = () => {
    return (
        <Box
            sx={{
                width: '100vw',
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                padding: '0.1em',
                paddingX: '2em',
                backgroundColor: '#48486A',
                position: 'fixed',
                top: 0,
                zIndex: 999,
            }}
        >
            <Box sx={{ display: 'flex', alignItems: 'center' }}>
                <img src="/path/to/logo.png" alt="Airbridge Logo" width="45px" height="auto" />
            </Box>
            <Avatar sx={{ bgcolor: 'white', cursor: 'pointer' }} />
        </Box>
    )
}

export default Header