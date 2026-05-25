'use client'

import { useState } from 'react'
import { Button } from '@/src/components/ui/button'
import { Input } from '@/src/components/ui/input'
import { Card, CardContent, CardHeader, CardTitle } from '@/src/components/ui/card'
import { Alert, AlertDescription } from '@/src/components/ui/alert'
import { AlertCircle } from 'lucide-react'

export default function ReturnsPage() {
  const [saleNumber, setSaleNumber] = useState('')
  const [quantity, setQuantity] = useState('')
  const [reason, setReason] = useState('')

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    // Handle returns submission
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-slate-900">Product Returns</h1>
        <p className="text-slate-600 mt-1">Process customer returns and refunds</p>
      </div>

      <Card className="max-w-2xl">
        <CardHeader>
          <CardTitle>Process Return</CardTitle>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-6">
            <Alert>
              <AlertCircle className="h-4 w-4" />
              <AlertDescription>
                Locate the original sale and verify the product condition before processing the return.
              </AlertDescription>
            </Alert>

            <div>
              <label htmlFor="sale-number" className="block text-sm font-medium mb-2">
                Sale/Invoice Number *
              </label>
              <Input
                id="sale-number"
                value={saleNumber}
                onChange={(e) => setSaleNumber(e.target.value)}
                placeholder="INV-001234"
                required
              />
            </div>

            <div>
              <label htmlFor="quantity" className="block text-sm font-medium mb-2">
                Quantity to Return *
              </label>
              <Input
                id="quantity"
                type="number"
                value={quantity}
                onChange={(e) => setQuantity(e.target.value)}
                placeholder="0"
                min="1"
                required
              />
            </div>

            <div>
              <label htmlFor="reason" className="block text-sm font-medium mb-2">
                Return Reason *
              </label>
              <select
                id="reason"
                value={reason}
                onChange={(e) => setReason(e.target.value)}
                className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
              >
                <option value="">Select reason</option>
                <option value="defective">Defective Product</option>
                <option value="expired">Expired</option>
                <option value="wrong_product">Wrong Product Received</option>
                <option value="customer_request">Customer Request</option>
                <option value="other">Other</option>
              </select>
            </div>

            <div className="flex gap-4 pt-6 border-t">
              <Button type="submit">Process Return</Button>
              <Button type="button" variant="outline">Cancel</Button>
            </div>
          </form>
        </CardContent>
      </Card>
    </div>
  )
}
