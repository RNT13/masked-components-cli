// templates/masked-themes/MaskedThemes.ts
import { DefaultTheme } from 'styled-components'
import { ThemeGradient } from './types/MaskedTheme.types'
import { colorHSLVariants } from '@/utils/masked-utils'

/* =========================================
   BREAKPOINTS
========================================= */
export const breakpoints = {
  xs: 360,
  mobile: 480,
  tablet: 768,
  desktop: 1024,
  wide: 1280,
  ultrawide: 1536
} as const

/* =========================================
   MEDIA QUERIES
========================================= */
export const media = {
  xs: `@media (max-width: ${breakpoints.xs}px)`,
  mobile: `@media (max-width: ${breakpoints.mobile}px)`,
  tablet: `@media (max-width: ${breakpoints.tablet}px)`,
  desktop: `@media (max-width: ${breakpoints.desktop}px)`,
  wide: `@media (max-width: ${breakpoints.wide}px)`,
  ultrawide: `@media (max-width: ${breakpoints.ultrawide}px)`,

  aboveXs: `@media (min-width: ${breakpoints.xs + 1}px)`,
  aboveMobile: `@media (min-width: ${breakpoints.mobile + 1}px)`,
  aboveTablet: `@media (min-width: ${breakpoints.tablet + 1}px)`,
  aboveDesktop: `@media (min-width: ${breakpoints.desktop + 1}px)`,
  aboveWide: `@media (min-width: ${breakpoints.wide + 1}px)`,
  aboveUltrawide: `@media (min-width: ${breakpoints.ultrawide + 1}px)`,

  onlyMobile: `@media (min-width: ${breakpoints.xs}px) and (max-width: ${breakpoints.mobile}px)`,
  onlyTablet: `@media (min-width: ${breakpoints.mobile}px) and (max-width: ${breakpoints.tablet}px)`,
  onlyDesktop: `@media (min-width: ${breakpoints.tablet}px) and (max-width: ${breakpoints.desktop}px)`,

  reducedMotion: `@media (prefers-reduced-motion: reduce)`,
  darkOS: `@media (prefers-color-scheme: dark)`,
  lightOS: `@media (prefers-color-scheme: light)`,
  touch: `@media (hover: none) and (pointer: coarse)`,
  mouse: `@media (hover: hover) and (pointer: fine)`,
  print: `@media print`
} as const

/* =========================================
   PALETA BASE
   Cada cor gera .base, .light/.lightXX, .dark/.darkXX
   (via colorHSLVariants — masked-utils/color)
========================================= */
const baseColors = {
  // Neutros
  baseBlack: colorHSLVariants(0, 0, 10),
  baseWhite: colorHSLVariants(0, 0, 98),
  basePureWhite: colorHSLVariants(0, 0, 100),
  baseGlass: colorHSLVariants(210, 30, 90),
  baseGray: colorHSLVariants(220, 10, 50),

  // Cores padrão
  baseBlue: colorHSLVariants(220, 80, 50),
  baseGreen: colorHSLVariants(145, 65, 42),
  baseRed: colorHSLVariants(0, 85, 55),
  baseCyan: colorHSLVariants(188, 78, 45),
  baseYellow: colorHSLVariants(42, 95, 52),
  basePurple: colorHSLVariants(258, 70, 55),
  baseOrange: colorHSLVariants(24, 90, 52),
  basePink: colorHSLVariants(335, 75, 58),

  // Extras
  baseIndigo: colorHSLVariants(243, 75, 59),
  baseTeal: colorHSLVariants(173, 65, 40),
  baseAmber: colorHSLVariants(38, 92, 50),
  baseLime: colorHSLVariants(84, 70, 45),
  baseRose: colorHSLVariants(350, 80, 60),
  baseSky: colorHSLVariants(199, 89, 55),
  baseViolet: colorHSLVariants(270, 75, 60),
  baseEmerald: colorHSLVariants(152, 68, 40),
  baseFuchsia: colorHSLVariants(292, 80, 58),
  baseBrown: colorHSLVariants(25, 40, 35),
  baseGold: colorHSLVariants(45, 85, 48),
  baseLilac: colorHSLVariants(272, 45, 70),

  // Paleta primária/secundária (nomes neutros; valores preservados)
  basePrimary: colorHSLVariants(224, 76, 33),
  baseSecondary: colorHSLVariants(214, 95, 62),
  baseTertiary: colorHSLVariants(258, 90, 66)
}

/* =========================================
   DEFAULT — cores semânticas
========================================= */
const defaultColors = {
  primaryColor: baseColors.basePureWhite.base,
  secondaryColor: baseColors.baseGlass.light20,
  tertiaryColor: baseColors.baseGlass.base,
  surfaceColor: baseColors.basePureWhite.base,
  textColor: baseColors.basePrimary.base,
  textMuted: baseColors.baseGray.dark20,
  borderColor: baseColors.baseGlass.dark,
  accentColor: baseColors.baseBlue.base,
  successColor: baseColors.baseGreen.base,
  warningColor: baseColors.baseAmber.base,
  dangerColor: baseColors.baseRed.base,
  infoColor: baseColors.baseSky.base,
  primaryGradient: `linear-gradient(135deg, ${baseColors.basePureWhite.base} 0%, ${baseColors.baseGlass.light20} 55%, ${baseColors.baseGlass.base} 100%)`,
  surfaceGradient: `linear-gradient(180deg, ${baseColors.basePureWhite.base} 0%, ${baseColors.baseGlass.light20} 100%)`,
  accentGradient: `linear-gradient(135deg, ${baseColors.baseBlue.base} 0%, ${baseColors.baseTertiary.base} 100%)`
}

/* =========================================
   TEMAS — paletas semânticas
========================================= */
type SemanticSet = {
  primaryColor: string
  secondaryColor: string
  tertiaryColor: string
  surfaceColor: string
  textColor: string
  textMuted: string
  borderColor: string
  accentColor: string
  successColor: string
  warningColor: string
  dangerColor: string
  infoColor: string
  /** gradiente de fundo da página (default: primary -> tertiary) */
  primaryGradient?: string
  /** gradiente de superfícies/cards (default: surface -> secondary) */
  surfaceGradient?: string
  /** gradiente de destaque/brand (default: accent -> info) */
  accentGradient?: string
}

/** Preenche os gradientes que o tema não definiu, derivando das cores semânticas. */
const withGradients = (set: SemanticSet): SemanticSet => ({
  ...set,
  primaryGradient:
    set.primaryGradient ??
    `linear-gradient(135deg, ${set.primaryColor} 0%, ${set.tertiaryColor} 100%)`,
  surfaceGradient:
    set.surfaceGradient ??
    `linear-gradient(180deg, ${set.surfaceColor} 0%, ${set.secondaryColor} 100%)`,
  accentGradient:
    set.accentGradient ?? `linear-gradient(135deg, ${set.accentColor} 0%, ${set.infoColor} 100%)`
})

/* cores de status legíveis em fundo escuro / claro */
const statusOnDark = {
  successColor: baseColors.baseGreen.light20,
  warningColor: baseColors.baseAmber.light20,
  dangerColor: baseColors.baseRed.light20,
  infoColor: baseColors.baseSky.light20
}
const statusOnLight = {
  successColor: baseColors.baseGreen.dark20,
  warningColor: baseColors.baseAmber.dark20,
  dangerColor: baseColors.baseRed.dark20,
  infoColor: baseColors.baseSky.dark20
}

/* ---------- escuros ---------- */

const darkColors: SemanticSet = {
  primaryColor: '#0f1117',
  secondaryColor: '#1a1d26',
  tertiaryColor: '#242836',
  surfaceColor: '#2e3347',
  textColor: '#e8eaf0',
  textMuted: '#9ba1b5',
  borderColor: '#454c66',
  accentColor: baseColors.baseSecondary.base,
  primaryGradient: 'linear-gradient(135deg, #0f1117 0%, #1a1d26 55%, #242836 100%)',
  surfaceGradient: 'linear-gradient(180deg, #2e3347 0%, #242836 100%)',
  accentGradient: 'linear-gradient(135deg, #4da3ff 0%, #8b5cf6 100%)',
  ...statusOnDark
}

/* aço: cinza-azulado de tom médio (bem mais claro que o dark) */
const slateColors: SemanticSet = {
  primaryColor: '#242b36',
  secondaryColor: '#2c3441',
  tertiaryColor: '#343d4c',
  surfaceColor: '#3d4757',
  textColor: '#eef2f7',
  textMuted: '#b4bdc9',
  borderColor: '#5a6a82',
  accentColor: '#7aa2f7',
  primaryGradient: 'linear-gradient(160deg, #242b36 0%, #343d4c 100%)',
  surfaceGradient: 'linear-gradient(180deg, #46506a 0%, #3d4757 100%)',
  accentGradient: 'linear-gradient(135deg, #7aa2f7 0%, #5eead4 100%)',
  ...statusOnDark
}

/* azul-índigo profundo e saturado */
const midnightColors: SemanticSet = {
  primaryColor: '#070a1f',
  secondaryColor: '#0e1330',
  tertiaryColor: '#151c42',
  surfaceColor: '#1d2756',
  textColor: '#d6dcff',
  textMuted: '#8c9bd6',
  borderColor: '#3d4a8f',
  accentColor: '#6d83ff',
  primaryGradient: 'linear-gradient(180deg, #070a1f 0%, #0e1330 50%, #151c42 100%)',
  surfaceGradient: 'linear-gradient(180deg, #243064 0%, #1d2756 100%)',
  accentGradient: 'linear-gradient(135deg, #6d83ff 0%, #a78bfa 100%)',
  ...statusOnDark
}

/* preto puro + ciano neon (usado pelo accentTheme) */
const accentSemantic: SemanticSet = {
  primaryColor: '#05060a',
  secondaryColor: '#0b0d14',
  tertiaryColor: '#12151f',
  surfaceColor: '#181c29',
  textColor: '#f2f6ff',
  textMuted: '#8a93b2',
  borderColor: '#35405c',
  accentColor: '#00e5ff',
  primaryGradient: 'linear-gradient(135deg, #05060a 0%, #0b0d14 60%, #12151f 100%)',
  surfaceGradient: 'linear-gradient(180deg, #1d2233 0%, #181c29 100%)',
  accentGradient: 'linear-gradient(135deg, #00e5ff 0%, #b026ff 100%)',
  ...statusOnDark
}

const oceanColors: SemanticSet = {
  primaryColor: '#04161c',
  secondaryColor: '#08222b',
  tertiaryColor: '#0d2f3b',
  surfaceColor: '#123b4a',
  textColor: '#d8f4f7',
  textMuted: '#74aab5',
  borderColor: '#2a6379',
  accentColor: '#38bdf8',
  primaryGradient: 'linear-gradient(180deg, #04161c 0%, #08222b 55%, #0d2f3b 100%)',
  surfaceGradient: 'linear-gradient(180deg, #164557 0%, #123b4a 100%)',
  accentGradient: 'linear-gradient(135deg, #38bdf8 0%, #2dd4bf 100%)',
  ...statusOnDark
}

const forestColors: SemanticSet = {
  primaryColor: '#0a120d',
  secondaryColor: '#111a14',
  tertiaryColor: '#162219',
  surfaceColor: '#1e2e22',
  textColor: '#c4dcc8',
  textMuted: '#7aa87e',
  borderColor: '#3a5544',
  accentColor: '#3db85a',
  primaryGradient: 'linear-gradient(160deg, #0a120d 0%, #111a14 50%, #162219 100%)',
  surfaceGradient: 'linear-gradient(180deg, #243628 0%, #1e2e22 100%)',
  accentGradient: 'linear-gradient(135deg, #3db85a 0%, #a3e635 100%)',
  ...statusOnDark
}

const auroraColors: SemanticSet = {
  primaryColor: '#12080f',
  secondaryColor: '#1c0f1a',
  tertiaryColor: '#261525',
  surfaceColor: '#321c32',
  textColor: '#f0d4ec',
  textMuted: '#b07aae',
  borderColor: '#5c3560',
  accentColor: '#d45ab8',
  primaryGradient: 'linear-gradient(135deg, #12080f 0%, #1c0f1a 45%, #261525 100%)',
  surfaceGradient: 'linear-gradient(180deg, #3b2139 0%, #321c32 100%)',
  accentGradient: 'linear-gradient(135deg, #d45ab8 0%, #6d83ff 55%, #2dd4bf 100%)',
  ...statusOnDark
}

const sunsetColors: SemanticSet = {
  primaryColor: '#1a0f0d',
  secondaryColor: '#241512',
  tertiaryColor: '#2f1b16',
  surfaceColor: '#3b231c',
  textColor: '#ffe8dc',
  textMuted: '#c49a88',
  borderColor: '#6b4536',
  accentColor: '#ff7a45',
  primaryGradient: 'linear-gradient(180deg, #1a0f0d 0%, #241512 50%, #3a1a1a 100%)',
  surfaceGradient: 'linear-gradient(180deg, #45291f 0%, #3b231c 100%)',
  accentGradient: 'linear-gradient(135deg, #ff7a45 0%, #e11d48 100%)',
  ...statusOnDark
}

const mochaColors: SemanticSet = {
  primaryColor: '#16110e',
  secondaryColor: '#1f1814',
  tertiaryColor: '#2a211b',
  surfaceColor: '#352a22',
  textColor: '#f1e6dc',
  textMuted: '#a89280',
  borderColor: '#5f4d3d',
  accentColor: '#d4a373',
  primaryGradient: 'linear-gradient(160deg, #16110e 0%, #1f1814 50%, #2a211b 100%)',
  surfaceGradient: 'linear-gradient(180deg, #3d3128 0%, #352a22 100%)',
  accentGradient: 'linear-gradient(135deg, #d4a373 0%, #f2c48d 100%)',
  ...statusOnDark
}

const draculaColors: SemanticSet = {
  primaryColor: '#1e1f29',
  secondaryColor: '#282a36',
  tertiaryColor: '#303241',
  surfaceColor: '#44475a',
  textColor: '#f8f8f2',
  textMuted: '#bcc2e8',
  borderColor: '#5c607a',
  accentColor: '#bd93f9',
  primaryGradient: 'linear-gradient(135deg, #1e1f29 0%, #282a36 55%, #303241 100%)',
  surfaceGradient: 'linear-gradient(180deg, #4d5066 0%, #44475a 100%)',
  accentGradient: 'linear-gradient(135deg, #bd93f9 0%, #ff79c6 100%)',
  ...statusOnDark
}

const cyberpunkColors: SemanticSet = {
  primaryColor: '#0a0a0f',
  secondaryColor: '#12121c',
  tertiaryColor: '#1b1b2b',
  surfaceColor: '#24243a',
  textColor: '#f5f5ff',
  textMuted: '#9a9ac0',
  borderColor: '#4a4a73',
  accentColor: '#fcee0c',
  primaryGradient: 'linear-gradient(135deg, #0a0a0f 0%, #12121c 50%, #1b1b2b 100%)',
  surfaceGradient: 'linear-gradient(180deg, #2b2b46 0%, #24243a 100%)',
  accentGradient: 'linear-gradient(135deg, #fcee0c 0%, #00e5ff 100%)',
  ...statusOnDark
}

/* ---------- claros ---------- */

/* cinza-claro neutro com acento índigo (o `default` é branco puro com azul) */
const lightColors: SemanticSet = {
  primaryColor: '#f3f4f6',
  secondaryColor: '#ffffff',
  tertiaryColor: '#e9ecf1',
  surfaceColor: '#ffffff',
  textColor: '#111827',
  textMuted: '#5b6472',
  borderColor: '#c3c9d4',
  accentColor: '#4f46e5',
  primaryGradient: 'linear-gradient(180deg, #f3f4f6 0%, #e9ecf1 100%)',
  surfaceGradient: 'linear-gradient(180deg, #ffffff 0%, #f3f4f6 100%)',
  accentGradient: 'linear-gradient(135deg, #4f46e5 0%, #7c3aed 100%)',
  ...statusOnLight
}

/* lavanda (usado pelo pastelTheme) */
const pastelSemantic: SemanticSet = {
  primaryColor: '#fdf8ff',
  secondaryColor: '#f6edfb',
  tertiaryColor: '#eddcf6',
  surfaceColor: '#ffffff',
  textColor: '#3b2a4d',
  textMuted: '#6f5d82',
  borderColor: '#d2b4e2',
  accentColor: '#8b5cf6',
  primaryGradient: 'linear-gradient(135deg, #fdf8ff 0%, #f6edfb 50%, #eddcf6 100%)',
  surfaceGradient: 'linear-gradient(180deg, #ffffff 0%, #f6edfb 100%)',
  accentGradient: 'linear-gradient(135deg, #8b5cf6 0%, #ec4899 100%)',
  ...statusOnLight
}

const sandColors: SemanticSet = {
  primaryColor: '#fbf6ee',
  secondaryColor: '#f5ecdd',
  tertiaryColor: '#ecdfc9',
  surfaceColor: '#ffffff',
  textColor: '#3d2f1f',
  textMuted: '#7d6b55',
  borderColor: '#d0bb97',
  accentColor: '#c2410c',
  primaryGradient: 'linear-gradient(160deg, #fbf6ee 0%, #f5ecdd 55%, #ecdfc9 100%)',
  surfaceGradient: 'linear-gradient(180deg, #ffffff 0%, #f5ecdd 100%)',
  accentGradient: 'linear-gradient(135deg, #c2410c 0%, #d97706 100%)',
  ...statusOnLight
}

const roseColors: SemanticSet = {
  primaryColor: '#fff5f7',
  secondaryColor: '#ffe9ee',
  tertiaryColor: '#ffd9e2',
  surfaceColor: '#ffffff',
  textColor: '#4a1424',
  textMuted: '#8d5565',
  borderColor: '#eda3b8',
  accentColor: '#e11d48',
  primaryGradient: 'linear-gradient(135deg, #fff5f7 0%, #ffe9ee 50%, #ffd9e2 100%)',
  surfaceGradient: 'linear-gradient(180deg, #ffffff 0%, #ffe9ee 100%)',
  accentGradient: 'linear-gradient(135deg, #e11d48 0%, #f97316 100%)',
  ...statusOnLight
}

const mintColors: SemanticSet = {
  primaryColor: '#f2fbf6',
  secondaryColor: '#e3f6ec',
  tertiaryColor: '#cfeedd',
  surfaceColor: '#ffffff',
  textColor: '#12372a',
  textMuted: '#437060',
  borderColor: '#a3d4b8',
  accentColor: '#059669',
  primaryGradient: 'linear-gradient(160deg, #f2fbf6 0%, #e3f6ec 55%, #cfeedd 100%)',
  surfaceGradient: 'linear-gradient(180deg, #ffffff 0%, #e3f6ec 100%)',
  accentGradient: 'linear-gradient(135deg, #059669 0%, #0891b2 100%)',
  ...statusOnLight
}

/* =========================================
   ACCENT COLORS (ex-neon; nomes neutros, valores iguais)
========================================= */
const accentColors = {
  accentPink: {
    base: '#FF2DAA',
    glow: '#FF74D1',
    soft: '#FFD0EC',
    dark: '#C40078'
  },
  accentPurple: {
    base: '#B026FF',
    glow: '#D06CFF',
    soft: '#EBCBFF',
    dark: '#7A00CC'
  },
  accentBlue: {
    base: '#00E5FF',
    glow: '#66F4FF',
    soft: '#CCFBFF',
    dark: '#0099CC'
  },
  accentGreen: {
    base: '#2BFF88',
    glow: '#74FFB2',
    soft: '#D4FFE9',
    dark: '#00C95A'
  },
  accentRed: {
    base: '#FF1744',
    glow: '#FF5C77',
    soft: '#FFC2CC',
    dark: '#C4002B'
  },
  accentYellow: {
    base: '#FFE600',
    glow: '#FFF266',
    soft: '#FFF9C7',
    dark: '#C7A800'
  },
  accentCyan: {
    base: '#00FFF0',
    glow: '#66FFF7',
    soft: '#CCFFFC',
    dark: '#00BFAF'
  },
  accentOrange: {
    base: '#FF6B00',
    glow: '#FFA35C',
    soft: '#FFDFC7',
    dark: '#CC4A00'
  },
  accentLime: {
    base: '#C6FF00',
    glow: '#DFFF66',
    soft: '#F2FFCC',
    dark: '#96C400'
  },
  accentMagenta: {
    base: '#FF00E5',
    glow: '#FF66F0',
    soft: '#FFCCFA',
    dark: '#C400AF'
  }
}

/* =========================================
   PASTEL COLORS
========================================= */
const pastelColors = {
  pastelPink: {
    base: '#F4A9C7',
    glow: '#F8C5DB',
    soft: '#FDEAF2',
    dark: '#E9C4D4'
  },
  pastelPurple: {
    base: '#C7B8EA',
    glow: '#DDD2F4',
    soft: '#F2EEFB',
    dark: '#B9A8E3'
  },
  pastelBlue: {
    base: '#A9D6F5',
    glow: '#C7E6FA',
    soft: '#EAF6FD',
    dark: '#8C9CF6'
  },
  pastelGreen: {
    base: '#B8E0C8',
    glow: '#D4F0DE',
    soft: '#EEF9F2',
    dark: '#7da88a'
  },
  pastelRed: {
    base: '#F2B6B6',
    glow: '#F7CDCD',
    soft: '#FDEEEE',
    dark: '#e08888'
  },
  pastelYellow: {
    base: '#F6E7A7',
    glow: '#FAF1C8',
    soft: '#FEF9E9',
    dark: '#E2D45C'
  },
  pastelCyan: {
    base: '#AEE3E3',
    glow: '#CFF1F1',
    soft: '#ECFAFA',
    dark: '#94E0E3'
  },
  pastelOrange: {
    base: '#F9C89A',
    glow: '#FBD9B8',
    soft: '#FEF2E6',
    dark: '#E8A870'
  },
  pastelMint: {
    base: '#A8ECD1',
    glow: '#C5F4E2',
    soft: '#EDFAF5',
    dark: '#78D4AA'
  },
  pastelLilac: {
    base: '#D8C7F0',
    glow: '#E9DEF7',
    soft: '#F6F1FC',
    dark: '#C3ACE8'
  },
  pastelPeach: {
    base: '#FAD1B0',
    glow: '#FCE1C9',
    soft: '#FEF3E9',
    dark: '#F0B37E'
  }
}

/* =========================================
   GRADIENTES — helper + presets
========================================= */
export const createGradient = (colors: string[], angle: number = 135): string => {
  const stops = colors
    .map(
      (color, index) => `${color} ${Math.round((index / Math.max(colors.length - 1, 1)) * 100)}%`
    )
    .join(', ')

  return `linear-gradient(${angle}deg, ${stops})`
}

const gradient: ThemeGradient = {
  primary: createGradient([
    baseColors.basePrimary.base,
    baseColors.baseBlue.base,
    baseColors.baseTertiary.light
  ]),
  primarySoft: createGradient([baseColors.baseBlue.light40, baseColors.baseTertiary.light40]),
  primaryVertical: createGradient([baseColors.basePrimary.base, baseColors.baseTertiary.base], 180),
  lilac: createGradient([baseColors.baseLilac.base, baseColors.baseLilac.light20]),
  sunset: createGradient([
    baseColors.baseOrange.base,
    baseColors.basePink.base,
    baseColors.basePurple.base
  ]),
  ocean: createGradient([baseColors.baseCyan.base, baseColors.baseBlue.dark20]),
  forest: createGradient([baseColors.baseGreen.dark20, baseColors.baseGreen.light20])
}

/* =========================================
   BOX SHADOWS — função que devolve SÓ o valor
   (use: box-shadow: ${theme.boxShadow.lg()};)
   BREAKING: boxShadow.lg (string) -> boxShadow.lg() (função)
========================================= */
type ShadowLayer = {
  inset?: boolean
  x: string
  y: string
  blur: string
  spread?: string
  opacity: number
  defaultColor: string
}

const createShadow =
  (layers: ShadowLayer[]) =>
  (color?: string): string => {
    const customColor = typeof color === 'string' ? color : undefined

    const colorWithOpacity = (resolvedColor: string, opacity: number): string => {
      if (customColor) {
        return `color-mix(in srgb, ${customColor} ${opacity * 100}%, transparent)`
      }
      return resolvedColor
    }

    return layers
      .map((layer) => {
        const resolvedColor = customColor ?? layer.defaultColor
        const shadowColor = colorWithOpacity(resolvedColor, layer.opacity)
        return `${layer.inset ? 'inset ' : ''}${layer.x} ${layer.y} ${layer.blur}${layer.spread ? ` ${layer.spread}` : ''} ${shadowColor}`
      })
      .join(', ')
  }

/* =========================================
   STRUCTURE
========================================= */
const structure = {
  spacing: {
    '2xs': '0.125rem',
    xs: '0.25rem',
    sm: '0.5rem',
    md: '1rem',
    lg: '1.5rem',
    xl: '2rem',
    '2xl': '3rem',
    '3xl': '4rem',
    '4xl': '6rem',
    '5xl': '8rem'
  },

  radius: {
    none: '0',
    xs: '0.25rem',
    sm: '0.5rem',
    md: '0.75rem',
    lg: '1rem',
    xl: '1.5rem',
    '2xl': '2rem',
    '3xl': '3rem',
    full: '9999px'
  },

  boxShadow: {
    none: () => 'none',
    xs: createShadow([
      {
        x: '0',
        y: '1px',
        blur: '2px',
        opacity: 0.08,
        defaultColor: 'rgba(0,0,0,0.08)'
      },
      {
        x: '0',
        y: '1px',
        blur: '4px',
        opacity: 0.05,
        defaultColor: 'rgba(0,0,0,0.05)'
      }
    ]),
    sm: createShadow([
      {
        x: '0',
        y: '2px',
        blur: '6px',
        opacity: 0.12,
        defaultColor: 'rgba(0,0,0,0.12)'
      },
      {
        x: '0',
        y: '4px',
        blur: '12px',
        opacity: 0.08,
        defaultColor: 'rgba(0,0,0,0.08)'
      }
    ]),
    md: createShadow([
      {
        x: '0',
        y: '4px',
        blur: '12px',
        opacity: 0.16,
        defaultColor: 'rgba(0,0,0,0.16)'
      },
      {
        x: '0',
        y: '8px',
        blur: '24px',
        opacity: 0.1,
        defaultColor: 'rgba(0,0,0,0.10)'
      },
      {
        x: '0',
        y: '0',
        blur: '0',
        spread: '1px',
        opacity: 0.03,
        defaultColor: 'rgba(255,255,255,0.03)'
      }
    ]),
    lg: createShadow([
      {
        x: '0',
        y: '8px',
        blur: '20px',
        opacity: 0.2,
        defaultColor: 'rgba(0,0,0,0.20)'
      },
      {
        x: '0',
        y: '16px',
        blur: '40px',
        opacity: 0.14,
        defaultColor: 'rgba(0,0,0,0.14)'
      },
      {
        x: '0',
        y: '0',
        blur: '0',
        spread: '1px',
        opacity: 0.04,
        defaultColor: 'rgba(255,255,255,0.04)'
      }
    ]),
    xl: createShadow([
      {
        x: '0',
        y: '12px',
        blur: '28px',
        opacity: 0.22,
        defaultColor: 'rgba(0,0,0,0.22)'
      },
      {
        x: '0',
        y: '24px',
        blur: '56px',
        opacity: 0.16,
        defaultColor: 'rgba(0,0,0,0.16)'
      },
      {
        x: '0',
        y: '0',
        blur: '0',
        spread: '1px',
        opacity: 0.05,
        defaultColor: 'rgba(255,255,255,0.05)'
      }
    ]),
    '2xl': createShadow([
      {
        x: '0',
        y: '20px',
        blur: '48px',
        opacity: 0.24,
        defaultColor: 'rgba(0,0,0,0.24)'
      },
      {
        x: '0',
        y: '32px',
        blur: '72px',
        opacity: 0.18,
        defaultColor: 'rgba(0,0,0,0.18)'
      },
      {
        x: '0',
        y: '0',
        blur: '0',
        spread: '1px',
        opacity: 0.06,
        defaultColor: 'rgba(255,255,255,0.06)'
      }
    ]),
    inner: createShadow([
      {
        inset: true,
        x: '0',
        y: '2px',
        blur: '6px',
        opacity: 0.12,
        defaultColor: 'rgba(0,0,0,0.12)'
      }
    ])
  },

  fontSize: {
    '2xs': '0.625rem',
    xs: '0.75rem',
    sm: '0.875rem',
    md: '1rem',
    lg: '1.125rem',
    xl: '1.25rem',
    '2xl': '1.5rem',
    '3xl': '1.875rem',
    '4xl': '2.25rem',
    '5xl': '3rem',
    '6xl': '3.75rem',
    '7xl': '4.5rem'
  },

  fontWeight: {
    thin: '100',
    light: '300',
    normal: '400',
    medium: '500',
    semibold: '600',
    bold: '700',
    extrabold: '800',
    black: '900'
  },

  lineHeight: {
    none: '1',
    tight: '1.25',
    snug: '1.375',
    normal: '1.5',
    relaxed: '1.625',
    loose: '2'
  },

  fonts: {
    sans: "var(--mc-font-sans, 'Inter', system-ui, -apple-system, 'Segoe UI', sans-serif)",
    display: "var(--mc-font-display, var(--mc-font-sans, 'Inter', system-ui, sans-serif))",
    mono: "var(--mc-font-mono, 'JetBrains Mono', 'Fira Code', ui-monospace, 'Cascadia Code', monospace)",
    serif: "var(--mc-font-serif, 'Source Serif 4', Georgia, 'Times New Roman', serif)"
  },

  grid: {
    adaptive: 'repeat(auto-fit, minmax(280px, 1fr))',
    adaptiveSm: 'repeat(auto-fit, minmax(160px, 1fr))',
    adaptiveMd: 'repeat(auto-fit, minmax(220px, 1fr))',
    adaptiveLg: 'repeat(auto-fit, minmax(340px, 1fr))',
    autoFill: 'repeat(auto-fill, minmax(260px, 320px))',
    autoFillSm: 'repeat(auto-fill, minmax(140px, 200px))',
    autoFillLg: 'repeat(auto-fill, minmax(300px, 400px))',
    one: 'repeat(1, 1fr)',
    two: 'repeat(2, 1fr)',
    three: 'repeat(3, 1fr)',
    four: 'repeat(4, 1fr)',
    five: 'repeat(5, 1fr)',
    six: 'repeat(6, 1fr)',
    sidebarMain: '240px 1fr',
    mainSidebar: '1fr 240px',
    twoThirds: '2fr 1fr',
    oneThird: '1fr 2fr',
    golden: '1.618fr 1fr',
    dashboard: 'repeat(auto-fit, minmax(200px, 1fr))',
    maxWidth: '1200px',
    maxWidthSm: '640px',
    maxWidthMd: '768px',
    maxWidthLg: '1024px',
    maxWidthXl: '1280px',
    maxWidth2xl: '1536px'
  },

  transition: {
    fast: '0.15s ease',
    default: '0.25s ease',
    slow: '0.4s ease',
    bounce: '0.4s cubic-bezier(0.34, 1.56, 0.64, 1)',
    smooth: '0.35s cubic-bezier(0.4, 0, 0.2, 1)'
  },

  gradient,

  // Escala única de camadas (drawer=modal, popup=popover,
  // dropdowns em portal=tooltip — sempre acima de overlays)
  zIndex: {
    hide: -1,
    base: 0,
    raised: 10,
    dropdown: 100,
    sticky: 200,
    overlay: 300,
    modal: 400,
    popover: 500,
    toast: 600,
    tooltip: 700
  }
}

/* =========================================
   THEMES
   - makeTheme: estrutura comum + paleta + cores semânticas (já com gradientes)
   - accentTheme/pastelTheme: `satisfies DefaultTheme` preserva as chaves accent/pastel
========================================= */
const makeTheme = (set: SemanticSet): DefaultTheme => ({
  ...structure,
  colors: { ...baseColors, ...withGradients(set) }
})

export const maskedTheme: DefaultTheme = {
  ...structure,
  colors: { ...baseColors, ...withGradients(defaultColors) }
}

export const darkTheme = makeTheme(darkColors)
export const lightTheme = makeTheme(lightColors)
export const slateTheme = makeTheme(slateColors)
export const midnightTheme = makeTheme(midnightColors)
export const oceanTheme = makeTheme(oceanColors)
export const forestTheme = makeTheme(forestColors)
export const mintTheme = makeTheme(mintColors)
export const auroraTheme = makeTheme(auroraColors)
export const roseTheme = makeTheme(roseColors)
export const sunsetTheme = makeTheme(sunsetColors)
export const mochaTheme = makeTheme(mochaColors)
export const sandTheme = makeTheme(sandColors)
export const draculaTheme = makeTheme(draculaColors)
export const cyberpunkTheme = makeTheme(cyberpunkColors)

export const accentTheme = {
  ...structure,
  colors: {
    ...baseColors,
    ...withGradients(accentSemantic),
    ...accentColors,
    accentColor: accentColors.accentBlue.base
  }
} satisfies DefaultTheme

export const pastelTheme = {
  ...structure,
  colors: {
    ...baseColors,
    ...withGradients(pastelSemantic),
    ...pastelColors,
    accentColor: pastelSemantic.accentColor
  }
} satisfies DefaultTheme

/* =========================================
   EXPORT — ordem = ordem do ThemeSwitcher e da grade de temas
========================================= */
export const maskedThemeConfig = {
  default: maskedTheme,
  dark: darkTheme,
  light: lightTheme,
  slate: slateTheme,
  midnight: midnightTheme,
  accent: accentTheme,
  ocean: oceanTheme,
  forest: forestTheme,
  mint: mintTheme,
  aurora: auroraTheme,
  rose: roseTheme,
  sunset: sunsetTheme,
  mocha: mochaTheme,
  sand: sandTheme,
  dracula: draculaTheme,
  cyberpunk: cyberpunkTheme,
  pastel: pastelTheme
} as const

export type ThemeKey = keyof typeof maskedThemeConfig
