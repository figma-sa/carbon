// url=https://www.figma.com/design/NxnNqOKkZccSanV7VOzD5d/IS-Carbon-Design-System-Demo?node-id=4179:105911
import figma from 'figma'

const instance = figma.selectedInstance

const kind = instance.getEnum('Status', {
  Info: 'info',
  Error: 'error',
  Success: 'success',
  Warning: 'warning',
  'Warning alt': 'warning-alt',
})

const title = instance.getString('Title text')
const subtitle = instance.getString('Message text')

const lowContrast = instance.getBoolean('High contrast', {
  true: false,
  false: true,
})

const hideCloseButton = instance.getBoolean('Close', {
  true: false,
  false: true,
})

export default {
  example: figma.code`<InlineNotification
  kind={${kind}}
  title={${title}}
  subtitle={${subtitle}}
  ${lowContrast ? figma.code`lowContrast` : null}
  ${hideCloseButton ? figma.code`hideCloseButton` : null}
/>`,
  imports: ['import { InlineNotification } from "@carbon/react"'],
  id: 'carbon-inline-notification',
}
