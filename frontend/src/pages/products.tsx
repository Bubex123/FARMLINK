import React from 'react';
import Layout from '@/components/Layout';
import { motion } from 'framer-motion';

export default function Products() {
  const [products, setProducts] = React.useState([]);
  const [loading, setLoading] = React.useState(true);

  React.useEffect(() => {
    // Fetch products
    setLoading(false);
  }, []);

  return (
    <Layout title="Products">
      <div className="container py-16">
        <h1 className="text-3xl font-bold mb-8">Fresh Products</h1>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {loading ? (
            <p>Loading products...</p>
          ) : products.length === 0 ? (
            <p>No products available</p>
          ) : (
            products.map((product: any) => (
              <motion.div
                key={product.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                className="card cursor-pointer hover:shadow-lg transition"
              >
                <div className="bg-gray-200 h-48 rounded-lg mb-4"></div>
                <h3 className="font-bold text-lg">{product.name}</h3>
                <p className="text-gray-600 dark:text-gray-400 text-sm mb-2">
                  {product.description}
                </p>
                <div className="flex justify-between items-center">
                  <span className="font-bold text-green-600">₦{product.price}</span>
                  <button className="btn btn-primary text-sm">
                    Add to Cart
                  </button>
                </div>
              </motion.div>
            ))
          )}
        </div>
      </div>
    </Layout>
  );
}
