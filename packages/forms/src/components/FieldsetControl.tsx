import React, { type ComponentPropsWithRef } from 'react'
import { cx } from '@sakura-ui/helper'
import { ControllerContext } from './context.js'
import { helperTextStyle } from './inputStyle.js'

export namespace FieldsetControl {
  export interface Props extends ComponentPropsWithRef<'fieldset'> {
    labelText: string
    helperText?: string
    errorMessage?: string
    isInvalid?: boolean
    isRequired?: boolean
    direction?: 'flex-col' | 'flex-row'
  }
}

export const FieldsetControl = (props: FieldsetControl.Props) => {
  const id = React.useId()
  const {
    labelText,
    className,
    helperText,
    errorMessage,
    isInvalid,
    isRequired,
    direction,
    children,
    ...restProps
  } = props

  const groupName = restProps.name ?? `group-${id}`

  const context = {
    groupName: groupName,
    helperTextId: `helper-text-${id}`,
    errorMessageId: `error-message-${id}`,
    isInvalid: isInvalid ?? false,
    isRequired: isRequired ?? false
  }

  const styleDirection = direction ?? 'flex-col'

  return (
    <ControllerContext.Provider value={context}>
      <fieldset
        className={cx(
          'm-0 p-0 border-0 flex flex-col items-start gap-2',
          className
        )}
        {...restProps}
      >
        {/* A legend is not a flex item, so the gap does not reach it. */}
        <legend className="p-0 mb-2">
          <p className={cx('block text-label', isInvalid && 'text-red-800')}>
            {labelText}
            {isRequired && <span className="text-red-800">&nbsp;*</span>}
          </p>
        </legend>
        {helperText && (
          <p id={context.helperTextId} className={helperTextStyle}>
            {helperText}
          </p>
        )}
        <div className={cx('inline-flex', styleDirection)}>{children}</div>
        {isInvalid && (
          <p id={context.errorMessageId} className="text-label text-red-800">
            {errorMessage}
          </p>
        )}
      </fieldset>
    </ControllerContext.Provider>
  )
}

FieldsetControl.displayName = 'FieldsetControl'
