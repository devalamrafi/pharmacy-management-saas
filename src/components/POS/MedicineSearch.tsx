'use client'

import { useState, useEffect } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { fetchMedicines } from '@/src/store/slices/medicineSlice'
import { addToCart, setSearchQuery } from '@/src/store/slices/posSlice'
import { RootState, AppDispatch } from '@/src/store'
import { Input } from '@/src/components/ui/input'
import { Button } from '@/src/components/ui/button'
import { Barcode, Plus } from 'lucide-react'
import type { Medicine } from '@/src/types/medicine'

export default function MedicineSearch() {
  const dispatch = useDispatch<AppDispatch>()
  const { medicines } = useSelector((state: RootState) => state.medicine)
  const { selectedStoreId } = useSelector((state: RootState) => state.store)
  const { searchQuery } = useSelector((state: RootState) => state.pos)
  
  const [filteredMedicines, setFilteredMedicines] = useState<Medicine[]>([])
  const [quantity, setQuantity] = useState<Record<string, number>>({})

  useEffect(() => {
    if (selectedStoreId) {
      dispatch(fetchMedicines({ store_id: selectedStoreId, limit: 50 }))
    }
  }, [selectedStoreId, dispatch])

  useEffect(() => {
    if (!searchQuery) {
      setFilteredMedicines([])
      return
    }

    const query = searchQuery.toLowerCase()
    const filtered = medicines.filter(
      (m) =>
        m.name.toLowerCase().includes(query) ||
        m.barcode.includes(query) ||
        m.brand?.toLowerCase().includes(query)
    )
    setFilteredMedicines(filtered)
  }, [searchQuery, medicines])

  const handleAddToCart = (medicine: Medicine) => {
    const qty = quantity[medicine.id] || 1
    dispatch(
      addToCart({
        medicine_id: medicine.id,
        medicine_name: medicine.name,
        quantity: qty,
        unit_price: medicine.selling_price,
        vat_percent: medicine.vat_tax,
        is_prescription: false,
      })
    )
    setQuantity({ ...quantity, [medicine.id]: 1 })
  }

  return (
    <div className="space-y-4">
      <div className="flex gap-2">
        <div className="flex-1 relative">
          <Barcode className="absolute left-3 top-3 h-4 w-4 text-slate-400" />
          <Input
            placeholder="Search by name, barcode, or brand..."
            value={searchQuery}
            onChange={(e) => dispatch(setSearchQuery(e.target.value))}
            className="pl-10"
          />
        </div>
      </div>

      {/* Search Results */}
      {searchQuery && filteredMedicines.length > 0 && (
        <div className="border rounded-lg divide-y max-h-96 overflow-y-auto">
          {filteredMedicines.map((medicine) => (
            <div key={medicine.id} className="p-4 hover:bg-slate-50">
              <div className="flex items-start justify-between gap-4">
                <div className="flex-1">
                  <p className="font-semibold text-sm">{medicine.name}</p>
                  <p className="text-xs text-slate-600 mt-1">
                    {medicine.brand && `${medicine.brand} • `}
                    {medicine.dosage} {medicine.strength && `• ${medicine.strength}`}
                  </p>
                  <p className="text-sm font-bold mt-2">₹{medicine.selling_price.toFixed(2)}</p>
                  <p className="text-xs text-slate-500">Stock: {medicine.stock_quantity}</p>
                </div>

                <div className="flex items-end gap-2">
                  <div className="flex items-center border rounded">
                    <button
                      onClick={() =>
                        setQuantity((prev) => ({
                          ...prev,
                          [medicine.id]: Math.max(1, (prev[medicine.id] || 1) - 1),
                        }))
                      }
                      className="px-2 py-1 text-sm hover:bg-slate-100"
                    >
                      −
                    </button>
                    <input
                      type="number"
                      value={quantity[medicine.id] || 1}
                      onChange={(e) =>
                        setQuantity((prev) => ({
                          ...prev,
                          [medicine.id]: Math.max(1, parseInt(e.target.value) || 1),
                        }))
                      }
                      className="w-10 text-center text-sm py-1 border-none outline-none"
                      min="1"
                    />
                    <button
                      onClick={() =>
                        setQuantity((prev) => ({
                          ...prev,
                          [medicine.id]: (prev[medicine.id] || 1) + 1,
                        }))
                      }
                      className="px-2 py-1 text-sm hover:bg-slate-100"
                    >
                      +
                    </button>
                  </div>
                  <Button
                    onClick={() => handleAddToCart(medicine)}
                    size="sm"
                    className="gap-1"
                  >
                    <Plus className="h-3 w-3" />
                    Add
                  </Button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {searchQuery && filteredMedicines.length === 0 && (
        <div className="p-4 text-center text-slate-500 border rounded-lg">
          No medicines found
        </div>
      )}
    </div>
  )
}
