'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { useDispatch, useSelector } from 'react-redux'
import { createStockIn } from '@/src/store/slices/inventorySlice'
import { RootState, AppDispatch } from '@/src/store'
import { Button } from '@/src/components/ui/button'
import { Input } from '@/src/components/ui/input'
import { Card, CardContent, CardHeader, CardTitle } from '@/src/components/ui/card'
import { Alert, AlertDescription } from '@/src/components/ui/alert'
import { AlertCircle, Loader2, Trash2 } from 'lucide-react'
import type { StockEntry } from '@/src/store/slices/inventorySlice'

export default function StockInPage() {
  const router = useRouter()
  const dispatch = useDispatch<AppDispatch>()
  const { selectedStoreId } = useSelector((state: RootState) => state.store)
  const { isLoading } = useSelector((state: RootState) => state.inventory)
  
  const [error, setError] = useState<string | null>(null)
  const [medicines, setMedicines] = useState<StockEntry[]>([
    { medicine_id: '', batch_number: '', quantity: 0, expiry_date: '' },
  ])

  const handleMedicineChange = (
    index: number,
    field: keyof StockEntry,
    value: any
  ) => {
    const newMedicines = [...medicines]
    newMedicines[index] = { ...newMedicines[index], [field]: value }
    setMedicines(newMedicines)
  }

  const addRow = () => {
    setMedicines([
      ...medicines,
      { medicine_id: '', batch_number: '', quantity: 0, expiry_date: '' },
    ])
  }

  const removeRow = (index: number) => {
    setMedicines(medicines.filter((_, i) => i !== index))
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError(null)

    if (!selectedStoreId) {
      setError('Store not selected')
      return
    }

    if (medicines.some((m) => !m.medicine_id || m.quantity <= 0)) {
      setError('Please fill in all fields correctly')
      return
    }

    try {
      await dispatch(
        createStockIn({ store_id: selectedStoreId, medicines })
      ).unwrap()
      router.push('/inventory')
    } catch (err: any) {
      setError(err || 'Failed to create stock in')
    }
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-slate-900">Stock In</h1>
        <p className="text-slate-600 mt-1">Receive new stock into inventory</p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Add Stock</CardTitle>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-6">
            {error && (
              <Alert variant="destructive">
                <AlertCircle className="h-4 w-4" />
                <AlertDescription>{error}</AlertDescription>
              </Alert>
            )}

            <div className="border rounded-lg overflow-x-auto">
              <table className="w-full">
                <thead className="bg-slate-50">
                  <tr>
                    <th className="px-4 py-2 text-left text-sm font-medium">Medicine ID</th>
                    <th className="px-4 py-2 text-left text-sm font-medium">Batch Number</th>
                    <th className="px-4 py-2 text-left text-sm font-medium">Quantity</th>
                    <th className="px-4 py-2 text-left text-sm font-medium">Expiry Date</th>
                    <th className="px-4 py-2 text-center text-sm font-medium">Action</th>
                  </tr>
                </thead>
                <tbody>
                  {medicines.map((medicine, index) => (
                    <tr key={index} className="border-t hover:bg-slate-50">
                      <td className="px-4 py-2">
                        <Input
                          value={medicine.medicine_id}
                          onChange={(e) =>
                            handleMedicineChange(index, 'medicine_id', e.target.value)
                          }
                          placeholder="Medicine ID"
                          className="text-sm"
                        />
                      </td>
                      <td className="px-4 py-2">
                        <Input
                          value={medicine.batch_number}
                          onChange={(e) =>
                            handleMedicineChange(index, 'batch_number', e.target.value)
                          }
                          placeholder="Batch #"
                          className="text-sm"
                        />
                      </td>
                      <td className="px-4 py-2">
                        <Input
                          type="number"
                          value={medicine.quantity}
                          onChange={(e) =>
                            handleMedicineChange(index, 'quantity', parseInt(e.target.value))
                          }
                          placeholder="Qty"
                          className="text-sm"
                        />
                      </td>
                      <td className="px-4 py-2">
                        <Input
                          type="date"
                          value={medicine.expiry_date}
                          onChange={(e) =>
                            handleMedicineChange(index, 'expiry_date', e.target.value)
                          }
                          className="text-sm"
                        />
                      </td>
                      <td className="px-4 py-2 text-center">
                        <Button
                          type="button"
                          variant="ghost"
                          size="sm"
                          onClick={() => removeRow(index)}
                        >
                          <Trash2 className="h-4 w-4 text-red-600" />
                        </Button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <Button type="button" variant="outline" onClick={addRow}>
              + Add Row
            </Button>

            <div className="flex gap-4 pt-6 border-t">
              <Button type="submit" disabled={isLoading} className="gap-2">
                {isLoading ? (
                  <>
                    <Loader2 className="h-4 w-4 animate-spin" />
                    Processing...
                  </>
                ) : (
                  'Submit Stock In'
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
