import Layout from '@/components/Layout';
import { motion } from 'framer-motion';
import Link from 'next/link';

export default function Home() {
  return (
    <Layout title="Home">
      {/* Hero Section */}
      <section className="py-20 gradient-primary text-white">
        <div className="container">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center max-w-2xl mx-auto"
          >
            <h1 className="text-5xl font-bold mb-6">
              Fresh Eggs & Poultry, Direct from Farms
            </h1>
            <p className="text-xl mb-8 opacity-90">
              Connect with local farmers, buy fresh products, and support sustainable agriculture in Tanzania.
            </p>
            <div className="flex gap-4 justify-center">
              <Link href="/products" className="btn bg-white text-green-600 hover:bg-gray-100">
                Browse Products
              </Link>
              <Link href="/sellers" className="btn bg-green-700 text-white hover:bg-green-800">
                Find Sellers
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16">
        <div className="container">
          <h2 className="text-3xl font-bold text-center mb-12">Why Choose FarmLink?</h2>
          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                icon: '🌾',
                title: 'Farm Direct',
                desc: 'Buy directly from farmers, ensuring freshness and fair prices.',
              },
              {
                icon: '🔒',
                title: 'Secure Payments',
                desc: 'Escrow-protected payments for buyer and seller protection.',
              },
              {
                icon: '🚚',
                title: 'Fast Delivery',
                desc: 'Real-time tracking and quick delivery to your doorstep.',
              },
            ].map((feature, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                className="card text-center"
              >
                <div className="text-4xl mb-4">{feature.icon}</div>
                <h3 className="font-bold text-lg mb-2">{feature.title}</h3>
                <p className="text-gray-600 dark:text-gray-400">{feature.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-gray-100 dark:bg-gray-900">
        <div className="container text-center">
          <h2 className="text-3xl font-bold mb-6">Ready to Get Started?</h2>
          <div className="flex gap-4 justify-center">
            <Link href="/register" className="btn btn-primary">
              Join as Buyer
            </Link>
            <Link href="/register" className="btn btn-secondary">
              Become a Seller
            </Link>
          </div>
        </div>
      </section>
    </Layout>
  );
}
