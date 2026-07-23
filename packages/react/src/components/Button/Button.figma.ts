// url=https://www.figma.com/design/NxnNqOKkZccSanV7VOzD5d/IS-Carbon-Design-System-Demo?node-id=1854:1776
import figma from 'figma'

const instance = figma.selectedInstance

const kind = instance.getEnum('Style', {
  Primary: 'primary',
  Secondary: 'secondary',
  Tertiary: 'tertiary',
  Ghost: 'ghost',
  Danger: 'danger',
  'Danger tertiary': 'danger--tertiary',
  'Danger ghost': 'danger--ghost',
})

const size = instance.getEnum('Size', {
  'Extra small': 'xs',
  Small: 'sm',
  Medium: 'md',
  Large: 'lg',
  'Extra large': 'xl',
  '2x large': '2xl',
})

const label = instance.getString('Button text')

const disabled = instance.getEnum('State', {
  Disabled: true,
})

export default {
  example: figma.code`<Button kind={${kind}} size={${size}} disabled={${disabled}}>${label}</Button>`,
  imports: ['import { Button } from "@carbon/react"'],
  id: 'carbon-button',
}
