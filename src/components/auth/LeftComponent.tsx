'use client';

import { MedicineBoxOutlined } from '@ant-design/icons';

export default function LeftComponent() {
  return (
    <div className='hidden lg:flex w-1/2 bg-gradient-to-br from-emerald-600 to-teal-700 text-white items-center justify-center p-12'>
      <div className='max-w-md'>
        <div className='flex items-center gap-4 mb-8'>
          <div className='w-16 h-16 rounded-2xl bg-white/20 flex items-center justify-center'>
            <MedicineBoxOutlined className='text-4xl' />
          </div>

          <div>
            <h1 className='text-4xl font-bold'>
              Pharmacy Management
            </h1>

            <p className='text-emerald-100 mt-1'>
              Smart Healthcare Solution
            </p>
          </div>
        </div>

        <h2 className='text-3xl font-semibold leading-snug mb-6'>
          Manage your pharmacy with modern digital solutions.
        </h2>

        <p className='text-emerald-100 text-lg leading-relaxed mb-8'>
          Track medicines, manage inventory, monitor sales,
          and handle prescriptions efficiently with a secure
          pharmacy management platform.
        </p>

        <div className='grid grid-cols-2 gap-4'>
          <div className='bg-white/10 backdrop-blur-md rounded-2xl p-4 border border-white/20'>
            <h3 className='text-2xl font-bold'>24/7</h3>

            <p className='text-sm text-emerald-100'>
              System Access
            </p>
          </div>

          <div className='bg-white/10 backdrop-blur-md rounded-2xl p-4 border border-white/20'>
            <h3 className='text-2xl font-bold'>100%</h3>

            <p className='text-sm text-emerald-100'>
              Secure Data
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}