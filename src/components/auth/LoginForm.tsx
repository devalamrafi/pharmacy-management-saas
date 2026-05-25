'use client';

import {
  LockOutlined,
  MailOutlined,
  MedicineBoxOutlined,
} from '@ant-design/icons';

import { Button, Checkbox, Form, Input } from 'antd';
import { useRouter } from 'next/navigation';
import { useState } from 'react';
import { toast } from 'sonner';

export default function LoginForm() {
  const [loading, setLoading] = useState(false);
  const router =useRouter()
  const onFinish = (values: any) => {
    setLoading(true);
    console.log(values);
    if(values.email === 'admin@vaivaipharmacy.com' && values.password === 'qwerty') {
      // Handle successful login
      toast.success('Login successful!');
      router.push('/dashboard')
      setLoading(false);
    } else {
      // Handle login error
      toast.error('Invalid email or password');
      setLoading(false);
    }
    
  };

  return (
    <div className='flex w-full lg:w-1/2 items-center justify-center p-6'>
      <div className='w-full max-w-md bg-white rounded-3xl shadow-xl p-8'>
        <div className='text-center mb-8'>
          <div className='w-16 h-16 mx-auto rounded-2xl bg-emerald-100 flex items-center justify-center mb-4'>
            <MedicineBoxOutlined className='text-3xl text-emerald-600' />
          </div>

          <h2 className='text-3xl font-bold text-gray-800'>
            Welcome Back
          </h2>

          <p className='text-gray-500 mt-2'>
            Login to your pharmacy dashboard
          </p>
        </div>

        <Form
          layout='vertical'
          onFinish={onFinish}
          size='large'
        >
          <Form.Item
            label='Email Address'
            name='email'
            rules={[
              {
                required: true,
                message: 'Please enter your email',
              },
            ]}
          >
            <Input
              prefix={<MailOutlined />}
              placeholder='Enter your email'
              className='rounded-xl py-2'
            />
          </Form.Item>

          <Form.Item
            label='Password'
            name='password'
            rules={[
              {
                required: true,
                message: 'Please enter your password',
              },
            ]}
          >
            <Input.Password
              prefix={<LockOutlined />}
              placeholder='Enter your password'
              className='rounded-xl py-2'
            />
          </Form.Item>

          <div className='flex items-center justify-between mb-6'>
            <Checkbox>Remember me</Checkbox>

            <button
              type='button'
              className='text-emerald-600 hover:text-emerald-700 text-sm font-medium'
            >
              Forgot Password?
            </button>
          </div>

          <Button
            htmlType='submit'
            type='primary'
            block
            className='!h-12 !rounded-xl !bg-emerald-600 hover:!bg-emerald-700 !border-none text-base font-semibold'
            loading={loading}
          >
            Login
          </Button>
        </Form>

        <p className='text-center text-gray-500 mt-6'>
          © 2026 Pharmacy Management System
        </p>
      </div>
    </div>
  );
}