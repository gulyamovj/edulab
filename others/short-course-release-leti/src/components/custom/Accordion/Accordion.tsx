'use client'

import { AccordionMultipleProps, type AccordionSingleProps, Root } from '@radix-ui/react-accordion'

export type AccordionProps = AccordionSingleProps | AccordionMultipleProps

/**[Full docs. (Radix UI)](https://www.radix-ui.com/primitives/docs/components/accordion)
 *
 * A vertically stacked set of interactive headings that each reveal an associated section of content.
 */

const Accordion = (props: AccordionProps) => {
  return (
    <Root
      {...(props.type === 'single' ? { ...(props as AccordionSingleProps) } : { ...(props as AccordionMultipleProps) })}
    >
      {props.children}
    </Root>
  )
}

export { Accordion }
