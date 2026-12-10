import React, { type ComponentPropsWithRef } from 'react'
import { cx, Style } from '@sakura-ui/helper'
import { ControllerContext } from './context.ts'
import type { InputSize } from './inputStyle.ts'

export namespace FileInput {
  export interface Props extends Omit<ComponentPropsWithRef<'input'>, 'size'> {
    size?: InputSize
  }
}

export const FileInput = (props: FileInput.Props) => {
  const { id, className, size = 'lg', ...restProps } = props
  const ctx = React.useContext(ControllerContext)
  if (ctx.isRequired) {
    restProps.required = true
  }

  const base = `
    file:mr-2
    file:inline-block
    file:text-button
    file:text-center
    file:cursor-pointer
    file:select-none
    file:touch-manipulation
    file:whitespace-nowrap
    file:border
    file:border-solid
    file:border-blue-900
    file:hover:border-blue-1000
    file:active:border-blue-1200
    disabled:file:border-solid-gray-500
    disabled:file:cursor-not-allowed
  `

  const outline = `
    file:text-blue-900
    file:hover:text-blue-1000
    file:active:text-blue-1200
    file:bg-transparent
    file:hover:bg-blue-200
    file:active:bg-blue-300
    disabled:file:text-solid-gray-500
    disabled:file:bg-transparent
  `

  const styleInput = `
    text-label
    text-solid-gray-900
    rounded-lg
    outline-offset-2
    aria-invalid:text-red-800
    ${Style.hoverUnderline}
    ${Style.focusRounded}
  `

  const sizeStyles: { [key in InputSize]: string } = {
    // 16(p-4) * 2 + 22(text-button * leading-snug) + boader * 2 = 56px
    lg: `
      file:p-4
      file:text-button
      file:rounded-lg
      file:leading-snug
    `,
    // 12(py-3) * 2 + 22(text-button * leading-snug) + boader * 2 = 48px
    md: `
      file:px-4
      file:py-3
      file:text-button
      file:rounded-lg
      file:leading-snug
    `,
    // 8(py-2) * 2 + 22(text-button * leading-snug) + boader * 2 = 40px
    sm: `
      file:px-3
      file:py-2
      file:text-button
      file:rounded-md
      file:leading-snug
    `
  }

  // The accessible name comes from the associated label (LabelControl, or a label
  // supplied by the caller). Do not set aria-label here: it would override that name
  // and every file input on a page would announce the same thing.
  return (
    <input
      type="file"
      id={id || ctx.id}
      className={cx(base, outline, sizeStyles[size], styleInput, className)}
      aria-describedby={ctx.helperTextId}
      aria-errormessage={ctx.errorMessageId}
      aria-invalid={ctx.isInvalid ?? false}
      {...restProps}
    />
  )
}

FileInput.displayName = 'FileInput'
