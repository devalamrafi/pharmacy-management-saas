'use client'

import { useDispatch, useSelector } from 'react-redux'
import { setFilter } from '@/src/store/slices/medicineSlice'
import { RootState, AppDispatch } from '@/src/store'
import { Input } from '@/src/components/ui/input'

export default function MedicineFilters() {
  const dispatch = useDispatch<AppDispatch>()
  const { filters } = useSelector((state: RootState) => state.medicine)

  const handleFilterChange = (key: string, value: string) => {
    dispatch(setFilter({ key, value }))
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
      <div>
        <label htmlFor="category-filter" className="block text-sm font-medium mb-1">
          Category
        </label>
        <Input
          id="category-filter"
          placeholder="Filter by category"
          value={filters.category || ''}
          onChange={(e) => handleFilterChange('category', e.target.value)}
        />
      </div>
      <div>
        <label htmlFor="brand-filter" className="block text-sm font-medium mb-1">
          Brand
        </label>
        <Input
          id="brand-filter"
          placeholder="Filter by brand"
          value={filters.brand || ''}
          onChange={(e) => handleFilterChange('brand', e.target.value)}
        />
      </div>
      <div>
        <label htmlFor="manufacturer-filter" className="block text-sm font-medium mb-1">
          Manufacturer
        </label>
        <Input
          id="manufacturer-filter"
          placeholder="Filter by manufacturer"
          value={filters.manufacturer || ''}
          onChange={(e) => handleFilterChange('manufacturer', e.target.value)}
        />
      </div>
    </div>
  )
}
