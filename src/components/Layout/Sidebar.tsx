'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useSelector } from 'react-redux'
import { RootState } from '@/src/store'
import { cn } from '@/src/lib/utils'
import {
  Pill,
  Package,
  ShoppingCart,
  Receipt,
  FileText,
  Settings,
} from 'lucide-react'

const menuItems = [
  {
    label: 'Medicines',
    href: '/medicines',
    icon: Pill,
    roles: ['admin', 'store_manager', 'pharmacist'],
  },
  {
    label: 'Inventory',
    href: '/inventory',
    icon: Package,
    roles: ['admin', 'store_manager', 'pharmacist'],
  },
  {
    label: 'POS',
    href: '/pos',
    icon: ShoppingCart,
    roles: ['admin', 'store_manager', 'cashier'],
  },
  {
    label: 'Sales',
    href: '/sales',
    icon: Receipt,
    roles: ['admin', 'store_manager', 'cashier'],
  },
  {
    label: 'Invoices',
    href: '/invoices',
    icon: FileText,
    roles: ['admin', 'store_manager', 'cashier'],
  },
  {
    label: 'Settings',
    href: '/settings',
    icon: Settings,
    roles: ['admin', 'store_manager'],
  },
]

export default function Sidebar() {
  const pathname = usePathname()
  const { user } = useSelector((state: RootState) => state.auth)

  const visibleItems = menuItems

  return (
    <aside className='w-64 bg-gradient-to-b from-slate-950 via-slate-900 to-slate-950 text-white flex flex-col h-screen border-r border-slate-800 shadow-2xl'>
      {/* Header */}
      <div className='px-6 py-6 border-b border-slate-800'>
        <div className='flex items-center'>
          <h1 className='text-xl font-black tracking-wide bg-gradient-to-r from-emerald-400 via-teal-300 to-cyan-400 bg-clip-text text-transparent select-none'>
            ভাই ভাই ফার্মেসী
          </h1>
        </div>

        <div className='mt-2 h-[2px] w-20 rounded-full bg-gradient-to-r from-emerald-500 via-teal-400 to-cyan-400' />
      </div>

      {/* Navigation */}
      <nav className='flex-1 px-4 py-6 space-y-2 overflow-y-auto'>
        {visibleItems.map((item) => {
          const Icon = item.icon

          const isActive =
            pathname === item.href ||
            pathname.startsWith(item.href + '/')

          return (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                'group flex items-center gap-3 px-4 py-3 rounded-2xl transition-all duration-300',
                isActive
                  ? 'bg-gradient-to-r from-emerald-500 via-teal-500 to-cyan-500 text-white shadow-lg shadow-teal-900/30'
                  : 'text-slate-300 hover:bg-slate-800/70 hover:text-white'
              )}
            >
              <div
                className={cn(
                  'flex items-center justify-center transition-all',
                  isActive
                    ? 'text-white'
                    : 'text-teal-400 group-hover:text-teal-300'
                )}
              >
                <Icon className='h-5 w-5' />
              </div>

              <span className='font-medium tracking-wide'>
                {item.label}
              </span>
            </Link>
          )
        })}
      </nav>

      {/* Footer */}
      <div className='px-6 py-5 border-t border-slate-800'>
        <p className='text-xs text-slate-500 tracking-wide'>
          Pharmacy Management System
        </p>
      </div>
    </aside>
  )
}