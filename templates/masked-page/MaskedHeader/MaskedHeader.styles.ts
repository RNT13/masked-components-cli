import styled, { css } from 'styled-components'
import { maskedTheme, media } from '@/styles/MaskedThemes/MaskedThemes'
import type { MaskedHeaderInternalProps } from './MaskedHeader.types'
import type { HeaderWidth } from './MaskedHeader.types'

const widthMap: Record<Exclude<HeaderWidth, 'full'>, string> = {
  narrow: maskedTheme.grid.maxWidthMd,
  default: maskedTheme.grid.maxWidth,
  wide: maskedTheme.grid.maxWidthXl
}

export const MaskedHeaderRoot = styled.header<Pick<MaskedHeaderInternalProps, '$variant'>>`
  box-sizing: border-box;
  width: 100%;
  color: var(--mc-header-fg, inherit);
  background: var(--mc-header-bg, transparent);
  border-bottom: 1px solid var(--mc-header-border, ${maskedTheme.colors.baseGray.light40});

  ${({ $variant }) =>
    ($variant === 'sticky' || $variant === 'blur') &&
    css`
      position: sticky;
      top: 0;
      z-index: ${maskedTheme.zIndex.sticky};
    `}

  ${({ $variant }) =>
    $variant === 'blur' &&
    css`
      backdrop-filter: blur(12px);
      -webkit-backdrop-filter: blur(12px);
    `}
`

export const HeaderBar = styled.div<Pick<MaskedHeaderInternalProps, '$contained'> & { $width?: HeaderWidth }>`
  box-sizing: border-box;
  display: flex;
  align-items: center;
  gap: ${maskedTheme.spacing.md};
  min-height: var(--mc-header-height, 64px);
  width: 100%;
  padding-inline: var(--mc-header-gutter, ${maskedTheme.spacing.lg});

  ${({ $width, $contained }) => {
    const width = $width ?? ($contained ? 'default' : 'full')
    if (width === 'full') return ''
    return css`
      max-width: calc(var(--mc-header-max-width, ${widthMap[width]}) + 2 * var(--mc-header-gutter, ${maskedTheme.spacing.lg}));
      margin-inline: auto;
    `
  }}

  ${media.mobile} {
    padding-inline: var(--mc-header-gutter, ${maskedTheme.spacing.md});
  }
`

export const HeaderBrand = styled.div`
  display: flex;
  align-items: center;
  flex: none;
  font-weight: ${maskedTheme.fontWeight.bold};
`

/** Navegação e ações do desktop: somem abaixo do breakpoint do menu. */
export const HeaderNav = styled.nav<Pick<MaskedHeaderInternalProps, '$breakpoint' | '$navAlign'>>`
  display: flex;
  flex: none;
  align-items: center;
  gap: ${maskedTheme.spacing.md};

  ${({ $navAlign }) =>
    $navAlign === 'center' &&
    css`
      margin-inline: auto;
    `}

  ${({ $breakpoint }) => media[$breakpoint]} {
    display: none;
  }
`

/** Empurra busca + actions para a direita e absorve o espaço livre. */
export const HeaderSpacer = styled.div`
  flex: 1;
  min-width: 0;
`

/** Slot de busca inline (entre nav e actions). */
export const HeaderSearch = styled.div<Pick<MaskedHeaderInternalProps, '$breakpoint'>>`
  flex: 0 1 var(--mc-header-search-width, 16rem);
  min-width: 9rem;

  ${({ $breakpoint }) => media[$breakpoint]} {
    display: none;
  }
`

/** Segunda linha da barra, quando searchRow=true. */
export const HeaderSearchRow = styled.div<Pick<MaskedHeaderInternalProps, '$breakpoint' | '$contained'> & { $width?: HeaderWidth }>`
  box-sizing: border-box;
  width: 100%;
  padding: ${maskedTheme.spacing.sm} var(--mc-header-gutter, ${maskedTheme.spacing.lg}) ${maskedTheme.spacing.md};
  border-top: 1px solid var(--mc-header-border-color, ${maskedTheme.colors.baseGray.light40});

  ${({ $width, $contained }) => {
    const width = $width ?? ($contained ? 'default' : 'full')
    if (width === 'full') return ''
    return css`
      max-width: calc(var(--mc-header-max-width, ${widthMap[width]}) + 2 * var(--mc-header-gutter, ${maskedTheme.spacing.lg}));
      margin-inline: auto;
    `
  }}

  ${({ $breakpoint }) => media[$breakpoint]} {
    display: none;
  }

  ${media.mobile} {
    padding-inline: var(--mc-header-gutter, ${maskedTheme.spacing.md});
  }
`

/** Busca dentro do painel mobile. */
export const MenuSearch = styled.div`
  margin-bottom: ${maskedTheme.spacing.sm};
`

export const HeaderActions = styled.div<Pick<MaskedHeaderInternalProps, '$breakpoint'>>`
  display: flex;
  flex: none;
  align-items: center;
  gap: ${maskedTheme.spacing.sm};

  ${({ $breakpoint }) => media[$breakpoint]} {
    display: none;
  }
`

export const NavList = styled.ul<{ $vertical?: boolean }>`
  display: flex;
  flex-direction: ${({ $vertical }) => ($vertical ? 'column' : 'row')};
  align-items: ${({ $vertical }) => ($vertical ? 'stretch' : 'center')};
  gap: ${({ $vertical }) => ($vertical ? maskedTheme.spacing.xs : maskedTheme.spacing.sm)};
  margin: 0;
  padding: 0;
  list-style: none;
`

export const NavLinkItem = styled.a<{ $active?: boolean; $menu?: boolean }>`
  display: inline-flex;
  align-items: center;
  min-height: 35px;
  padding: ${maskedTheme.spacing['2xs']} ${maskedTheme.spacing.md};
  border-radius: ${maskedTheme.radius.sm};
  color: ${({ $menu }) => ($menu ? 'var(--mc-header-menu-fg, inherit)' : 'inherit')};
  font-size: ${maskedTheme.fontSize.sm};
  font-weight: ${({ $active }) => ($active ? maskedTheme.fontWeight.semibold : maskedTheme.fontWeight.medium)};
  text-decoration: none;
  background: ${({ $active }) => ($active ? 'color-mix(in srgb, currentColor 14%, transparent)' : 'transparent')};

  &:hover {
    background: color-mix(in srgb, currentColor 20%, transparent);
  }

  &:focus-visible {
    outline: 2px solid currentColor;
    outline-offset: 2px;
  }
`

/** Botão hambúrguer: só aparece abaixo do breakpoint do menu. */
export const MenuButton = styled.button<Pick<MaskedHeaderInternalProps, '$breakpoint'>>`
  display: none;
  align-items: center;
  justify-content: center;
  width: 44px;
  height: 44px;
  margin-inline-start: auto;
  padding: 0;
  border: 0;
  border-radius: ${maskedTheme.radius.sm};
  background: transparent;
  color: inherit;
  cursor: pointer;

  ${({ $breakpoint }) => media[$breakpoint]} {
    display: inline-flex;
  }

  &:hover {
    background: color-mix(in srgb, currentColor 10%, transparent);
  }

  &:focus-visible {
    outline: 2px solid currentColor;
    outline-offset: 2px;
  }
`

/** Botão de fechar dentro do painel do Drawer (sempre visível). */
export const MenuCloseButton = styled.button`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 44px;
  height: 44px;
  padding: 0;
  border: 0;
  border-radius: ${maskedTheme.radius.sm};
  background: transparent;
  color: inherit;
  cursor: pointer;

  &:hover {
    background: color-mix(in srgb, currentColor 10%, transparent);
  }

  &:focus-visible {
    outline: 2px solid currentColor;
    outline-offset: 2px;
  }
`

/** Conteúdo do painel do Drawer (portal): recebe os tokens inline. */
export const MenuPanel = styled.div`
  box-sizing: border-box;
  display: flex;
  flex-direction: column;
  gap: ${maskedTheme.spacing.sm};
  height: 100%;
  padding: ${maskedTheme.spacing.md};
  color: var(--mc-header-menu-fg, inherit);
`

export const MenuPanelTop = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: ${maskedTheme.spacing.md};
  font-weight: ${maskedTheme.fontWeight.bold};
`

export const MenuActions = styled.div`
  display: flex;
  flex-direction: column;
  gap: ${maskedTheme.spacing.sm};
  margin-top: auto;
`
