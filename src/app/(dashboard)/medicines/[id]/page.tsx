'use client'

import { useEffect } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { fetchMedicineById } from '@/src/store/slices/medicineSlice'
import { RootState, AppDispatch } from '@/src/store'
import MedicineForm from '@/src/components/Medicines/MedicineForm'
import { Skeleton } from '@/src/components/ui/skeleton'

export default function EditMedicinePage({
  params,
}: {
  params: { id: string }
}) {
  const dispatch = useDispatch<AppDispatch>()
  const { selectedMedicine, isLoading } = useSelector((state: RootState) => state.medicine)

  useEffect(() => {
    dispatch(fetchMedicineById(params.id))
  }, [params.id, dispatch])

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-slate-900">Edit Medicine</h1>
        <p className="text-slate-600 mt-1">Update medicine details</p>
      </div>

      {isLoading ? (
        <div className="space-y-6">
          <Skeleton className="h-12" />
          <Skeleton className="h-96" />
        </div>
      ) : selectedMedicine ? (
        <MedicineForm initialData={selectedMedicine} mode="edit" />
      ) : (
        <p className="text-slate-500">Medicine not found</p>
      )}
    </div>
  )
}
