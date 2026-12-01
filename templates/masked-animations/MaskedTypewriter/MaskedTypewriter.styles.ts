import styled, { keyframes } from 'styled-components'

const blink = keyframes`  
  0%, 49% { opacity: 1 }  
  50%, 100% { opacity: 0 }  
`

export const TypewriterRoot = styled.span`
  display: inline-block;
  white-space: pre-wrap;
`

export const Cursor = styled.span`
  display: inline-block;
  margin-left: 1px;
  animation: ${blink} 1s step-end infinite;
`
