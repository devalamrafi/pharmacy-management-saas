'use client'

import { useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { useSelector, useDispatch } from 'react-redux'
import { isAuthenticated } from '@/src/lib/auth'
import { RootState, AppDispatch } from '@/src/store'
import Sidebar from '@/src/components/Layout/Sidebar'
import Header from '@/src/components/Layout/Header'

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode
}) {
  const router = useRouter()
  const dispatch = useDispatch<AppDispatch>()
  const { isAuthenticated: isAuth } = useSelector((state: RootState) => state.auth)

  // useEffect(() => {
  //   // Check authentication on mount
  //   if (!isAuth && !isAuthenticated()) {
  //     router.push('/login')
  //   }
  // }, [isAuth, router])

  // if (!isAuth && !isAuthenticated()) {
  //   return null
  // }

  return (
    <div className="flex h-screen bg-background">
      <Sidebar />
      <div className="flex-1 flex flex-col overflow-hidden">
        <Header />
        <main className="flex-1 overflow-auto bg-slate-50">
          <div className="p-6">
            {children}
          </div>
        </main>
      </div>
    </div>
  )
}
