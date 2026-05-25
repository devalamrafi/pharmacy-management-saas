'use client'

import MedicineForm from '@/src/components/Medicines/MedicineForm'

export default function CreateMedicinePage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-slate-900">Add New Medicine</h1>
        <p className="text-slate-600 mt-1">Create a new medicine entry in the inventory</p>
      </div>
      <MedicineForm mode="create" />
    </div>
  )
}
