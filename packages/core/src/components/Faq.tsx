import React from 'react'
import { cx } from '@sakura-ui/helper'
import { headingStyle } from './Heading.tsx'

/**
 * The size of the question and of the Q and A markers: an h3, since the list
 * sits under an h2.
 *
 * Size only. @sakura-ui/markdown puts it on the whole <dt>, so a width here
 * would squeeze the question.
 */
export const faqMarkerStyle = headingStyle.h3

// An answer sits closer to its own question than to the next one: 12px against
// the 32px that the gap and the question's margin add up to.
export const faqStyle = `
  flex
  flex-col
  gap-3
`

// The first child is the marker. Q is a wider letter than A, so both get the
// same width to start the question and the answer on one line.
export const questionStyle = `
  flex
  flex-row
  gap-3
  mt-5
  *:first:w-[1em]
  *:first:shrink-0
`

export const answerStyle = `
  flex
  flex-row
  items-start
  gap-3
  *:first:w-[1em]
  *:first:shrink-0
`

export namespace Faq {
  export interface Props extends React.ComponentPropsWithoutRef<'dl'> {}
}

export const Faq = (props: Faq.Props) => {
  const { className, children, ...restProps } = props

  // No schema.org FAQPage markup here. Google discontinued the FAQ rich result
  // in May 2026, so it is not implemented.
  return (
    <dl className={cx(faqStyle, className)} {...restProps}>
      {children}
    </dl>
  )
}

export namespace Question {
  export interface Props extends React.ComponentPropsWithoutRef<'dt'> {}
}

export const Question = (props: Question.Props) => {
  const { className, children, ...restProps } = props

  return (
    <dt className={cx(questionStyle, faqMarkerStyle, className)} {...restProps}>
      <span aria-hidden="true">Q</span>
      <span>{children}</span>
    </dt>
  )
}

export namespace Answer {
  export interface Props extends React.ComponentPropsWithoutRef<'dd'> {}
}

export const Answer = (props: Answer.Props) => {
  const { className, children, ...restProps } = props

  return (
    <dd className={cx(answerStyle, className)} {...restProps}>
      <span className={cx(faqMarkerStyle, '!leading-none')} aria-hidden="true">
        A
      </span>
      <span>{children}</span>
    </dd>
  )
}
