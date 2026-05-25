'use client'

import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import { useDispatch, useSelector } from 'react-redux'
import Link from 'next/link'
import { fetchMedicines, setFilter, clearFilters, setPage } from '@/src/store/slices/medicineSlice'
import { RootState, AppDispatch } from '@/src/store'
import { Button } from '@/src/components/ui/button'
import { Input } from '@/src/components/ui/input'
import { Card, CardContent, CardHeader, CardTitle } from '@/src/components/ui/card'
import { Plus, Search } from 'lucide-react'
import MedicineTable from '@/src/components/Medicines/MedicineTable'
import MedicineFilters from '@/src/components/Medicines/MedicineFilters'

export default function MedicinesPage() {
  const router = useRouter()
  const dispatch = useDispatch<AppDispatch>()
  const { medicines, filters, pagination, isLoading } = useSelector((state: RootState) => state.medicine)
  const { selectedStoreId } = useSelector((state: RootState) => state.store)
  const [searchText, setSearchText] = useState('')

  useEffect(() => {
    if (selectedStoreId) {
      dispatch(
        fetchMedicines({
          store_id: selectedStoreId,
          page: pagination.page,
          limit: pagination.limit,
          filters,
        })
      )
    }
  }, [selectedStoreId, pagination.page, filters, dispatch])

  const handleSearch = (text: string) => {
    setSearchText(text)
    dispatch(setFilter({ key: 'searchText', value: text }))
  }

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold text-slate-900">Medicines</h1>
          <p className="text-slate-600 mt-1">Manage your pharmacy inventory</p>
        </div>
        <Link href="/medicines/create">
          <Button className="gap-2">
            <Plus className="h-4 w-4" />
            Add Medicine
          </Button>
        </Link>
      </div>

      {/* Filters and Search */}
      <Card>
        <CardHeader>
          <CardTitle className="text-lg">Search & Filter</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex gap-2">
            <div className="flex-1 relative">
              <Search className="absolute left-3 top-3 h-4 w-4 text-slate-400" />
              <Input
                placeholder="Search by name, brand, or barcode..."
                value={searchText}
                onChange={(e) => handleSearch(e.target.value)}
                className="pl-10"
              />
            </div>
            <Button
              variant="outline"
              onClick={() => {
                setSearchText('')
                dispatch(clearFilters())
              }}
            >
              Clear
            </Button>
          </div>

          <MedicineFilters />
        </CardContent>
      </Card>

      {/* Medicines Table */}
      <Card>
        <CardContent className="pt-6">
          <MedicineTable medicines={medicines} isLoading={isLoading} pagination={pagination} />
        </CardContent>
      </Card>
    </div>
  )
}
