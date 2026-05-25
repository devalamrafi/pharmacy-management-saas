'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { useDispatch, useSelector } from 'react-redux'
import { createStockOut } from '@/src/store/slices/inventorySlice'
import { RootState, AppDispatch } from '@/src/store'
import { Button } from '@/src/components/ui/button'
import { Input } from '@/src/components/ui/input'
import { Card, CardContent, CardHeader, CardTitle } from '@/src/components/ui/card'
import { Alert, AlertDescription } from '@/src/components/ui/alert'
import { AlertCircle, Loader2 } from 'lucide-react'

export default function StockOutPage() {
  const router = useRouter()
  const dispatch = useDispatch<AppDispatch>()
  const { selectedStoreId } = useSelector((state: RootState) => state.store)
  const { isLoading } = useSelector((state: RootState) => state.inventory)
  
  const [error, setError] = useState<string | null>(null)
  const [formData, setFormData] = useState({
    medicine_id: '',
    quantity: 0,
    reason: 'damaged',
  })

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target
    setFormData((prev) => ({
      ...prev,
      [name]: name === 'quantity' ? parseInt(value) : value,
    }))
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError(null)

    if (!selectedStoreId) {
      setError('Store not selected')
      return
    }

    if (!formData.medicine_id || formData.quantity <= 0) {
      setError('Please fill in all fields correctly')
      return
    }

    try {
      await dispatch(
        createStockOut({
          store_id: selectedStoreId,
          medicine_id: formData.medicine_id,
          quantity: formData.quantity,
          reason: formData.reason,
        })
      ).unwrap()
      router.push('/dashboard/inventory')
    } catch (err: any) {
      setError(err || 'Failed to create stock out')
    }
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-slate-900">Stock Out</h1>
        <p className="text-slate-600 mt-1">Remove stock from inventory</p>
      </div>

      <Card className="max-w-2xl">
        <CardHeader>
          <CardTitle>Remove Stock</CardTitle>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-6">
            {error && (
              <Alert variant="destructive">
                <AlertCircle className="h-4 w-4" />
                <AlertDescription>{error}</AlertDescription>
              </Alert>
            )}

            <div>
              <label htmlFor="medicine_id" className="block text-sm font-medium mb-2">
                Medicine ID *
              </label>
              <Input
                id="medicine_id"
                name="medicine_id"
                value={formData.medicine_id}
                onChange={handleChange}
                placeholder="Enter medicine ID"
                required
              />
            </div>

            <div>
              <label htmlFor="quantity" className="block text-sm font-medium mb-2">
                Quantity *
              </label>
              <Input
                id="quantity"
                name="quantity"
                type="number"
                value={formData.quantity}
                onChange={handleChange}
                placeholder="0"
                min="1"
                required
              />
            </div>

            <div>
              <label htmlFor="reason" className="block text-sm font-medium mb-2">
                Reason *
              </label>
              <select
                id="reason"
                name="reason"
                value={formData.reason}
                onChange={handleChange}
                className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
              >
                <option value="damaged">Damaged</option>
                <option value="expired">Expired</option>
                <option value="loss">Loss/Theft</option>
                <option value="sample">Sample/Demo</option>
                <option value="other">Other</option>
              </select>
            </div>

            <div className="flex gap-4 pt-6 border-t">
              <Button type="submit" disabled={isLoading} className="gap-2">
                {isLoading ? (
                  <>
                    <Loader2 className="h-4 w-4 animate-spin" />
                    Processing...
                  </>
                ) : (
                  'Submit Stock Out'
                )}
              </Button>
              <Button type="button" variant="outline" onClick={() => router.back()}>
                Cancel
              </Button>
            </div>
          </form>
        </CardContent>
      </Card>
    </div>
  )
}
