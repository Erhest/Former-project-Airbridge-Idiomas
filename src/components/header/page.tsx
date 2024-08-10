import { useContext, useState } from 'react';
import { Box, Typography, Avatar, IconButton, Button } from '@mui/material';
import Menu from '@mui/material/Menu';
import MenuItem from '@mui/material/MenuItem';
import { UserContext } from '@/contexts/UserProvider';
import { PageContext } from '@/contexts/PageProvider';

const Header: React.FC = () => {
    const { page, updatePage } = useContext(PageContext)
    const { user, getUser, logoutUser } = useContext(UserContext)
    const [anchorEl, setAnchorEl] = useState(null);
    const open = Boolean(anchorEl);


    const handleClick = (event: Event) => {
        setAnchorEl(event.currentTarget);
    };

    const handleClose = () => {
        setAnchorEl(null);
    };

    const handleMenu = () => {
        handleClose()
        updatePage(4)
    }
    
    return (
        <Box
            sx={{
                width: '100vw',
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                padding: '0.5em',
                paddingX: '2em',
                backgroundColor: '#48486A',
                position: 'fixed',
                top: 0,
                zIndex: 99,
            }}
        >
            <Box sx={{ display: 'flex', alignItems: 'center' }}>
                <img src="/ABLogo-01.png" alt="Airbridge Logo" width="130px" height="auto" />
            </Box>
            {
                user?.teacher
                    ?
                    <IconButton
                        onClick={() => updatePage(99)}
                    >
                        teacher
                    </IconButton>
                    :
                    user?.admin
                        ?
                        <IconButton
                            onClick={() => updatePage(99)}
                        >
                            admin
                        </IconButton>
                        :
                        user?.psw === 999
                            ?
                            <IconButton
                                onClick={() => updatePage(99)}
                            >
                                colab
                            </IconButton>
                            :
                            ''
            }

            <IconButton
                id="basic-button"
                aria-label="Perfil"
                aria-controls={open ? 'basic-menu' : undefined}
                aria-haspopup="true"
                aria-expanded={open ? 'true' : undefined}
                onClick={handleClick}
            >
                <img src="/Perfil,-01.png" width="35px" height="auto" />
            </IconButton>
            <Menu
                id="basic-menu"
                anchorEl={anchorEl}
                open={open}
                onClose={handleClose}
                MenuListProps={{
                    'aria-labelledby': 'basic-button',
                }}
            >
                <MenuItem onClick={handleMenu}>Profile</MenuItem>
                <MenuItem onClick={logoutUser}>Logout</MenuItem>
            </Menu>
        </Box >
    )
}

export default Header