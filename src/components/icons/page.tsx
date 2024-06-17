import React from 'react';
import Image from 'next/image';

const width = screen.width > 800 ? 35 : 25
// Substitua os caminhos de `d` pelos caminhos corretos dos seus ícones SVG.
const CustomIcon1 = (props) => (
  <Image {...props} src="/Avaliacao-01.png" width={width} height={width} />
)

const CustomIcon2 = (props) => (
  <Image {...props} src="/Info-01.png" width={width} height={width} />
)

const CustomIcon3 = (props) => (
  <Image {...props} src="/Meuscursos-01.png" width={width} height={width} />
)
const CustomIcon4 = (props) => (
  <Image {...props} src="/Desafios-01.png" width={width} height={width} />

)

const CustomIcon5 = (props) => (
  <Image {...props} src="/AulAovivoParticula-01.png" width={width} height={width} />
)
const CustomIcon6 = (props) => (
  <Image {...props} src="/AulAovivoParticula-01.png" width={width} height={width} />

)

// Continue com os outros ícones

export { CustomIcon1, CustomIcon2, CustomIcon3, CustomIcon4, CustomIcon5, CustomIcon6 }