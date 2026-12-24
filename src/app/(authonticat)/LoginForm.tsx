
'use client';
import { toast } from 'react-hot-toast';
import { useRouter } from 'next/navigation';
import React from 'react'
import { loginAction } from '../serverAction/Authentication'

export default function LoginForm() {

  const router = useRouter();
  const handleLogin = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const formData = new FormData(e.currentTarget);

    try {
      const result = await loginAction(formData);
      if (result?.success) {
        toast.success("Login successful!");
        router.push("/dashboard");
      } else {
        toast.error("Invalid credentials!");
      }
    } 
    catch (error) {
      console.error("Login error:", error);
      toast.error("Login failed!");
    }
  };


  return (

    <form onSubmit={handleLogin}>
      <div>
        <label htmlFor="email" className='block text-sm sm:text-md font-medium text-gray-700'>Email</label>
        <input type='text'
          name='email' 
          id='email' 
          placeholder='Enter your email...' 
          required 
          className='mt-1 block w-full rounded-md p-1 sm:p-2 sm:text-sm shadow-sm border border-gray-200 focus:outline-none focus:border-sky-600 focus:ring-1 focus:ring-sky-200 transition-colors duration-300 ease-out shadow-blue-200'
        />
      </div>           
      <div className='mt-3 sm:mt-4'>
        <label htmlFor="password" 
          className='block text-sm sm:text-md font-medium text-gray-700'>
          Password
        </label>
        <input type="password"
          name='password' 
          id='pass' 
          placeholder='Enter your password...' 
          required 
          className='mt-1 block w-full rounded-md p-1 sm:p-2 sm:text-sm shadow-sm border border-gray-200 focus:outline-none focus:border-sky-600 focus:ring-1 focus:ring-sky-200 transition-colors duration-300 ease-out shadow-blue-200'
        />
      </div>
      <div className='mt-5 sm:mt-8'>
        <button type='submit' 
          className='w-full rounded-md bg-blue-500 text-white text-sm sm:text-base p-1 sm:p-2 font-medium shadow-sm hover:bg-blue-600 border border-transparent focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-1 transition-colors duration-300 ease-out'>
          Submit
        </button>
      </div>
    </form>

  )
}
