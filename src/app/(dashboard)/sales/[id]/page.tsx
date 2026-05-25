'use client'

import { useEffect } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import Link from 'next/link'
import { fetchSaleById } from '@/src/store/slices/salesSlice'
import { RootState, AppDispatch } from '@/src/store'
import { Button } from '@/src/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/src/components/ui/card'
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/src/components/ui/table'
import { ArrowLeft } from 'lucide-react'

export default function SaleDetailPage({
  params,
}: {
  params: { id: string }
}) {
  const dispatch = useDispatch<AppDispatch>()
  const { selectedSale, isLoading } = useSelector((state: RootState) => state.sales)

  useEffect(() => {
    dispatch(fetchSaleById(params.id))
  }, [params.id, dispatch])

  if (isLoading) {
    return (
      <div className="space-y-6">
        <h1 className="text-3xl font-bold text-slate-900">Sale Details</h1>
        <p className="text-slate-500">Loading...</p>
      </div>
    )
  }

  if (!selectedSale) {
    return (
      <div className="space-y-6">
        <h1 className="text-3xl font-bold text-slate-900">Sale Details</h1>
        <p className="text-slate-500">Sale not found</p>
      </div>
    )
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-2">
        <Link href="/dashboard/sales">
          <Button variant="ghost" size="sm" className="gap-2">
            <ArrowLeft className="h-4 w-4" />
            Back
          </Button>
        </Link>
        <h1 className="text-3xl font-bold text-slate-900">Sale Details</h1>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Main Details */}
        <div className="lg:col-span-2 space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>{selectedSale.invoice_number}</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <p className="text-sm text-slate-600">Date</p>
                  <p className="font-semibold">
                    {new Date(selectedSale.created_at).toLocaleDateString()}
                  </p>
                </div>
                <div>
                  <p className="text-sm text-slate-600">Time</p>
                  <p className="font-semibold">
                    {new Date(selectedSale.created_at).toLocaleTimeString()}
                  </p>
                </div>
                <div>
                  <p className="text-sm text-slate-600">Payment Method</p>
                  <p className="font-semibold capitalize">
                    {selectedSale.payment_method.replace('_', ' ')}
                  </p>
                </div>
                <div>
                  <p className="text-sm text-slate-600">Status</p>
                  <p className="font-semibold capitalize">{selectedSale.payment_status}</p>
                </div>
              </div>

              {selectedSale.customer_name && (
                <div className="pt-4 border-t">
                  <p className="text-sm text-slate-600">Customer Name</p>
                  <p className="font-semibold">{selectedSale.customer_name}</p>
                </div>
              )}
            </CardContent>
          </Card>

          {/* Items */}
          <Card>
            <CardHeader>
              <CardTitle className="text-lg">Items</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="border rounded-lg overflow-hidden">
                <Table>
                  <TableHeader>
                    <TableRow className="bg-slate-50">
                      <TableHead>Medicine</TableHead>
                      <TableHead className="text-right">Price</TableHead>
                      <TableHead className="text-right">Qty</TableHead>
                      <TableHead className="text-right">Total</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {selectedSale.items.map((item, index) => (
                      <TableRow key={index}>
                        <TableCell className="font-medium">{item.medicine_name}</TableCell>
                        <TableCell className="text-right">₹{item.unit_price.toFixed(2)}</TableCell>
                        <TableCell className="text-right">{item.quantity}</TableCell>
                        <TableCell className="text-right font-semibold">
                          ₹{item.subtotal.toFixed(2)}
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Summary */}
        <Card>
          <CardHeader>
            <CardTitle className="text-lg">Summary</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            <div className="flex justify-between text-sm">
              <span>Subtotal:</span>
              <span>₹{selectedSale.subtotal.toFixed(2)}</span>
            </div>
            {selectedSale.discount_amount > 0 && (
              <div className="flex justify-between text-sm text-green-600">
                <span>Discount:</span>
                <span>-₹{selectedSale.discount_amount.toFixed(2)}</span>
              </div>
            )}
            {selectedSale.vat_amount > 0 && (
              <div className="flex justify-between text-sm">
                <span>VAT/Tax:</span>
                <span>₹{selectedSale.vat_amount.toFixed(2)}</span>
              </div>
            )}
            <div className="border-t pt-3 flex justify-between font-bold text-lg">
              <span>Total:</span>
              <span className="text-blue-600">₹{selectedSale.total.toFixed(2)}</span>
            </div>

            {selectedSale.notes && (
              <div className="pt-4 border-t">
                <p className="text-xs text-slate-600 mb-1">Notes:</p>
                <p className="text-sm">{selectedSale.notes}</p>
              </div>
            )}

            <Link href={`/dashboard/invoices/${selectedSale.id}`}>
              <Button className="w-full mt-4">View Invoice</Button>
            </Link>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
