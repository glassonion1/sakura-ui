import React, { useState } from 'react'
import clsx from 'clsx'
import {
  H1,
  H2,
  H3,
  H4,
  H5,
  H6,
  Button,
  MenuButton,
  Icon,
  IconButton,
  Link,
  Ol,
  Ul,
  Card,
  CardImg,
  CardHeader,
  CardBody,
  CardFooter,
  Faq,
  Question,
  Answer,
  OverflowContainer,
  Table,
  Tbody,
  Tr,
  Th,
  Td,
  LinkCard,
  LinkCardHeader,
  LinkCardFooter,
  NotificationBanner,
  LangSelector,
  NavigationItem
} from '@sakura-ui/core'

const notificationBanners = [
  { type: 'success', title: 'Your registration is complete' },
  { type: 'error', title: 'There is a problem with what you entered' },
  { type: 'warning', title: 'The deadline is approaching' },
  { type: 'info1', title: 'Scheduled maintenance' },
  { type: 'info2', title: 'A related rule has changed' }
] as const

const Home = () => {
  const [count, setCount] = useState<number>(0)

  const langs = [
    { code: 'ja', title: '日本語', path: './' },
    { code: 'en', title: 'English', path: './' },
    { code: 'ko', title: '한국어', path: './' }
  ]

  const style = `
    min-h-screen
    text-solid-gray-900
    text-base
  `

  const containerStyle = `
    max-w-xs
    sm:max-w-(--breakpoint-sm)
    md:max-w-(--breakpoint-md)
    lg:max-w-(--breakpoint-lg)
    xl:max-w-[1120px]
    mx-auto
  `

  const styleSp = 'hidden sm:block'

  return (
    <div className={style}>
      <header className="max-w-[1120px] mx-auto">
        <div className="p-6 xl:px-0 flex items-center justify-between">
          <div className="text-3xl font-bold">
            <a href="/sakura-ui/">Sakura-UI</a>
          </div>
          <nav>
            <ul className="flex sm:gap-8">
              <li className={styleSp}>
                <NavigationItem href="/sakura-ui/">Home</NavigationItem>
              </li>
              <li className={styleSp}>
                <NavigationItem href="/sakura-ui/forms">Forms</NavigationItem>
              </li>
              <li className={styleSp}>
                <NavigationItem href="/sakura-ui/markdown">
                  Markdown
                </NavigationItem>
              </li>
              <li className={clsx(styleSp, 'py-2')} aria-hidden="true">
                |
              </li>
              <li>
                <MenuButton>
                  <div className="fixed top-24 left-0 right-0 max-h-[calc(100vh-6rem)] overflow-y-scroll">
                    <nav className="p-6 xl:px-0 bg-white flex flex-col sm:flex-row gap-4 sm:gap-10 justify-center">
                      <ul>
                        <li>
                          <NavigationItem href="/sakura-ui/">
                            Home
                          </NavigationItem>
                        </li>
                        <li>
                          <NavigationItem href="/sakura-ui/forms">
                            Forms
                          </NavigationItem>
                        </li>
                        <li>
                          <NavigationItem href="/sakura-ui/markdown">
                            Markdown
                          </NavigationItem>
                        </li>
                      </ul>
                    </nav>
                  </div>
                </MenuButton>
              </li>
            </ul>
          </nav>
        </div>
      </header>
      <main className={containerStyle}>
        <div className="text-sumi-900 text-base p-8 flex flex-col gap-16 [&>div>h2:first-child]:mb-6">
          <ul className="flex gap-8">
            <li>
              <Link href="./forms">Form examples</Link>
            </li>
            <li>
              <Link href="./markdown">Markdown examples</Link>
            </li>
          </ul>
          <IconButton
            className="mr-2 fixed bottom-4 right-4"
            icon="arrow_upward"
            variant="secondary"
            rounded="full"
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          />
          <div>
            <H2>Language selector</H2>
            This is an experimental feature. It only works in browsers that
            support the Popover API and Anchor positioning.
            <ul className="flex gap-8">
              <li>
                <LangSelector current="ja" langs={langs} />
              </li>
            </ul>
          </div>
          <div>
            <H2>Headings</H2>
            <H1>SakuraUI Heading1</H1>
            <H2>SakuraUI Heading2</H2>
            <H3>SakuraUI Heading3</H3>
            <H4>SakuraUI Heading4</H4>
            <H5>SakuraUI Heading5</H5>
            <H6>SakuraUI Heading6</H6>
          </div>
          <div>
            <H2>Text</H2>
            <p>
              <Icon
                className="text-blue-600 leading-7! align-middle"
                opticalSize={16}
              >
                home
              </Icon>
              test1,test2,test3
            </p>
            <p>
              test1,test2,abcdefghijk
              <Icon
                className="text-blue-600 leading-7! align-middle"
                opticalSize={16}
              >
                shopping_cart
              </Icon>
              test3 <Link>link text here</Link>
            </p>
            <p>
              External link:{' '}
              <Link href="https://google.com">link text here</Link>
            </p>
          </div>
          <div>
            <H2>List</H2>
            <Ul>
              <li>
                External link:{' '}
                <Link href="https://google.com">link text here</Link>
              </li>
              <li>
                External link:{' '}
                <Link href="https://google.com">
                  https://testtesttesttesttesttesttesttesttesttesttesttesttesttesttesttesttesttesttesttesttesttesttesttesttesttesttesttesttesttest.com
                </Link>
              </li>
              <li>
                Normal link:{' '}
                <Link href="/">
                  FAQ sections usually consist of a series of categories and
                  questions with concise answers across one or a few pages. A
                  knowledge base is usually an extensive directory with
                  comprehensive articles accessed by a search facility.
                </Link>
              </li>
            </Ul>
          </div>
          <div>
            <H2>Icons</H2>
            <div className="flex gap-4">
              {[16, 20, 24, 40, 44, 48].map((size) => (
                <div key={size} className="inline-flex flex-col items-center">
                  <Icon
                    opticalSize={size}
                    altText="Opens in new tab"
                    className="leading-7!"
                  >
                    open_in_new
                  </Icon>
                  {size}px
                </div>
              ))}
            </div>
          </div>
          <div>
            <H2>List</H2>
            <Ul>
              <li>List1</li>
              <li>List2</li>
              <Ul>
                <li>List2-1</li>
                <li>List2-2</li>
                <Ul>
                  <li>List3-1</li>
                  <li>List3-2</li>
                </Ul>
              </Ul>
            </Ul>
          </div>
          <div>
            <H2>Ordered List</H2>
            <Ol>
              <li>List1</li>
              <li>List2</li>
              <Ol>
                <li>List2-1</li>
                <li>List2-2</li>
              </Ol>
            </Ol>
          </div>
          <div className="w-1/2 my-4">
            <H2>Table(scroll-x)</H2>
            <OverflowContainer>
              <Table>
                <Tbody>
                  <Tr>
                    <Th>key1</Th>
                    <Th>key2</Th>
                    <Th>key3</Th>
                    <Th>key4</Th>
                    <Th>key5</Th>
                  </Tr>
                  <Tr>
                    <Td>value1</Td>
                    <Td>value2-value2</Td>
                    <Td>value3-value3-value3</Td>
                    <Td>value4-value4-value4-value4</Td>
                    <Td>
                      value5-value5
                      <br />
                      value5-value5-value5
                    </Td>
                  </Tr>
                </Tbody>
              </Table>
            </OverflowContainer>
          </div>
          <div>
            <H2 className="mb-4">Card</H2>
            <ul className="flex flex-col gap-4">
              <li>
                <Card>
                  <CardBody>
                    XXXXXXXXXxxxxxxxxxxxxxxxxxxxxxxxxx
                    <br />
                    XXXXXxxxxxxxxxxxxxXXX
                  </CardBody>
                </Card>
              </li>
              <li>
                {/* Card renders a div and carries no ARIA on its own. A card that is
                    self-contained content, rather than a link to it, says so itself. */}
                <Card as="article" aria-labelledby="card-1-title">
                  <CardImg src="bg-mt.webp" className="h-48 w-full" />
                  <CardHeader as="h3" id="card-1-title">
                    Header: XXXxxx
                  </CardHeader>
                  <CardBody>Body: XXXXXXXXXxxxxxxxxxxxxxxxxxxxxxxxxx</CardBody>
                </Card>
              </li>
              <li>
                <Card>
                  <CardHeader as="h3">Header: XXXxxx</CardHeader>
                  <CardBody>Body: XXXXXXXXXxxxxxxxxxxxxxxxxxxxxxxxxx</CardBody>
                </Card>
              </li>
            </ul>
          </div>
          <div className="my-4 grid grid-cols-2 gap-4">
            <Card>
              <CardImg src="bg-mt.webp" className="h-48 w-full" />
              <CardHeader as="h3">Header:XXXxxx</CardHeader>
              <CardBody>Body:XXXXXXXXXXXXxxxxxxxxxxxxx</CardBody>
              <CardFooter>Footer:XXXXXXXXXXXXxxxxxxxxxxxxx</CardFooter>
            </Card>
            <Card>
              <CardImg src="bg-mt.webp" className="h-48 w-full" />
              <CardHeader as="h3">Header:XXXxxx</CardHeader>
              <CardBody>Body:XXXXXXXXXXXXxxxxxxxxxxxxx</CardBody>
              <CardFooter>
                <Button variant="secondary" className="w-full mb-2">
                  Button1
                </Button>
                <Button variant="secondary" className="w-full">
                  Button2
                </Button>
              </CardFooter>
            </Card>
          </div>
          <div className="my-4 grid grid-cols-3 gap-4">
            <Card>
              <CardImg src="bg-mt.webp" className="h-48 w-full" />
              <CardHeader as="h3">
                Header:XXXxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx
              </CardHeader>
              <CardBody>
                Body:XXXXXXXXXXXX
                <br />
                xxxxxxxxxxxxx
                <br />
                xxxxxx
                <br />
                XXXXXX
              </CardBody>
              <CardFooter>
                <Button variant="secondary" className="w-full">
                  Button1
                </Button>
              </CardFooter>
            </Card>
            <Card>
              <CardImg src="bg-mt.webp" className="h-48 w-full" />
              <CardHeader as="h3">Header: XXXxxx</CardHeader>
              <CardBody>
                Body: XXXXXXXXXXXXXXXXXXxxxxxxxxxxxxxxxxxxxxxxxx
              </CardBody>
              <CardFooter>
                <Button variant="secondary" className="w-full">
                  Button1
                </Button>
              </CardFooter>
            </Card>
            <Card>
              <CardImg src="bg-mt.webp" className="h-48 w-full" />
              <CardHeader as="h3">Header: XXXxxx</CardHeader>
              <CardBody>
                Body: XXXXXXXXXXXXXXXXXXxxxxxxxxxxxxxxxxxxxxxxxx
              </CardBody>
            </Card>
          </div>
          <div className="my-8">
            <H2 className="mb-4">Link Card</H2>
            <ul className="flex flex-col gap-4">
              <li>
                <LinkCard>
                  <LinkCardHeader as="h3" href="/">
                    xxxXXX
                  </LinkCardHeader>
                  <CardBody>xxxxxxxxXXX</CardBody>
                  <LinkCardFooter>June 27th, 205</LinkCardFooter>
                </LinkCard>
              </li>
              <li>
                <LinkCard>
                  <LinkCardHeader
                    as="h3"
                    href="https://google.com"
                    target="_blank"
                  >
                    xxxXXX
                  </LinkCardHeader>
                  <CardBody>xxxxxxxxXXX</CardBody>
                  <LinkCardFooter />
                </LinkCard>
              </li>
            </ul>
            <div className="my-4 grid grid-cols-3 gap-4">
              <LinkCard>
                <LinkCardHeader as="h3" href="/">
                  xxxXXX
                </LinkCardHeader>
                <CardBody>
                  xxxxxxxxXXX
                  <br />
                  xxxxxxxxXXX
                  <br />
                  xxxxxxxxXXX
                </CardBody>
                <LinkCardFooter>June 27th, 205</LinkCardFooter>
              </LinkCard>
              <LinkCard>
                <LinkCardHeader as="h3" href="/">
                  xxxXXX
                </LinkCardHeader>
                <CardBody>xxxxxxxxXXX</CardBody>
                <LinkCardFooter>June 27th, 205</LinkCardFooter>
              </LinkCard>
              <LinkCard>
                <LinkCardHeader as="h3" href="/">
                  xxxXXX
                </LinkCardHeader>
                <CardBody>xxxxxxxxXXX</CardBody>
                <LinkCardFooter>June 27th, 205</LinkCardFooter>
              </LinkCard>
              <LinkCard>
                <LinkCardHeader as="h3" href="/">
                  xxxXXX
                </LinkCardHeader>
                <CardBody>xxxxxxxxXXX</CardBody>
                <LinkCardFooter>June 27th, 205</LinkCardFooter>
              </LinkCard>
              <LinkCard>
                <LinkCardHeader as="h3" href="/">
                  xxxXXX
                </LinkCardHeader>
                <CardBody>
                  xxxxxxxxXXX
                  <br />
                  xxxxxxxxXXX
                </CardBody>
                <LinkCardFooter>June 27th, 205</LinkCardFooter>
              </LinkCard>
            </div>
          </div>
          <div className="my-8">
            <H2>Notification Banner</H2>
            <H3>Standard</H3>
            <div className="flex flex-col gap-4">
              {notificationBanners.map((banner) => (
                <NotificationBanner
                  key={banner.type}
                  type={banner.type}
                  title={banner.title}
                  headingLevel="h4"
                >
                  Dummy text stands in for the real wording while the design is
                  being put together.
                </NotificationBanner>
              ))}
            </div>
            <H3>Color chip</H3>
            <div className="flex flex-col gap-4">
              {notificationBanners.map((banner) => (
                <NotificationBanner
                  key={banner.type}
                  type={banner.type}
                  title={banner.title}
                  bannerStyle="color-chip"
                  headingLevel="h4"
                >
                  Dummy text stands in for the real wording while the design is
                  being put together.
                </NotificationBanner>
              ))}
            </div>
            <H3>With a background</H3>
            <p className="mb-4">
              The spec asks for a background where the banner would not
              otherwise stand out. It is not set by the component, so pass one
              in className.
            </p>
            <NotificationBanner
              type="success"
              title="Your registration is complete"
              headingLevel="h4"
              className="bg-green-50"
            >
              Dummy text stands in for the real wording while the design is
              being put together.
            </NotificationBanner>
          </div>
          <div className="my-8">
            <H2>Frequently Asked Questions</H2>
            <Faq>
              <Question>
                Why do you need an FAQ section?
                <br />
                FAQ Sample
              </Question>
              <Answer>
                A good website experience anticipates the needs of a user at
                every stage of their journey, and on every page. It’s intuitive
                and all information is easy to access.
              </Answer>
              <Question>
                Is an FAQ section the same as a knowledge base?
              </Question>
              <Answer>
                FAQ sections usually consist of a series of categories and
                questions with concise answers across one or a few pages. A
                knowledge base is usually an extensive directory with
                comprehensive articles accessed by a search facility.
              </Answer>
            </Faq>
          </div>
          <div className="my-4">
            <H2>Buttons</H2>
            <Button
              className="mr-2"
              onClick={() => setCount((count: number) => count + 1)}
            >
              Primary button
            </Button>
            <Button
              className="mr-2"
              variant="secondary"
              onClick={() => setCount((count: number) => count + 1)}
            >
              Secondary Button
            </Button>
            <IconButton
              className="mr-2"
              icon="face"
              onClick={() => setCount((count: number) => count + 1)}
            >
              Icon button
            </IconButton>
            <IconButton className="mr-2" variant="secondary" icon="face">
              Icon button
            </IconButton>
            <IconButton className="mr-2" icon="keyboard_arrow_down" />
            <IconButton className="mr-2" icon="face" variant="secondary" />
          </div>
          <div className="my-4">
            <Button
              className="mr-2"
              onClick={() => setCount((count: number) => count + 1)}
            >
              Primary button
            </Button>
            <Button
              className="mr-2"
              size="xs"
              variant="secondary"
              onClick={() => setCount((count: number) => count + 1)}
            >
              Secondary Button(xs)
            </Button>
            <IconButton
              className="mr-2"
              size="xs"
              variant="secondary"
              icon="arrow_forward"
              iconLayout="right"
              onClick={() => setCount((count: number) => count + 1)}
            >
              Secondary Button(xs)
            </IconButton>
          </div>
          <div className="my-4">
            <Button
              className="mr-2"
              size="md"
              onClick={() => setCount((count: number) => count + 1)}
            >
              Primary button(md)
            </Button>
            <Button
              className="mr-2"
              size="sm"
              variant="secondary"
              onClick={() => setCount((count: number) => count + 1)}
            >
              Secondary Button(sm)
            </Button>
            <IconButton className="mr-2" size="md" icon="face">
              Icon button(md)
            </IconButton>
            <IconButton
              className="mr-2"
              variant="secondary"
              size="sm"
              icon="face"
            >
              Icon button(sm)
            </IconButton>
          </div>
          <div className="my-4">
            <Button
              className="mr-2"
              onClick={() => setCount((count: number) => count + 1)}
              disabled
            >
              count is {count}
            </Button>
            <Button
              className="mr-2"
              variant="secondary"
              onClick={() => setCount((count: number) => count + 1)}
              disabled
            >
              count is {count}
            </Button>
            <IconButton className="mr-2" icon="face" disabled>
              Face
            </IconButton>
            <IconButton
              className="mr-2"
              icon="face"
              iconLayout="right"
              variant="secondary"
              disabled
            >
              Face
            </IconButton>
          </div>
          <div className="my-4">
            <H2>Link Buttons</H2>
            <Button className="mr-2">Normal button</Button>
            <Button as="a" className="mr-2" href="https://google.com">
              Link button
            </Button>
            <IconButton
              as="a"
              className="mr-2"
              icon="open_in_new"
              iconLayout="right"
              variant="secondary"
              href="https://google.com"
              target="_blank"
            >
              Link icon button
            </IconButton>
            <Button
              as="a"
              size="md"
              className="mr-2"
              variant="secondary"
              href="https://google.com"
            >
              Link button
            </Button>
            <IconButton
              as="a"
              size="md"
              className="mr-2"
              icon="open_in_new"
              iconLayout="right"
              href="https://google.com"
              target="_blank"
            >
              Link icon button
            </IconButton>
          </div>
          <div className="my-4">
            <Button as="a" size="md" className="mr-2" href="https://google.com">
              Link button
            </Button>
            <IconButton
              as="a"
              size="sm"
              className="mr-2"
              icon="open_in_new"
              iconLayout="right"
              variant="secondary"
              href="https://google.com"
              target="_blank"
            >
              Link icon button
            </IconButton>
            <Button
              as="a"
              size="sm"
              className="mr-2"
              variant="secondary"
              href="https://google.com"
            >
              Link button
            </Button>
            <IconButton
              as="a"
              size="xs"
              className="mr-2"
              icon="open_in_new"
              iconLayout="right"
              href="https://google.com"
              target="_blank"
            >
              Link icon button
            </IconButton>
          </div>
        </div>
      </main>
    </div>
  )
}

export default Home
