import React from 'react';
import SvgIcon from '@mui/material/SvgIcon';


// Substitua os caminhos de `d` pelos caminhos corretos dos seus ícones SVG.
const CustomIcon1 = (props) => (
  <SvgIcon {...props}>
    <path d="M10 20v-6h4v6h5v-8h3L12 3 2 12h3v8z" />
  </SvgIcon>
)

const CustomIcon2 = (props) => (
  <SvgIcon {...props}>
    <path d="M12 2L2 7l10 5 10-5L12 2zM2 17l10 5 10-5M2 12l10 5 10-5" />
  </SvgIcon>
)

const CustomIcon3 = (props) => (
  <SvgIcon {...props}>
    <path d="M21 11.5a8.38 8.38 0 0 1-7.9 8.5h-1a8.38 8.38 0 0 1-7.9-8.5A8.38 8.38 0 0 1 12 3a8.38 8.38 0 0 1 9 8.5z" />
  </SvgIcon>
)

// Continue com os outros ícones

export { CustomIcon1, CustomIcon2, CustomIcon3 }