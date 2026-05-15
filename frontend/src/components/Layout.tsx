'use client';

import React from 'react';
import Head from 'next/head';
import Navbar from './Navbar';
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

interface LayoutProps {
  children: React.ReactNode;
  title?: string;
  description?: string;
}

export default function Layout({ children, title, description }: LayoutProps) {
  return (
    <>
      <Head>
        <title>{title ? `${title} - FarmLink` : 'FarmLink - Marketplace'}</title>
        <meta
          name="description"
          content={description || 'FarmLink - Egg & Poultry Marketplace Platform'}
        />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
      </Head>

      <Navbar />

      <main className="min-h-screen">
        {children}
      </main>

      <footer className="bg-gray-900 text-white py-12">
        <div className="container grid md:grid-cols-4 gap-8 mb-8">
          <div>
            <h3 className="font-bold mb-4">FarmLink</h3>
            <p className="text-gray-400">Connecting farmers and buyers directly.</p>
          </div>
          <div>
            <h4 className="font-semibold mb-4">Platform</h4>
            <ul className="space-y-2 text-gray-400">
              <li><a href="#" className="hover:text-white">Browse Products</a></li>
              <li><a href="#" className="hover:text-white">Become Seller</a></li>
              <li><a href="#" className="hover:text-white">How It Works</a></li>
            </ul>
          </div>
          <div>
            <h4 className="font-semibold mb-4">Support</h4>
            <ul className="space-y-2 text-gray-400">
              <li><a href="#" className="hover:text-white">Help Center</a></li>
              <li><a href="#" className="hover:text-white">Contact Us</a></li>
              <li><a href="#" className="hover:text-white">Terms</a></li>
            </ul>
          </div>
          <div>
            <h4 className="font-semibold mb-4">Connect</h4>
            <ul className="space-y-2 text-gray-400">
              <li><a href="#" className="hover:text-white">Facebook</a></li>
              <li><a href="#" className="hover:text-white">Twitter</a></li>
              <li><a href="#" className="hover:text-white">Instagram</a></li>
            </ul>
          </div>
        </div>
        <div className="border-t border-gray-800 pt-8 text-center text-gray-400">
          <p>&copy; 2024 FarmLink. All rights reserved.</p>
        </div>
      </footer>

      <ToastContainer position="bottom-right" />
    </>
  );
}
