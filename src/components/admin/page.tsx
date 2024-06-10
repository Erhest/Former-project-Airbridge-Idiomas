import React, { useState } from 'react';
import { Drawer, AppBar, Toolbar, List, Typography, Divider, ListItem, ListItemIcon, ListItemText, CssBaseline, IconButton } from '@mui/material';
import { Menu as MenuIcon, Inbox as InboxIcon, Mail as MailIcon, ChevronLeft as ChevronLeftIcon } from '@mui/icons-material';
import { styled } from '@mui/system';
import { useTheme } from '@mui/material/styles';
import useMediaQuery from '@mui/material/useMediaQuery';

const drawerWidth = 240

const Root = styled('div')({
  display: 'flex',
})

const AppBarStyled = styled(AppBar)({
  zIndex: 1201,
})

const DrawerStyled = styled(Drawer)(({ theme, open }) => ({
  width: drawerWidth,
  flexShrink: 0,
  '& .MuiDrawer-paper': {
    width: drawerWidth,
    [theme.breakpoints.up('sm')]: {
      position: 'relative',
    },
  },
}))

const Content = styled('main')(({ theme }) => ({
  flexGrow: 1,
  padding: theme.spacing(3),
}))

const ToolbarStyled = styled('div')(({ theme }) => theme?.mixins?.toolbar)

function Admin() {
  const [open, setOpen] = useState(false)
  const theme = useTheme()
  const isSmUp = useMediaQuery(theme.breakpoints.up('sm'))

  const handleDrawerToggle = () => {
    setOpen(!open);
  }

  return (
    <Root>
      <CssBaseline />
      <AppBarStyled position="fixed">
        <Toolbar>
          <IconButton
            color="inherit"
            aria-label="open drawer"
            edge="start"
            onClick={handleDrawerToggle}
            sx={{ display: { sm: 'none' } }}
          >
            <MenuIcon />
          </IconButton>
          <Typography variant="h6" noWrap>
            Admin Panel
          </Typography>
        </Toolbar>
      </AppBarStyled>
      <DrawerStyled
        variant={isSmUp ? "permanent" : "temporary"}
        open={open}
        onClose={handleDrawerToggle}
      >
        <ToolbarStyled>
          <IconButton onClick={handleDrawerToggle}>
            <ChevronLeftIcon />
          </IconButton>
        </ToolbarStyled>
        <Divider />
        <List>
          {['Alunos', 'Aulas', 'Aulas ao vivo', 'Questões'].map((text, index) => (
            <ListItem button key={text}>
              <ListItemIcon>{index % 2 === 0 ? <InboxIcon /> : <MailIcon />}</ListItemIcon>
              <ListItemText primary={text} />
            </ListItem>
          ))}
        </List>
        <Divider />
        <List>
          {['Professores', 'Pagamentos', 'Desafio'].map((text, index) => (
            <ListItem button key={text}>
              <ListItemIcon>{index % 2 === 0 ? <InboxIcon /> : <MailIcon />}</ListItemIcon>
              <ListItemText primary={text} />
            </ListItem>
          ))}
        </List>
      </DrawerStyled>
      <Content>
        <ToolbarStyled />
        <Typography paragraph>
          Conteúdo principal aqui.
        </Typography>
      </Content>
    </Root>
  )
}

export default Admin