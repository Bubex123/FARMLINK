import React from 'react';
import Layout from '@/components/Layout';
import { useRequireAuth } from '@/hooks/useAuth';
import Link from 'next/link';

export default function Dashboard() {
  const { isLoading } = useRequireAuth();

  if (isLoading) {
    return <Layout title="Dashboard"><div className="container py-20 text-center">Loading...</div></Layout>;
  }

  return (
    <Layout title="Dashboard">
      <div className="container py-20">
        <h1 className="text-3xl font-bold mb-8">Dashboard</h1>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {[
            { label: 'Total Orders', value: '12' },
            { label: 'Pending Orders', value: '3' },
            { label: 'Total Spent', value: '₦50,000' },
            { label: 'Account Status', value: 'Active' },
          ].map((stat, i) => (
            <div key={i} className="card">
              <div className="text-sm text-gray-600 dark:text-gray-400">{stat.label}</div>
              <div className="text-2xl font-bold">{stat.value}</div>
            </div>
          ))}
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          <div className="card">
            <h2 className="text-xl font-bold mb-4">Recent Orders</h2>
            <p className="text-gray-600 dark:text-gray-400">No orders yet</p>
          </div>

          <div className="card">
            <h2 className="text-xl font-bold mb-4">Quick Actions</h2>
            <div className="space-y-2">
              <Link href="/products" className="block btn btn-primary">
                Shop Now
              </Link>
              <Link href="/profile" className="block btn btn-secondary">
                View Profile
              </Link>
            </div>
          </div>
        </div>
      </div>
    </Layout>
  );
}
