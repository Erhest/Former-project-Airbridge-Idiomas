// pages/admin.js
import React, { useState, useEffect } from 'react'
import {  Drawer, AppBar, Toolbar, List, Typography, Divider, ListItem,  ListItemIcon, ListItemText, CssBaseline, IconButton, Box} from '@mui/material'
import {  Menu as MenuIcon, People as PeopleIcon, Book as BookIcon, LiveTv as LiveTvIcon, Help as HelpIcon, Person as PersonIcon, Payment as PaymentIcon, EmojiEvents as EmojiEventsIcon, CalendarToday as CalendarTodayIcon, ChevronLeft as ChevronLeftIcon} from '@mui/icons-material'
import { styled } from '@mui/system'
import { useTheme } from '@mui/material/styles'
import useMediaQuery from '@mui/material/useMediaQuery'

// Imports
import Alunos from './createChallenge.admin/page'
import Aulas from './classroomAdmin/page'
import AulasAoVivo from './aulasAoVivo.admin/page'
import Questoes from './questoes.admin/page'
import Professores from './professores.admin/page'
import Challenge from './challenge.admin/page'
import Pagamentos from './pagamento.admin/page'
import AgendarAula from './agendarAula.admin/page'

const drawerWidth = 240

const Root = styled('div')({
  display: 'flex',
  minHeight: '100vh',
  backgroundColor: 'rgba(66, 172, 255, 0)', 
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
      height: '85vh'
    },
  },
}))

const Content = styled('main')(({ theme }) => ({
  flexGrow: 1,
  padding: theme.spacing(3),
  backgroundColor: '#2B2B4F',
  color: '#fff',
  minHeight: 'calc(100vh - 64px)',
}))

const ToolbarStyled = styled('div')(({ theme }) => theme?.mixins?.toolbar)

function Admin() {
  const [open, setOpen] = useState(false)
  const [selectedComponent, setSelectedComponent] = useState(<Alunos />)
  const theme = useTheme()
  const isSmUp = useMediaQuery(theme.breakpoints.up('sm'))

  useEffect(() => {
    const originalBackground = document.body.style.background
    const originalBackgroundColor = document.body.style.backgroundColor

    document.body.style.background = 'none'
    document.body.style.backgroundColor = 'rgba(66, 172, 255, 0)'

    return () => {
      document.body.style.background = originalBackground
      document.body.style.backgroundColor = originalBackgroundColor
    }
  }, [])

  const handleDrawerToggle = () => {
    setOpen(!open)
  }

  const handleComponentChange = (component) => {
    setSelectedComponent(component)
    if (!isSmUp) {
      setOpen(false)
    }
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
          <ListItem button onClick={() => handleComponentChange(<Alunos />)}>
            <ListItemIcon><PeopleIcon /></ListItemIcon>
            <ListItemText primary="Alunos" />
          </ListItem>
          <ListItem button onClick={() => handleComponentChange(<Aulas />)}>
            <ListItemIcon><BookIcon /></ListItemIcon>
            <ListItemText primary="Aulas" />
          </ListItem>
          <ListItem button onClick={() => handleComponentChange(<AulasAoVivo />)}>
            <ListItemIcon><LiveTvIcon /></ListItemIcon>
            <ListItemText primary="Aulas ao vivo" />
          </ListItem>
          <ListItem button onClick={() => handleComponentChange(<Questoes />)}>
            <ListItemIcon><HelpIcon /></ListItemIcon>
            <ListItemText primary="Questões" />
          </ListItem>
          <ListItem button onClick={() => handleComponentChange(<Professores />)}>
            <ListItemIcon><PersonIcon  /></ListItemIcon>
            <ListItemText primary="Professores" />
          </ListItem>
          <ListItem button onClick={() => handleComponentChange(<Challenge />)}>
            <ListItemIcon><EmojiEventsIcon /></ListItemIcon>
            <ListItemText primary="Desafio" />
          </ListItem>
          <ListItem button onClick={() => handleComponentChange(<AgendarAula />)}>
            <ListItemIcon><CalendarTodayIcon /></ListItemIcon>
            <ListItemText primary="Agendar Aula" />
          </ListItem>
        </List>
        <Divider />
        <List>
          <ListItem button onClick={() => handleComponentChange(<Pagamentos />)}>
            <ListItemIcon><PaymentIcon /></ListItemIcon>
            <ListItemText primary="Pagamentos" />
          </ListItem>
        </List>
      </DrawerStyled>
      <Content>
        <ToolbarStyled />
        {selectedComponent}
      </Content>
    </Root>
  )
}

export default Admin