import { motion } from "framer-motion";
import ProductCard from "./ProductCard";
import { type ProductCategory, type Store, type Region } from "@/data/products";
import { useProducts } from "@/hooks/useProducts";

interface ProductSectionProps {
  title: string;
  store: Store;
  category: ProductCategory;
  region?: Region;
}

const ProductSection = ({ title, store, category, region }: ProductSectionProps) => {
  const { products, loading, error } = useProducts({ store, category, region });

  // Limiting to 4 products for the section view as per original design intent
  const displayedProducts = products.slice(0, 4);

  if (loading) {
    return <div className="py-12 text-center text-cream">Carregando produtos...</div>;
  }

  if (error) {
    return <div className="py-12 text-center text-red-400">Erro ao carregar produtos.</div>;
  }

  if (displayedProducts.length === 0) return null;

  return (
    <section className="py-12">
      <div className="container px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="flex items-center justify-between mb-8"
        >
          <h2 className="text-2xl md:text-3xl font-display font-bold text-cream">
            {title}
          </h2>
          {/* View All Link could go here */}
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {displayedProducts.map((product, index) => (
            <motion.div
              key={product.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
            >
              <ProductCard product={product} />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ProductSection;
