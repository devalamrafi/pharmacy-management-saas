'use client'

import { useEffect } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import Link from 'next/link'
import { fetchSaleById } from '@/src/store/slices/salesSlice'
import { RootState, AppDispatch } from '@/src/store'
import { Button } from '@/src/components/ui/button'
import { Card, CardContent } from '@/src/components/ui/card'
import InvoiceTemplate from '@/src/components/Invoice/InvoiceTemplate'
import InvoicePDF from '@/src/components/Invoice/InvoicePDF'
import { ArrowLeft } from 'lucide-react'

export default function InvoiceDetailPage({
  params,
}: {
  params: { id: string }
}) {
  const dispatch = useDispatch<AppDispatch>()
  const { selectedSale, isLoading } = useSelector((state: RootState) => state.sales)

  useEffect(() => {
    dispatch(fetchSaleById(params.id))
  }, [params.id, dispatch])

  if (isLoading || !selectedSale) {
    return (
      <div className="space-y-6">
        <h1 className="text-3xl font-bold text-slate-900">Invoice</h1>
        <p className="text-slate-500">Loading...</p>
      </div>
    )
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-2">
        <Link href="/dashboard/invoices">
          <Button variant="ghost" size="sm" className="gap-2">
            <ArrowLeft className="h-4 w-4" />
            Back
          </Button>
        </Link>
        <h1 className="text-3xl font-bold text-slate-900">Invoice</h1>
      </div>

      <Card className="border-none shadow-none print:shadow-none">
        <CardContent className="p-0">
          <InvoicePDF sale={selectedSale}>
            <InvoiceTemplate sale={selectedSale} />
          </InvoicePDF>
        </CardContent>
      </Card>
    </div>
  )
}
