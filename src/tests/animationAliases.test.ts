import { describe, expect, it } from 'vitest'
import { animationRegistry } from '../../templates/masked-animations/registry/AnimationRegistry'
import { continuousAnimations } from '../../templates/masked-animations/animations/continuousAnimations'
import { oneShotAnimations } from '../../templates/masked-animations/animations/oneShotAnimations'

describe('aliases depreciados de animações', () => {
  it('continuousGlow é o mesmo css de oneShotGlowSweep', () => {
    expect(continuousAnimations.continuousGlow).toBe(oneShotAnimations.oneShotGlowSweep)
  })

  it('continuousJumpRotate/ShakeX/RocketLaunch apontam para os one-shots', () => {
    expect(continuousAnimations.continuousJumpRotate).toBe(oneShotAnimations.oneShotJumpRotate)
    expect(continuousAnimations.continuousShakeX).toBe(oneShotAnimations.oneShotShakeX)
    expect(continuousAnimations.continuousRocketLaunch).toBe(oneShotAnimations.oneShotRocketLaunch)
  })

  it('aliases continuam acessíveis pelo registry (backward compat)', () => {
    expect(animationRegistry.continuousGlow).toBeDefined()
    expect(animationRegistry.continuousJumpRotate).toBeDefined()
    expect(animationRegistry.controlledColapse).toBeDefined()
    expect(animationRegistry.revealFadeOutDown).toBeDefined()
  })
})
