'use client'

import { useState, useRef } from 'react'
import { useSelector } from 'react-redux'
import { RootState } from '@/src/store'
import { Card } from '@/src/components/ui/card'
import MedicineSearch from '@/src/components/POS/MedicineSearch'
import Cart from '@/src/components/POS/Cart'
import PaymentPanel from '@/src/components/POS/PaymentPanel'

export default function POSPage() {
  const { cartItems, total } = useSelector((state: RootState) => state.pos)
  const searchRef = useRef<HTMLInputElement>(null)

  return (
    <div className="space-y-4">
      <div>
        <h1 className="text-3xl font-bold text-slate-900">Point of Sale</h1>
        <p className="text-slate-600 mt-1">Process customer transactions</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left Panel - Search & Cart */}
        <div className="lg:col-span-2 space-y-6">
          {/* Medicine Search */}
          <Card className="p-6">
            <h2 className="text-lg font-semibold mb-4">Search & Add Medicines</h2>
            <MedicineSearch />
          </Card>

          {/* Cart Items */}
          <Cart />
        </div>

        {/* Right Panel - Payment */}
        <div>
          <PaymentPanel />
        </div>
      </div>
    </div>
  )
}
