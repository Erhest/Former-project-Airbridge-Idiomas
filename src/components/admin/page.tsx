import React from 'react';
import { Drawer, AppBar, Toolbar, List, Typography, Divider, ListItem, ListItemIcon, ListItemText, CssBaseline, IconButton } from '@mui/material';
import { Menu as MenuIcon, Inbox as InboxIcon, Mail as MailIcon } from '@mui/icons-material';
import { styled } from '@mui/system';

const drawerWidth = 240;

const Root = styled('div')({
  display: 'flex',
})

const AppBarStyled = styled(AppBar)({
  zIndex: 1201,
})

const DrawerStyled = styled(Drawer)({
  width: drawerWidth,
  flexShrink: 0,
  '& .MuiDrawer-paper': {
    width: drawerWidth,
  },
})

const Content = styled('main')({
  flexGrow: 1,
  padding: '24px',
})

const ToolbarStyled = styled('div')({
  minHeight: '64px',
})

function Admin() {
  return (
    <Root>
      <CssBaseline />
      <AppBarStyled position="fixed">
        <Toolbar>
          <IconButton
            color="inherit"
            aria-label="open drawer"
            edge="start"
          >
            <MenuIcon />
          </IconButton>
          <Typography variant="h6" noWrap>
            Admin Panel
          </Typography>
        </Toolbar>
      </AppBarStyled>
      <DrawerStyled
        variant="permanent"
      >
        <ToolbarStyled />
        <Divider />
        <List>
          {['Inbox', 'Starred', 'Send email', 'Drafts'].map((text, index) => (
            <ListItem button key={text}>
              <ListItemIcon>{index % 2 === 0 ? <InboxIcon /> : <MailIcon />}</ListItemIcon>
              <ListItemText primary={text} />
            </ListItem>
          ))}
        </List>
        <Divider />
        <List>
          {['All mail', 'Trash', 'Spam'].map((text, index) => (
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