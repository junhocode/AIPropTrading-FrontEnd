'use client'

import Header from '../Header/Header'
import dynamic from 'next/dynamic'
import { cn } from '@/components/ui/cn'

const Footer = dynamic(() => import('../Footer/Footer'))

type Props = {
  hideHeader?: boolean
  hideFooter?: boolean
  stickyHeader?: boolean
  className?: string
  footerClassName?: string
  children: React.ReactNode
}

const DefaultLayout = (props: Props) => {
  const {
    hideHeader = false,
    hideFooter = false,
    stickyHeader = true,
    className = '',
    footerClassName = '',
    children,
  } = props

  return (
    <>
      <Header hideHeader={hideHeader} stickyHeader={stickyHeader} />
      <main className={cn('relative min-h-screen', className)}>{children}</main>
      <Footer className={footerClassName} hideFooter={hideFooter} />
    </>
  )
}

export default DefaultLayout