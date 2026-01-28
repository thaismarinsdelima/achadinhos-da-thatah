import { motion } from "framer-motion";
import { ShoppingCart } from "lucide-react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import MouseGlow from "@/components/MouseGlow";
import ProductSection from "@/components/ProductSection";
import RegionSelector from "@/components/RegionSelector";
import CategoryNav from "@/components/CategoryNav";
import ProductCard from "@/components/ProductCard";
import { useState } from "react";
import { 
  AmazonRegion, 
  ProductCategory, 
  amazonProducts, 
  categoryLabels,
  getProductsByCategory 
} from "@/data/products";

const categories: ProductCategory[] = ["hot", "moda", "cuidados", "casa", "eletronicos", "pets"];

const Amazon = () => {
  const [activeRegion, setActiveRegion] = useState<AmazonRegion>("brasil");
  const [activeCategory, setActiveCategory] = useState<ProductCategory | "all">("all");

  const filteredProducts = activeCategory === "all"
    ? amazonProducts.filter(p => p.region === activeRegion)
    : getProductsByCategory("amazon", activeCategory, activeRegion);

  return (
    <div className="min-h-screen bg-gradient-hero">
      <MouseGlow />
      <Header />
      
      <main className="pt-28 pb-20">
        <div className="container px-4">
          {/* Hero Section */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center mb-8"
          >
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              className="inline-flex items-center gap-2 bg-orange-500 text-white rounded-full px-4 py-2 mb-4"
            >
              <ShoppingCart className="w-4 h-4" />
              <span className="text-sm font-medium">Amazon</span>
            </motion.div>
            
            <h1 className="font-display text-4xl md:text-5xl lg:text-6xl font-bold text-cream mb-4">
              Achados da Amazon
            </h1>
            <p className="text-cream/80 max-w-2xl mx-auto text-lg">
              Os melhores produtos com os maiores descontos, selecionados especialmente pra você! 📦
            </p>
          </motion.div>

          {/* Region Selector */}
          <RegionSelector 
            activeRegion={activeRegion} 
            onRegionChange={setActiveRegion} 
          />

          {/* Category Navigation */}
          <CategoryNav 
            activeCategory={activeCategory} 
            onCategoryChange={setActiveCategory}
            store="amazon"
          />

          {/* Show sections view when "all" is selected */}
          {activeCategory === "all" ? (
            <>
              {categories.map((category) => {
                const products = getProductsByCategory("amazon", category, activeRegion);
                if (products.length === 0) return null;
                
                return (
                  <ProductSection
                    key={category}
                    title={categoryLabels[category]}
                    products={products}
                    showViewAll={products.length > 4}
                    onViewAll={() => setActiveCategory(category)}
                  />
                );
              })}
            </>
          ) : (
            /* Show filtered products grid */
            <>
              <motion.h2
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="font-display text-2xl md:text-3xl font-bold text-cream mb-6"
              >
                {categoryLabels[activeCategory]}
              </motion.h2>
              
              <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
                {filteredProducts.map((product, index) => (
                  <motion.div
                    key={product.id}
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.05 }}
                  >
                    <ProductCard product={product} />
                  </motion.div>
                ))}
              </div>

              {filteredProducts.length === 0 && (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="text-center py-12"
                >
                  <p className="text-cream/70 text-lg">
                    Nenhum produto encontrado nesta categoria para esta região.
                  </p>
                </motion.div>
              )}
            </>
          )}
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default Amazon;
