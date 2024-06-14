import React from 'react';
import SvgIcon from '@mui/material/SvgIcon';


// Substitua os caminhos de `d` pelos caminhos corretos dos seus ícones SVG.
const CustomIcon1 = (props) => (
  <SvgIcon {...props}>
    <path d="@/Avaliacao-01.png" />
  </SvgIcon>
)

const CustomIcon2 = (props) => (
  <SvgIcon {...props}>
    <path d="@/Info-01.png" />
  </SvgIcon>
)

const CustomIcon3 = (props) => (
  <SvgIcon {...props}>
    <path d="@/Meuscursos-01.png" />
  </SvgIcon>
)
const CustomIcon4 = (props) => (
  <SvgIcon {...props}>
    <path d="@/Desafios-01.png" />
  </SvgIcon>
)

const CustomIcon5 = (props) => (
  <SvgIcon {...props}>
    <path d="@/AulAovivoParticula-01.png" />
  </SvgIcon>
)
const CustomIcon6 = (props) => (
  <SvgIcon {...props}>
    <path d="GmailIcon-01.png" />
  </SvgIcon>
)

// Continue com os outros ícones

export { CustomIcon1, CustomIcon2, CustomIcon3, CustomIcon4, CustomIcon5, CustomIcon6 }