import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { useNavigate, Link } from 'react-router-dom';

const Login = () => {
  const { login } = useAuth();
  const navigate = useNavigate();
  const [form, setForm] = useState({ email: '', password: '' });

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await login(form.email, form.password);
      navigate('/');
    } catch (err) {
      console.log(err)
      alert('Login failed');
    }
  };

  return (
    <form onSubmit={handleSubmit} className='min-h-screen flex items-center justify-center bg-gray-50'>
      <div className='flex flex-col gap-3 p-8 w-full max-w-md border rounded-xl text-gray-700 text-sm shadow-xl bg-white'>
        <p className='text-2xl font-semibold'>Login</p>
        <p>Please log in to book appointment</p>

        <div className='w-full'>
          <p>Email</p>
          <input
            value={form.email}
            onChange={(e) => setForm({ ...form, email: e.target.value })}
            className='border border-gray-300 rounded w-full p-2 mt-1'
            type='email'
            required
          />
        </div>

        <div className='w-full'>
          <p>Password</p>
          <input
            value={form.password}
            onChange={(e) => setForm({ ...form, password: e.target.value })}
            className='border border-gray-300 rounded w-full p-2 mt-1'
            type='password'
            required
          />
        </div>

        <button className='bg-indigo-500 hover:bg-indigo-600 text-white w-full py-2 rounded-md text-base'>Login</button>
        <p className='text-sm'>
          Create an new account?{' '}
          <Link to="/register" className='text-indigo-600 underline'>Click here</Link>
        </p>
      </div>
    </form>
  );
};

export default Login;
