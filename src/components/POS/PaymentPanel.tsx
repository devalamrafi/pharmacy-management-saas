'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { useDispatch, useSelector } from 'react-redux'
import { createSale } from '@/src/store/slices/salesSlice'
import { clearCart, setPaymentMethod } from '@/src/store/slices/posSlice'
import { RootState, AppDispatch } from '@/src/store'
import { Card, CardContent, CardHeader, CardTitle } from '@/src/components/ui/card'
import { Button } from '@/src/components/ui/button'
import { Input } from '@/src/components/ui/input'
import { Alert, AlertDescription } from '@/src/components/ui/alert'
import { Loader2, AlertCircle, CheckCircle } from 'lucide-react'

export default function PaymentPanel() {
  const router = useRouter()
  const dispatch = useDispatch<AppDispatch>()
  const { cartItems, total, subtotal, discountAmount, vatPercent, paymentMethod } = useSelector(
    (state: RootState) => state.pos
  )
  const { selectedStoreId } = useSelector((state: RootState) => state.store)
  const { user } = useSelector((state: RootState) => state.auth)
  const { isLoading } = useSelector((state: RootState) => state.sales)

  const [selectedMethod, setSelectedMethod] = useState<'cash' | 'card' | 'mobile_banking' | 'due'>('cash')
  const [amountPaid, setAmountPaid] = useState('')
  const [customerName, setCustomerName] = useState('')
  const [error, setError] = useState<string | null>(null)
  const [success, setSuccess] = useState(false)

  const change = Math.max(0, parseFloat(amountPaid) - total)

  const handlePayment = async () => {
    setError(null)
    setSuccess(false)

    if (cartItems.length === 0) {
      setError('Cart is empty')
      return
    }

    if (!selectedStoreId || !user) {
      setError('Store or user not found')
      return
    }

    if (selectedMethod !== 'due' && (!amountPaid || parseFloat(amountPaid) < total)) {
      setError(`Insufficient payment. Amount due: ₹${total.toFixed(2)}`)
      return
    }

    try {
      const vatAmount = (subtotal - discountAmount) * (vatPercent / 100)

      await dispatch(
        createSale({
          store_id: selectedStoreId,
          invoice_number: `INV-${Date.now()}`,
          items: cartItems.map((item) => ({
            medicine_id: item.medicine_id,
            medicine_name: item.medicine_name,
            quantity: item.quantity,
            unit_price: item.unit_price,
            discount_amount: item.discount_amount || 0,
            subtotal: item.unit_price * item.quantity,
          })),
          subtotal,
          discount_amount: discountAmount,
          vat_amount: vatAmount,
          total,
          payment_method: selectedMethod,
          payment_status: selectedMethod === 'due' ? 'pending' : 'paid',
          cashier_id: user.id,
          customer_name: customerName || undefined,
        } as any)
      ).unwrap()

      setSuccess(true)
      dispatch(clearCart())
      setAmountPaid('')
      setCustomerName('')

      // Redirect to invoice after 2 seconds
      setTimeout(() => {
        router.push('/dashboard/sales')
      }, 2000)
    } catch (err: any) {
      setError(err || 'Payment failed')
    }
  }

  const paymentMethods = [
    { id: 'cash', label: 'Cash' },
    { id: 'card', label: 'Card' },
    { id: 'mobile_banking', label: 'Mobile Banking' },
    { id: 'due', label: 'Due' },
  ]

  return (
    <Card className="sticky top-6">
      <CardHeader>
        <CardTitle className="text-lg">Payment</CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        {error && (
          <Alert variant="destructive">
            <AlertCircle className="h-4 w-4" />
            <AlertDescription>{error}</AlertDescription>
          </Alert>
        )}

        {success && (
          <Alert className="border-green-200 bg-green-50">
            <CheckCircle className="h-4 w-4 text-green-600" />
            <AlertDescription className="text-green-800">Payment processed successfully!</AlertDescription>
          </Alert>
        )}

        {/* Payment Method Selection */}
        <div>
          <label className="block text-sm font-medium mb-2">Payment Method</label>
          <div className="grid grid-cols-2 gap-2">
            {paymentMethods.map((method) => (
              <button
                key={method.id}
                onClick={() => setSelectedMethod(method.id as any)}
                className={`p-2 rounded border text-sm font-medium transition ${
                  selectedMethod === method.id
                    ? 'bg-blue-50 border-blue-500 text-blue-700'
                    : 'border-slate-300 hover:border-slate-400'
                }`}
              >
                {method.label}
              </button>
            ))}
          </div>
        </div>

        {/* Customer Name */}
        <div>
          <label htmlFor="customer-name" className="block text-sm font-medium mb-1">
            Customer Name (Optional)
          </label>
          <Input
            id="customer-name"
            value={customerName}
            onChange={(e) => setCustomerName(e.target.value)}
            placeholder="Name"
            className="text-sm"
          />
        </div>

        {/* Amount Paid */}
        {selectedMethod !== 'due' && (
          <div>
            <label htmlFor="amount-paid" className="block text-sm font-medium mb-1">
              Amount Paid (₹)
            </label>
            <Input
              id="amount-paid"
              type="number"
              value={amountPaid}
              onChange={(e) => setAmountPaid(e.target.value)}
              placeholder="0.00"
              className="text-sm"
              step="0.01"
              min="0"
            />
            {amountPaid && (
              <div className="mt-2 p-2 bg-slate-50 rounded text-sm">
                <div className="flex justify-between">
                  <span>Change:</span>
                  <span className="font-semibold text-green-600">₹{change.toFixed(2)}</span>
                </div>
              </div>
            )}
          </div>
        )}

        {/* Order Summary */}
        <div className="space-y-2 p-3 bg-slate-50 rounded text-sm">
          <div className="flex justify-between">
            <span>Items:</span>
            <span>{cartItems.length}</span>
          </div>
          <div className="flex justify-between">
            <span>Subtotal:</span>
            <span>₹{subtotal.toFixed(2)}</span>
          </div>
          {discountAmount > 0 && (
            <div className="flex justify-between text-green-600">
              <span>Discount:</span>
              <span>-₹{discountAmount.toFixed(2)}</span>
            </div>
          )}
          {vatPercent > 0 && (
            <div className="flex justify-between">
              <span>VAT ({vatPercent}%):</span>
              <span>₹{((subtotal - discountAmount) * (vatPercent / 100)).toFixed(2)}</span>
            </div>
          )}
          <div className="border-t pt-2 flex justify-between font-bold text-blue-600">
            <span>Total:</span>
            <span className="text-lg">₹{total.toFixed(2)}</span>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="space-y-2 pt-4">
          <Button
            onClick={handlePayment}
            disabled={isLoading || cartItems.length === 0}
            className="w-full gap-2"
          >
            {isLoading ? (
              <>
                <Loader2 className="h-4 w-4 animate-spin" />
                Processing...
              </>
            ) : (
              `Complete Payment (₹${total.toFixed(2)})`
            )}
          </Button>
          <Button variant="outline" className="w-full" disabled={isLoading}>
            Hold Invoice
          </Button>
        </div>
      </CardContent>
    </Card>
  )
}
