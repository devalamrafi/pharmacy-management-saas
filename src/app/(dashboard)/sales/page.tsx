'use client'

import { useEffect } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import Link from 'next/link'
import { fetchSales } from '@/src/store/slices/salesSlice'
import { RootState, AppDispatch } from '@/src/store'
import { Card, CardContent, CardHeader, CardTitle } from '@/src/components/ui/card'
import { Button } from '@/src/components/ui/button'
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/src/components/ui/table'
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from '@/src/components/ui/dropdown-menu'
import { Eye, FileText, MoreHorizontal } from 'lucide-react'

export default function SalesPage() {
  const dispatch = useDispatch<AppDispatch>()
  const { sales, isLoading, pagination } = useSelector((state: RootState) => state.sales)
  const { selectedStoreId } = useSelector((state: RootState) => state.store)

  useEffect(() => {
    if (selectedStoreId) {
      dispatch(fetchSales({ store_id: selectedStoreId }))
    }
  }, [selectedStoreId, dispatch])

  if (isLoading) {
    return (
      <div className="space-y-6">
        <h1 className="text-3xl font-bold text-slate-900">Sales</h1>
        <p className="text-slate-500">Loading sales data...</p>
      </div>
    )
  }

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold text-slate-900">Sales</h1>
          <p className="text-slate-600 mt-1">View and manage sales transactions</p>
        </div>
        <Link href="/dashboard/pos">
          <Button>New Sale</Button>
        </Link>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Sales History</CardTitle>
        </CardHeader>
        <CardContent>
          {sales.length === 0 ? (
            <p className="text-slate-500 py-8 text-center">No sales recorded yet</p>
          ) : (
            <div className="border rounded-lg overflow-hidden">
              <Table>
                <TableHeader>
                  <TableRow className="bg-slate-50">
                    <TableHead>Invoice #</TableHead>
                    <TableHead>Date</TableHead>
                    <TableHead>Customer</TableHead>
                    <TableHead className="text-right">Total</TableHead>
                    <TableHead className="text-center">Payment</TableHead>
                    <TableHead className="text-center">Status</TableHead>
                    <TableHead className="text-center">Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {sales.map((sale) => (
                    <TableRow key={sale.id} className="hover:bg-slate-50">
                      <TableCell className="font-medium">{sale.invoice_number}</TableCell>
                      <TableCell className="text-sm">
                        {new Date(sale.created_at).toLocaleDateString()}
                      </TableCell>
                      <TableCell className="text-sm">
                        {sale.customer_name || '-'}
                      </TableCell>
                      <TableCell className="text-right font-semibold">
                        ₹{sale.total.toFixed(2)}
                      </TableCell>
                      <TableCell className="text-center text-sm capitalize">
                        {sale.payment_method.replace('_', ' ')}
                      </TableCell>
                      <TableCell className="text-center">
                        <span
                          className={`inline-block px-3 py-1 rounded-full text-xs font-medium ${
                            sale.payment_status === 'paid'
                              ? 'bg-green-100 text-green-800'
                              : sale.payment_status === 'pending'
                              ? 'bg-yellow-100 text-yellow-800'
                              : 'bg-blue-100 text-blue-800'
                          }`}
                        >
                          {sale.payment_status}
                        </span>
                      </TableCell>
                      <TableCell className="text-center">
                        <DropdownMenu>
                          <DropdownMenuTrigger asChild>
                            <Button variant="ghost" size="sm">
                              <MoreHorizontal className="h-4 w-4" />
                            </Button>
                          </DropdownMenuTrigger>
                          <DropdownMenuContent align="end">
                            <DropdownMenuItem asChild>
                              <Link href={`/dashboard/sales/${sale.id}`}>
                                <Eye className="mr-2 h-4 w-4" />
                                View Details
                              </Link>
                            </DropdownMenuItem>
                            <DropdownMenuItem asChild>
                              <Link href={`/dashboard/invoices/${sale.id}`}>
                                <FileText className="mr-2 h-4 w-4" />
                                Invoice
                              </Link>
                            </DropdownMenuItem>
                          </DropdownMenuContent>
                        </DropdownMenu>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>
          )}
        </CardContent>
      </Card>

      {/* Pagination Info */}
      {pagination.total > 0 && (
        <p className="text-sm text-slate-600 text-center">
          Showing {sales.length} of {pagination.total} sales
        </p>
      )}
    </div>
  )
}
