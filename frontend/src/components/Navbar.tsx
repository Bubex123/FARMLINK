'use client';

import React from 'react';
import Link from 'next/link';
import { useState } from 'react';
import { FiMenu, FiX, FiSearch, FiShoppingCart, FiUser } from 'react-icons/fi';
import { motion } from 'framer-motion';
import { useAuth } from '@/hooks/useAuth';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const { isAuthenticated, user } = useAuth();

  return (
    <nav className="sticky top-0 z-50 glass border-b border-gray-200 dark:border-gray-800">
      <div className="container flex items-center justify-between h-16">
        {/* Logo */}
        <Link href="/" className="font-bold text-2xl text-green-600">
          🌾 FarmLink
        </Link>

        {/* Search Bar */}
        <div className="hidden md:flex flex-1 mx-8">
          <div className="w-full relative">
            <input
              type="text"
              placeholder="Search products..."
              className="w-full px-4 py-2 bg-gray-100 dark:bg-gray-800 rounded-lg focus:outline-none"
            />
            <FiSearch className="absolute right-3 top-2.5 text-gray-500" />
          </div>
        </div>

        {/* Desktop Menu */}
        <div className="hidden md:flex items-center gap-6">
          <Link href="/products" className="hover:text-green-600 transition">
            Products
          </Link>
          <Link href="/sellers" className="hover:text-green-600 transition">
            Sellers
          </Link>

          {isAuthenticated ? (
            <>
              <Link href="/cart" className="relative">
                <FiShoppingCart size={20} />
                <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs w-5 h-5 rounded-full flex items-center justify-center">
                  0
                </span>
              </Link>
              <Link href="/dashboard" className="btn btn-primary">
                Dashboard
              </Link>
            </>
          ) : (
            <>
              <Link href="/login" className="btn btn-secondary">
                Login
              </Link>
              <Link href="/register" className="btn btn-primary">
                Register
              </Link>
            </>
          )}
        </div>

        {/* Mobile Menu Button */}
        <button
          className="md:hidden"
          onClick={() => setIsOpen(!isOpen)}
        >
          {isOpen ? <FiX size={24} /> : <FiMenu size={24} />}
        </button>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="md:hidden bg-white dark:bg-gray-800 border-t border-gray-200 dark:border-gray-700"
        >
          <div className="container py-4 space-y-3">
            <Link href="/products" className="block hover:text-green-600">
              Products
            </Link>
            <Link href="/sellers" className="block hover:text-green-600">
              Sellers
            </Link>
            {isAuthenticated ? (
              <>
                <Link href="/cart" className="block hover:text-green-600">
                  Cart
                </Link>
                <Link href="/dashboard" className="block btn btn-primary">
                  Dashboard
                </Link>
              </>
            ) : (
              <>
                <Link href="/login" className="block btn btn-secondary">
                  Login
                </Link>
                <Link href="/register" className="block btn btn-primary">
                  Register
                </Link>
              </>
            )}
          </div>
        </motion.div>
      )}
    </nav>
  );
}
