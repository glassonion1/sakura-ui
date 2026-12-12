import React from 'react'
import { cx } from '@sakura-ui/helper'

/**
 * The classes each heading level carries. Exported so that anything rendering
 * headings without React — @sakura-ui/markdown builds HTML strings — reads the
 * same values instead of keeping a copy that drifts.
 *
 * No space around the heading; whatever places it decides that.
 *
 * h3 to h6 are the sizes of the prose styles of the Digital Agency Design
 * System's example components (.storybook/prose.css).
 */
export const headingStyle = {
  h1: `
    text-h-lg-m
    sm:text-h-lg
  `,
  h2: `
    text-h-med-m
    sm:text-h-med
  `,
  h3: `
    text-h-xs-m
    sm:text-h-xs
  `,
  h4: `
    text-h-xxs-m
    sm:text-h-xxs
  `,
  h5: `
    text-h-xxs-m
  `,
  h6: `
    text-base
    font-bold
  `
} as const

export namespace H1 {
  export interface Props extends React.ComponentPropsWithoutRef<'h1'> {}
}

export const H1 = (props: H1.Props) => {
  const { className, children, ...restProps } = props

  return (
    <h1 className={cx(headingStyle.h1, className)} {...restProps}>
      {children}
    </h1>
  )
}

export namespace H2 {
  export interface Props extends React.ComponentPropsWithoutRef<'h2'> {}
}

export const H2 = (props: H2.Props) => {
  const { className, children, ...restProps } = props

  return (
    <h2 className={cx(headingStyle.h2, className)} {...restProps}>
      {children}
    </h2>
  )
}

export namespace H3 {
  export interface Props extends React.ComponentPropsWithoutRef<'h3'> {}
}

export const H3 = (props: H3.Props) => {
  const { className, children, ...restProps } = props

  return (
    <h3 className={cx(headingStyle.h3, className)} {...restProps}>
      {children}
    </h3>
  )
}

export namespace H4 {
  export interface Props extends React.ComponentPropsWithoutRef<'h4'> {}
}

export const H4 = (props: H4.Props) => {
  const { className, children, ...restProps } = props

  return (
    <h4 className={cx(headingStyle.h4, className)} {...restProps}>
      {children}
    </h4>
  )
}

export namespace H5 {
  export interface Props extends React.ComponentPropsWithoutRef<'h5'> {}
}

export const H5 = (props: H5.Props) => {
  const { className, children, ...restProps } = props

  return (
    <h5 className={cx(headingStyle.h5, className)} {...restProps}>
      {children}
    </h5>
  )
}

export namespace H6 {
  export interface Props extends React.ComponentPropsWithoutRef<'h6'> {}
}

export const H6 = (props: H6.Props) => {
  const { className, children, ...restProps } = props

  return (
    <h6 className={cx(headingStyle.h6, className)} {...restProps}>
      {children}
    </h6>
  )
}
