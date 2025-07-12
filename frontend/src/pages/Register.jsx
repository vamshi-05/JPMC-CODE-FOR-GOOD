import React, { useState } from 'react';
import axios from 'axios';
import { useNavigate, Link } from 'react-router-dom';

const API = import.meta.env.VITE_API_BASE_URL;

const Register = () => {
  const navigate = useNavigate();
  const [form, setForm] = useState({ name: '', email: '', password: '' });

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await axios.post(`${API}/auth/register`, form);
      navigate('/login');
    } catch (err) {
      alert('Registration failed');
    }
  };

  return (
    <form onSubmit={handleSubmit} className='min-h-screen flex items-center justify-center bg-gray-50'>
      <div className='flex flex-col gap-3 p-8 w-full max-w-md border rounded-xl text-gray-700 text-sm shadow-xl bg-white'>
        <p className='text-2xl font-semibold'>Create Account</p>
        <p>Please sign up to book appointment</p>

        <div className='w-full'>
          <p>Full Name</p>
          <input
            value={form.name}
            onChange={(e) => setForm({ ...form, name: e.target.value })}
            className='border border-gray-300 rounded w-full p-2 mt-1'
            type='text'
            required
          />
        </div>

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

        <button className='bg-indigo-500 hover:bg-indigo-600 text-white w-full py-2 rounded-md text-base'>Create account</button>
        <p className='text-sm'>
          Already have an account?{' '}
          <Link to="/login" className='text-indigo-600 underline'>Login here</Link>
        </p>
      </div>
    </form>
  );
};

export default Register;
