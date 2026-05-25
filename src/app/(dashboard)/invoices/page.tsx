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
import { FileText, Download, MoreHorizontal, Pin } from 'lucide-react'

export default function InvoicesPage() {
  const dispatch = useDispatch<AppDispatch>()
  const { sales, isLoading } = useSelector((state: RootState) => state.sales)
  const { selectedStoreId } = useSelector((state: RootState) => state.store)

  useEffect(() => {
    if (selectedStoreId) {
      dispatch(fetchSales({ store_id: selectedStoreId }))
    }
  }, [selectedStoreId, dispatch])

  if (isLoading) {
    return (
      <div className="space-y-6">
        <h1 className="text-3xl font-bold text-slate-900">Invoices</h1>
        <p className="text-slate-500">Loading invoices...</p>
      </div>
    )
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-slate-900">Invoices</h1>
        <p className="text-slate-600 mt-1">View and manage invoices</p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Invoice List</CardTitle>
        </CardHeader>
        <CardContent>
          {sales.length === 0 ? (
            <p className="text-slate-500 py-8 text-center">No invoices available</p>
          ) : (
            <div className="border rounded-lg overflow-hidden">
              <Table>
                <TableHeader>
                  <TableRow className="bg-slate-50">
                    <TableHead>Invoice #</TableHead>
                    <TableHead>Date</TableHead>
                    <TableHead>Customer</TableHead>
                    <TableHead className="text-right">Amount</TableHead>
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
                      <TableCell className="text-center">
                        <DropdownMenu>
                          <DropdownMenuTrigger asChild>
                            <Button variant="ghost" size="sm">
                              <MoreHorizontal className="h-4 w-4" />
                            </Button>
                          </DropdownMenuTrigger>
                          <DropdownMenuContent align="end">
                            <DropdownMenuItem asChild>
                              <Link href={`/dashboard/invoices/${sale.id}`}>
                                <FileText className="mr-2 h-4 w-4" />
                                View
                              </Link>
                            </DropdownMenuItem>
                            <DropdownMenuItem>
                              <Pin className="mr-2 h-4 w-4" />
                              Pin
                            </DropdownMenuItem>
                            <DropdownMenuItem>
                              <Download className="mr-2 h-4 w-4" />
                              Download PDF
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
    </div>
  )
}
