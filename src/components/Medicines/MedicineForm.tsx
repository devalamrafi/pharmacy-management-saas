'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { useDispatch, useSelector } from 'react-redux'
import { createMedicine, updateMedicine } from '@/src/store/slices/medicineSlice'
import { RootState, AppDispatch } from '@/src/store'
import { Button } from '@/src/components/ui/button'
import { Input } from '@/src/components/ui/input'
import { Card, CardContent, CardHeader, CardTitle } from '@/src/components/ui/card'
import { Alert, AlertDescription } from '@/src/components/ui/alert'
import { Loader2, AlertCircle } from 'lucide-react'
import type { Medicine } from '@/src/types/medicine'

interface MedicineFormProps {
  initialData?: Medicine
  mode: 'create' | 'edit'
}

export default function MedicineForm({ initialData, mode }: MedicineFormProps) {
  const router = useRouter()
  const dispatch = useDispatch<AppDispatch>()
  const { selectedStoreId } = useSelector((state: RootState) => state.store)
  const { isLoading } = useSelector((state: RootState) => state.medicine)
  
  const [error, setError] = useState<string | null>(null)
  const [formData, setFormData] = useState(
    initialData || {
      id: '',
      name: '',
      generic_name: '',
      brand: '',
      category: '',
      manufacturer: '',
      batch_number: '',
      barcode: '',
      sku: '',
      dosage: '',
      strength: '',
      purchase_price: 0,
      selling_price: 0,
      expiry_date: '',
      stock_quantity: 0,
      rack_location: '',
      vat_tax: 0,
      discount: 0,
      image_url: '',
      store_id: selectedStoreId || '',
    }
  )

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target
    setFormData((prev) => ({
      ...prev,
      [name]: isNaN(Number(value)) ? value : Number(value),
    }))
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError(null)

    try {
      if (mode === 'create') {
        await dispatch(createMedicine(formData as any)).unwrap()
      } else {
        await dispatch(
          updateMedicine({ id: formData.id, data: formData as any })
        ).unwrap()
      }
      router.push('/dashboard/medicines')
    } catch (err: any) {
      setError(err || 'Failed to save medicine')
    }
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>{mode === 'create' ? 'Add New Medicine' : 'Edit Medicine'}</CardTitle>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-6">
          {error && (
            <Alert variant="destructive">
              <AlertCircle className="h-4 w-4" />
              <AlertDescription>{error}</AlertDescription>
            </Alert>
          )}

          {/* Basic Information */}
          <div className="space-y-4">
            <h3 className="font-semibold text-slate-900">Basic Information</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label htmlFor="name" className="block text-sm font-medium mb-1">
                  Medicine Name *
                </label>
                <Input
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  placeholder="e.g., Aspirin"
                />
              </div>
              <div>
                <label htmlFor="generic_name" className="block text-sm font-medium mb-1">
                  Generic Name
                </label>
                <Input
                  id="generic_name"
                  name="generic_name"
                  value={formData.generic_name}
                  onChange={handleChange}
                  placeholder="e.g., Acetylsalicylic Acid"
                />
              </div>
              <div>
                <label htmlFor="brand" className="block text-sm font-medium mb-1">
                  Brand
                </label>
                <Input
                  id="brand"
                  name="brand"
                  value={formData.brand}
                  onChange={handleChange}
                  placeholder="Brand name"
                />
              </div>
              <div>
                <label htmlFor="category" className="block text-sm font-medium mb-1">
                  Category
                </label>
                <Input
                  id="category"
                  name="category"
                  value={formData.category}
                  onChange={handleChange}
                  placeholder="e.g., Pain Relief"
                />
              </div>
            </div>
          </div>

          {/* Identification */}
          <div className="space-y-4">
            <h3 className="font-semibold text-slate-900">Identification</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label htmlFor="barcode" className="block text-sm font-medium mb-1">
                  Barcode
                </label>
                <Input
                  id="barcode"
                  name="barcode"
                  value={formData.barcode}
                  onChange={handleChange}
                  placeholder="Barcode number"
                />
              </div>
              <div>
                <label htmlFor="sku" className="block text-sm font-medium mb-1">
                  SKU
                </label>
                <Input
                  id="sku"
                  name="sku"
                  value={formData.sku}
                  onChange={handleChange}
                  placeholder="Stock Keeping Unit"
                />
              </div>
              <div>
                <label htmlFor="batch_number" className="block text-sm font-medium mb-1">
                  Batch Number
                </label>
                <Input
                  id="batch_number"
                  name="batch_number"
                  value={formData.batch_number}
                  onChange={handleChange}
                  placeholder="Batch number"
                />
              </div>
              <div>
                <label htmlFor="manufacturer" className="block text-sm font-medium mb-1">
                  Manufacturer
                </label>
                <Input
                  id="manufacturer"
                  name="manufacturer"
                  value={formData.manufacturer}
                  onChange={handleChange}
                  placeholder="Manufacturer name"
                />
              </div>
            </div>
          </div>

          {/* Dosage & Strength */}
          <div className="space-y-4">
            <h3 className="font-semibold text-slate-900">Dosage & Strength</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label htmlFor="dosage" className="block text-sm font-medium mb-1">
                  Dosage
                </label>
                <Input
                  id="dosage"
                  name="dosage"
                  value={formData.dosage}
                  onChange={handleChange}
                  placeholder="e.g., Tablet, Capsule"
                />
              </div>
              <div>
                <label htmlFor="strength" className="block text-sm font-medium mb-1">
                  Strength
                </label>
                <Input
                  id="strength"
                  name="strength"
                  value={formData.strength}
                  onChange={handleChange}
                  placeholder="e.g., 500mg"
                />
              </div>
            </div>
          </div>

          {/* Pricing */}
          <div className="space-y-4">
            <h3 className="font-semibold text-slate-900">Pricing</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label htmlFor="purchase_price" className="block text-sm font-medium mb-1">
                  Purchase Price (₹) *
                </label>
                <Input
                  id="purchase_price"
                  name="purchase_price"
                  type="number"
                  step="0.01"
                  value={formData.purchase_price}
                  onChange={handleChange}
                  required
                />
              </div>
              <div>
                <label htmlFor="selling_price" className="block text-sm font-medium mb-1">
                  Selling Price (₹) *
                </label>
                <Input
                  id="selling_price"
                  name="selling_price"
                  type="number"
                  step="0.01"
                  value={formData.selling_price}
                  onChange={handleChange}
                  required
                />
              </div>
              <div>
                <label htmlFor="vat_tax" className="block text-sm font-medium mb-1">
                  VAT/Tax (%)
                </label>
                <Input
                  id="vat_tax"
                  name="vat_tax"
                  type="number"
                  step="0.01"
                  value={formData.vat_tax}
                  onChange={handleChange}
                />
              </div>
              <div>
                <label htmlFor="discount" className="block text-sm font-medium mb-1">
                  Discount (%)
                </label>
                <Input
                  id="discount"
                  name="discount"
                  type="number"
                  step="0.01"
                  value={formData.discount}
                  onChange={handleChange}
                />
              </div>
            </div>
          </div>

          {/* Inventory & Location */}
          <div className="space-y-4">
            <h3 className="font-semibold text-slate-900">Inventory & Location</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label htmlFor="stock_quantity" className="block text-sm font-medium mb-1">
                  Stock Quantity
                </label>
                <Input
                  id="stock_quantity"
                  name="stock_quantity"
                  type="number"
                  value={formData.stock_quantity}
                  onChange={handleChange}
                />
              </div>
              <div>
                <label htmlFor="rack_location" className="block text-sm font-medium mb-1">
                  Rack Location
                </label>
                <Input
                  id="rack_location"
                  name="rack_location"
                  value={formData.rack_location}
                  onChange={handleChange}
                  placeholder="e.g., A-15-3"
                />
              </div>
              <div>
                <label htmlFor="expiry_date" className="block text-sm font-medium mb-1">
                  Expiry Date
                </label>
                <Input
                  id="expiry_date"
                  name="expiry_date"
                  type="date"
                  value={formData.expiry_date}
                  onChange={handleChange}
                />
              </div>
            </div>
          </div>

          {/* Actions */}
          <div className="flex gap-4 pt-6 border-t">
            <Button type="submit" disabled={isLoading} className="gap-2">
              {isLoading ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin" />
                  Saving...
                </>
              ) : (
                mode === 'create' ? 'Add Medicine' : 'Update Medicine'
              )}
            </Button>
            <Button
              type="button"
              variant="outline"
              onClick={() => router.back()}
            >
              Cancel
            </Button>
          </div>
        </form>
      </CardContent>
    </Card>
  )
}
