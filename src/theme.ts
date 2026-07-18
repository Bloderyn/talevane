import { createTheme, type MantineColorsTuple } from '@mantine/core'

const parchment: MantineColorsTuple = [
  '#faf7f2',
  '#f3ede1',
  '#e9dfc9',
  '#ddceac',
  '#d1bd90',
  '#c6ad78',
  '#bb9c60',
  '#a3824a',
  '#87693a',
  '#6b512c',
]

const ink: MantineColorsTuple = [
  '#f2efe9',
  '#ddd6c8',
  '#bcb09a',
  '#98876f',
  '#6d5f4e',
  '#4a4038',
  '#332b26',
  '#241d1a',
  '#181310',
  '#0f0c0a',
]

const ember: MantineColorsTuple = [
  '#fdf2e9',
  '#f8ddc4',
  '#f2c39a',
  '#eba76e',
  '#e08c48',
  '#c96f2e',
  '#a85923',
  '#84461c',
  '#5f3315',
  '#3d200d',
]

const warmGray: MantineColorsTuple = [
  '#faf7f2',
  '#f2ece1',
  '#e6dccb',
  '#d8cab2',
  '#c3b195',
  '#a8926f',
  '#8a7355',
  '#6b5640',
  '#4d3e2e',
  '#2f251b',
]

const warmDark: MantineColorsTuple = [
  '#f2ece4',
  '#ddd2c4',
  '#b8a898',
  '#8f7e6f',
  '#5c4f44',
  '#453a32',
  '#2e2521',
  '#211a16',
  '#171210',
  '#0d0a09',
]

export const theme = createTheme({
  primaryColor: 'ember',
  colors: { parchment, ink, ember, gray: warmGray, dark: warmDark },
  white: '#faf7f2',
  black: '#211a16',
  fontFamily: 'Manrope, ui-sans-serif, system-ui, sans-serif',
  fontFamilyMonospace: 'ui-monospace, SFMono-Regular, Menlo, monospace',
  headings: {
    fontFamily: 'Fraunces, Georgia, serif',
    fontWeight: '600',
  },
  defaultRadius: 'md',
  radius: {
    xs: '0.4rem',
    sm: '0.6rem',
    md: '0.9rem',
    lg: '1.25rem',
    xl: '1.75rem',
  },
  shadows: {
    sm: '0 4px 14px rgba(36, 29, 26, 0.06)',
    md: '0 10px 28px rgba(36, 29, 26, 0.09)',
    lg: '0 18px 40px rgba(36, 29, 26, 0.12)',
  },
  components: {
    Button: {
      defaultProps: {
        radius: 'xl',
      },
    },
    Badge: {
      defaultProps: {
        radius: 'sm',
      },
    },
  },
})
