'use client'

import { useState } from 'react'
import { Button } from '@/src/components/ui/button'
import { Input } from '@/src/components/ui/input'
import { Card, CardContent, CardHeader, CardTitle } from '@/src/components/ui/card'
import { Alert, AlertDescription } from '@/src/components/ui/alert'
import { AlertCircle } from 'lucide-react'

export default function AdjustmentsPage() {
  const [medicineId, setMedicineId] = useState('')
  const [adjustment, setAdjustment] = useState('')
  const [reason, setReason] = useState('')

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    // Handle adjustment submission
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-slate-900">Stock Adjustments</h1>
        <p className="text-slate-600 mt-1">Make manual adjustments to stock levels</p>
      </div>

      <Card className="max-w-2xl">
        <CardHeader>
          <CardTitle>Adjust Stock</CardTitle>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-6">
            <Alert>
              <AlertCircle className="h-4 w-4" />
              <AlertDescription>
                Use positive numbers to increase stock or negative to decrease. All adjustments are tracked in the audit log.
              </AlertDescription>
            </Alert>

            <div>
              <label htmlFor="medicine-id" className="block text-sm font-medium mb-2">
                Medicine ID *
              </label>
              <Input
                id="medicine-id"
                value={medicineId}
                onChange={(e) => setMedicineId(e.target.value)}
                placeholder="Enter medicine ID"
                required
              />
            </div>

            <div>
              <label htmlFor="adjustment" className="block text-sm font-medium mb-2">
                Adjustment Quantity *
              </label>
              <Input
                id="adjustment"
                type="number"
                value={adjustment}
                onChange={(e) => setAdjustment(e.target.value)}
                placeholder="e.g., 5 or -3"
                required
              />
              <p className="text-xs text-slate-500 mt-1">Positive increases, negative decreases stock</p>
            </div>

            <div>
              <label htmlFor="reason" className="block text-sm font-medium mb-2">
                Reason for Adjustment *
              </label>
              <select
                id="reason"
                value={reason}
                onChange={(e) => setReason(e.target.value)}
                className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
              >
                <option value="">Select reason</option>
                <option value="inventory_count">Physical Count Discrepancy</option>
                <option value="damaged">Damaged Goods</option>
                <option value="theft">Suspected Theft</option>
                <option value="system_error">System Error Correction</option>
                <option value="other">Other</option>
              </select>
            </div>

            <div className="flex gap-4 pt-6 border-t">
              <Button type="submit">Apply Adjustment</Button>
              <Button type="button" variant="outline">Cancel</Button>
            </div>
          </form>
        </CardContent>
      </Card>
    </div>
  )
}
