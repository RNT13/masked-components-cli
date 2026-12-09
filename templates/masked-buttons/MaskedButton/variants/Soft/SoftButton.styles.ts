import styled, { css } from 'styled-components'
import { BaseButton } from '../../Base/BaseButton'
import { ButtonPosition } from '../../MaskedButton.types'

type props = {
  $isActive?: boolean
  $isError?: boolean
  $isDisabled?: boolean
  $position?: ButtonPosition
}

const disabledStyles = css`
  color: ${({ theme }) => theme.colors.baseBlack.light40};
  background-color: transparent;

  &:hover {
    background-color: transparent;
    color: ${({ theme }) => theme.colors.baseBlack.light20};
    border-color: transparent;
  }
`

const activeStyles = css`
  color: var(--mc-btn-soft-fg-hover, var(--mc-btn-fg-active, ${({ theme }) => theme.colors.accentColor}));
  background-color: var(
    --mc-btn-soft-bg-active,
    var(--mc-btn-bg-active, color-mix(in srgb, ${({ theme }) => theme.colors.accentColor} 32%, transparent))
  );
  border: 2px solid var(--mc-btn-border-active, ${({ theme }) => theme.colors.accentColor});
`

const errorStyles = css`
  background-color: var(--mc-btn-danger-bg, ${({ theme }) => theme.colors.baseRed.light08});
  color: var(--mc-btn-danger-fg, ${({ theme }) => theme.colors.baseRed.light30});
  border-color: var(--mc-btn-danger-border, ${({ theme }) => theme.colors.baseRed.light08});

  &:hover {
    background-color: var(--mc-btn-danger-bg-hover, ${({ theme }) => theme.colors.baseRed.dark});
    color: var(--mc-btn-danger-fg, ${({ theme }) => theme.colors.baseRed.dark30});
    border-color: var(--mc-btn-danger-border, ${({ theme }) => theme.colors.baseRed.dark30});
  }
`

export const SoftButtonWrapper = styled.div<props>`
  display: flex;
  align-items: center;
  justify-content: ${({ $position }) => $position};
`

export const SoftButtonContainer = styled(BaseButton)<props>`
  color: var(--mc-btn-soft-fg, var(--mc-btn-fg, ${({ theme }) => theme.colors.accentColor}));
  background-color: var(--mc-btn-soft-bg, var(--mc-btn-bg, color-mix(in srgb, ${({ theme }) => theme.colors.accentColor} 14%, transparent)));
  border: 2px solid var(--mc-btn-soft-border, color-mix(in srgb, ${({ theme }) => theme.colors.accentColor} 30%, transparent));

  &:hover {
    background-color: var(
      --mc-btn-soft-bg-hover,
      var(--mc-btn-bg-hover, color-mix(in srgb, ${({ theme }) => theme.colors.accentColor} 24%, transparent))
    );
    color: var(--mc-btn-soft-fg-hover, var(--mc-btn-fg-hover, ${({ theme }) => theme.colors.accentColor}));
    border-color: var(--mc-btn-soft-border, color-mix(in srgb, ${({ theme }) => theme.colors.accentColor} 45%, transparent));
    filter: brightness(1.1);
  }

  ${({ $isActive }) => $isActive && activeStyles}
  ${({ $isError }) => $isError && errorStyles}
  ${({ $isDisabled }) => $isDisabled && disabledStyles}
`
