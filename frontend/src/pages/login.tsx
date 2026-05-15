import React, { useState } from 'react';
import Layout from '@/components/Layout';
import Link from 'next/link';
import { useRouter } from 'next/router';
import { authAPI } from '@/api';
import { useAuthStore } from '@/store';
import { toast } from 'react-toastify';

export default function Login() {
  const router = useRouter();
  const setAuth = useAuthStore((state) => state.setAuth);
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    email: '',
    password: '',
  });

  const handleChange = (e: any) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e: any) => {
    e.preventDefault();
    setLoading(true);

    try {
      const response = await authAPI.login(formData.email, formData.password);

      localStorage.setItem('accessToken', response.accessToken);
      localStorage.setItem('refreshToken', response.refreshToken);
      localStorage.setItem('user', JSON.stringify(response.user));

      setAuth(response.user, response.accessToken);
      toast.success('Login successful!');
      router.push('/dashboard');
    } catch (error: any) {
      toast.error(error.response?.data?.message || 'Login failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <Layout title="Login">
      <div className="min-h-screen bg-gradient-to-br from-green-50 to-blue-50 dark:from-gray-900 dark:to-gray-800 flex items-center py-20">
        <div className="container max-w-md">
          <div className="card">
            <h1 className="text-3xl font-bold text-center mb-6">Welcome Back</h1>

            <form onSubmit={handleSubmit} className="space-y-4">
              <input
                type="email"
                name="email"
                placeholder="Email Address"
                value={formData.email}
                onChange={handleChange}
                className="input w-full"
                required
              />

              <input
                type="password"
                name="password"
                placeholder="Password"
                value={formData.password}
                onChange={handleChange}
                className="input w-full"
                required
              />

              <button
                type="submit"
                disabled={loading}
                className="btn btn-primary w-full"
              >
                {loading ? 'Logging in...' : 'Login'}
              </button>
            </form>

            <div className="mt-6 space-y-3">
              <p className="text-center text-sm">
                Don't have an account?{' '}
                <Link href="/register" className="text-green-600 font-semibold hover:underline">
                  Sign up here
                </Link>
              </p>
              <p className="text-center text-sm">
                <Link href="/forgot-password" className="text-gray-600 hover:underline">
                  Forgot password?
                </Link>
              </p>
            </div>
          </div>
        </div>
      </div>
    </Layout>
  );
}
