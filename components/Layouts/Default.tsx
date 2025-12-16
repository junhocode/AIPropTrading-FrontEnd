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
    <div className='flex flex-col min-h-screen'>
      <Header hideHeader={hideHeader} stickyHeader={stickyHeader} />
      <main className={cn('relative flex-1', className)}>{children}</main>
      <Footer className={footerClassName} hideFooter={hideFooter} />
    </div>
  )
}

export default DefaultLayout