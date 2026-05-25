'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useSelector } from 'react-redux'
import { RootState } from '@/src/store'
import { cn } from '@/src/lib/utils'
import {
  LayoutDashboard,
  Pill,
  Package,
  ShoppingCart,
  Receipt,
  FileText,
  Settings,
  Menu,
} from 'lucide-react'

const menuItems = [
  // { label: 'Dashboard', href: '/dashboard', icon: LayoutDashboard, roles: ['admin', 'store_manager', 'pharmacist', 'cashier'] },
  { label: 'Medicines', href: '/medicines', icon: Pill, roles: ['admin', 'store_manager', 'pharmacist'] },
  { label: 'Inventory', href: '/inventory', icon: Package, roles: ['admin', 'store_manager', 'pharmacist'] },
  { label: 'POS', href: '/pos', icon: ShoppingCart, roles: ['admin', 'store_manager', 'cashier'] },
  { label: 'Sales', href: '/sales', icon: Receipt, roles: ['admin', 'store_manager', 'cashier'] },
  { label: 'Invoices', href: '/invoices', icon: FileText, roles: ['admin', 'store_manager', 'cashier'] },
  { label: 'Settings', href: '/settings', icon: Settings, roles: ['admin', 'store_manager'] },
]

export default function Sidebar() {
  const pathname = usePathname()
  const { user } = useSelector((state: RootState) => state.auth)

  const visibleItems = menuItems
  // .filter((item) => user && item.roles.includes(user.role))

  return (
    <aside className="w-64 bg-slate-900 text-white flex flex-col h-screen">
      {/* Header */}
      <div className="px-6 py-4 border-b border-slate-700">
        <div className="flex items-center gap-3">
          <Pill className="h-6 w-6 text-blue-400" />
          <h1 className="text-xl font-bold">PharmaPro</h1>
        </div>
      </div>

      {/* Navigation */}
      <nav className="flex-1 px-4 py-6 space-y-2 overflow-y-auto">
        {visibleItems.map((item) => {
          const Icon = item.icon
          const isActive = pathname === item.href || pathname.startsWith(item.href + '/')
          
          return (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                'flex items-center gap-3 px-4 py-2 rounded-lg transition-colors',
                isActive
                  ? 'bg-blue-600 text-white'
                  : 'text-slate-300 hover:bg-slate-800'
              )}
            >
              <Icon className="h-5 w-5" />
              <span className="font-medium">{item.label}</span>
            </Link>
          )
        })}
      </nav>

      {/* Footer */}
      <div className="px-6 py-4 border-t border-slate-700">
        <p className="text-xs text-slate-400">
          Pharmacy Management System
        </p>
      </div>
    </aside>
  )
}
