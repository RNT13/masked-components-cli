import styled, { css, keyframes } from 'styled-components'

const marqueeLeft = keyframes`  
  from { transform: translateX(0); }  
  to { transform: translateX(-50%); }  
`

const marqueeRight = keyframes`  
  from { transform: translateX(-50%); }  
  to { transform: translateX(0); }  
`

export const MarqueeRoot = styled.div`
  overflow: hidden;
  width: 100%;
`

export const MarqueeTrack = styled.div<{
  $speed: number
  $direction: 'left' | 'right'
  $pauseOnHover: boolean
  $gap: string
  $animated: boolean
}>`
  display: flex;
  width: max-content;
  gap: ${({ $gap }) => $gap};

  ${({ $animated, $speed, $direction }) =>
    $animated &&
    css`
      animation: ${$direction === 'left' ? marqueeLeft : marqueeRight} ${$speed}s linear infinite;
    `}

  ${({ $pauseOnHover }) =>
    $pauseOnHover &&
    css`
      ${MarqueeRoot}:hover & {
        animation-play-state: paused;
      }
    `}
`

export const MarqueeGroup = styled.div<{ $gap: string }>`
  display: flex;
  align-items: center;
  gap: ${({ $gap }) => $gap};
  flex-shrink: 0;
`
