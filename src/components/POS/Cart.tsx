'use client'

import { useDispatch, useSelector } from 'react-redux'
import { removeFromCart, updateQuantity, setDiscount, setVAT } from '@/src/store/slices/posSlice'
import { RootState, AppDispatch } from '@/src/store'
import { Card, CardContent, CardHeader, CardTitle } from '@/src/components/ui/card'
import { Input } from '@/src/components/ui/input'
import { Button } from '@/src/components/ui/button'
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/src/components/ui/table'
import { Trash2 } from 'lucide-react'

export default function Cart() {
  const dispatch = useDispatch<AppDispatch>()
  const { cartItems, subtotal, discountAmount, vatPercent, total } = useSelector(
    (state: RootState) => state.pos
  )

  if (cartItems.length === 0) {
    return (
      <Card>
        <CardContent className="py-12 text-center">
          <p className="text-slate-500">Cart is empty. Search and add medicines to continue.</p>
        </CardContent>
      </Card>
    )
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>Shopping Cart</CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        {/* Cart Items Table */}
        <div className="border rounded-lg overflow-x-auto">
          <Table>
            <TableHeader>
              <TableRow className="bg-slate-50">
                <TableHead>Medicine</TableHead>
                <TableHead className="text-right">Price</TableHead>
                <TableHead className="text-center">Qty</TableHead>
                <TableHead className="text-right">Total</TableHead>
                <TableHead className="text-center">Action</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {cartItems.map((item) => (
                <TableRow key={item.medicine_id}>
                  <TableCell className="font-medium text-sm">{item.medicine_name}</TableCell>
                  <TableCell className="text-right">₹{item.unit_price.toFixed(2)}</TableCell>
                  <TableCell className="text-center">
                    <div className="flex items-center justify-center border rounded">
                      <button
                        onClick={() =>
                          dispatch(updateQuantity({ medicineId: item.medicine_id, quantity: item.quantity - 1 }))
                        }
                        className="px-2 py-1 hover:bg-slate-100"
                      >
                        −
                      </button>
                      <span className="px-2 text-sm">{item.quantity}</span>
                      <button
                        onClick={() =>
                          dispatch(updateQuantity({ medicineId: item.medicine_id, quantity: item.quantity + 1 }))
                        }
                        className="px-2 py-1 hover:bg-slate-100"
                      >
                        +
                      </button>
                    </div>
                  </TableCell>
                  <TableCell className="text-right font-semibold">
                    ₹{(item.unit_price * item.quantity).toFixed(2)}
                  </TableCell>
                  <TableCell className="text-center">
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => dispatch(removeFromCart(item.medicine_id))}
                    >
                      <Trash2 className="h-4 w-4 text-red-600" />
                    </Button>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>

        {/* Discount & Tax */}
        <div className="space-y-3 p-4 bg-slate-50 rounded-lg">
          <div className="flex items-center justify-between">
            <label className="text-sm font-medium">Subtotal:</label>
            <span className="font-semibold">₹{subtotal.toFixed(2)}</span>
          </div>

          <div className="flex items-center gap-2">
            <label htmlFor="discount" className="text-sm font-medium">
              Discount (₹):
            </label>
            <Input
              id="discount"
              type="number"
              value={discountAmount}
              onChange={(e) =>
                dispatch(setDiscount({ amount: Math.max(0, parseFloat(e.target.value)) }))
              }
              className="h-8"
              step="0.01"
              min="0"
            />
          </div>

          <div className="flex items-center gap-2">
            <label htmlFor="vat" className="text-sm font-medium">
              VAT (%):
            </label>
            <Input
              id="vat"
              type="number"
              value={vatPercent}
              onChange={(e) => dispatch(setVAT(parseFloat(e.target.value) || 0))}
              className="h-8"
              step="0.01"
              min="0"
            />
          </div>

          <div className="pt-3 border-t border-slate-200">
            <div className="flex items-center justify-between">
              <span className="text-lg font-bold">Total:</span>
              <span className="text-2xl font-bold text-blue-600">₹{total.toFixed(2)}</span>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
