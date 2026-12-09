import { css, styled } from 'styled-components'
import { BaseButton } from '../../Base/BaseButton'
import { ButtonPosition } from '../../MaskedButton.types'

type props = {
  $isActive?: boolean
  $isError?: boolean
  $isDisabled?: boolean
  $position?: ButtonPosition
}

const neonColor = css`
  var(
    --mc-btn-neon-color,
    ${({ theme }) => theme.colors.accentColor}
  )
`

const neonGlow = css`
  0 0 6px var(--mc-btn-neon-glow, ${neonColor}),
  0 0 18px var(--mc-btn-neon-glow, ${neonColor}),
  0 0 42px color-mix(in srgb, var(--mc-btn-neon-glow, ${neonColor}) 55%, transparent)
`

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
  color: var(--mc-btn-fg-active, ${({ theme }) => theme.colors.baseBlue.dark50});
  background-image: var(--mc-btn-gradient);
  border: 2px solid var(--mc-btn-border-active, var(--mc-btn-neon-color, ${({ theme }) => theme.colors.accentColor}));

  box-shadow: ${neonGlow};

  svg {
    color: inherit;
  }

  &:hover {
    background-image: var(--mc-btn-gradient-hover, var(--mc-btn-gradient));
    color: var(--mc-btn-fg-hover, ${({ theme }) => theme.colors.baseBlue.dark50});
    border-color: var(--mc-btn-border-hover, var(--mc-btn-neon-color, ${({ theme }) => theme.colors.accentColor}));
    box-shadow:
      0 0 8px var(--mc-btn-neon-glow, ${neonColor}),
      0 0 24px var(--mc-btn-neon-glow, ${neonColor}),
      0 0 64px color-mix(in srgb, var(--mc-btn-neon-glow, ${neonColor}) 65%, transparent);
  }
`

const errorStyles = css`
  background-image: var(
    --mc-btn-danger-gradient,
    linear-gradient(70deg, var(--mc-btn-neon-color, ${({ theme }) => theme.colors.accentColor}), ${({ theme }) => theme.colors.baseRed.dark})
  );
  color: var(--mc-btn-danger-fg, ${({ theme }) => theme.colors.baseRed.light30});
  border-color: var(--mc-btn-danger-border, var(--mc-btn-neon-color, ${({ theme }) => theme.colors.accentColor}));

  &:hover {
    background-image: var(
      --mc-btn-danger-gradient-hover,
      linear-gradient(250deg, ${({ theme }) => theme.colors.baseRed.dark}, var(--mc-btn-neon-color, ${({ theme }) => theme.colors.accentColor}))
    );
    color: var(--mc-btn-danger-fg, ${({ theme }) => theme.colors.baseRed.light40});
    border-color: var(--mc-btn-danger-border, ${({ theme }) => theme.colors.baseRed.light40});
    box-shadow: 0 0 15px ${({ theme }) => theme.colors.baseRed.light40};
  }
`

export const NeonButtonWrapper = styled.div<props>`
  display: flex;
  align-items: center;
  justify-content: ${({ $position }) => $position};
`

export const NeonButtonContainer = styled(BaseButton)<props>`
  color: var(--mc-btn-fg, ${({ theme }) => theme.colors.baseBlue.dark50});
  background-image: var(
    --mc-btn-gradient,
    linear-gradient(70deg, ${({ theme }) => theme.colors.accentPink?.base ?? theme.colors.baseViolet.base}, ${neonColor})
  );
  border: 2px solid var(--mc-btn-border, ${neonColor});
  box-shadow: var(--mc-btn-neon-shadow, 0 0 8px ${neonColor}, 0 0 24px color-mix(in srgb, ${neonColor} 45%, transparent));
  text-shadow: 0 0 8px color-mix(in srgb, ${neonColor} 70%, transparent);

  &:hover {
    background-image: var(
      --mc-btn-gradient-hover,
      linear-gradient(250deg, ${neonColor}, ${({ theme }) => theme.colors.accentPink?.base ?? theme.colors.baseViolet.base})
    );
    color: var(--mc-btn-fg-hover, ${({ theme }) => theme.colors.baseBlue.dark50});
    border-color: var(--mc-btn-border-hover, ${neonColor});
    box-shadow: var(
      --mc-btn-neon-shadow-hover,
      0 0 10px ${neonColor},
      0 0 32px ${neonColor},
      0 0 64px color-mix(in srgb, ${neonColor} 55%, transparent)
    );
  }

  ${({ $isActive }) => $isActive && activeStyles}
  ${({ $isError }) => $isError && errorStyles}  
  ${({ $isDisabled }) => $isDisabled && disabledStyles}
`
