import LeftComponent from '@/src/components/auth/LeftComponent'
import LoginForm from '@/src/components/auth/LoginForm'
import React from 'react'

const LoginPage = () => {
  return (
    <div className='min-h-screen flex bg-gray-100'>
      {/* Left Section */}
      <LeftComponent />

      {/* Right Section */}
      <LoginForm />
    </div>
  )
}

export default LoginPage
