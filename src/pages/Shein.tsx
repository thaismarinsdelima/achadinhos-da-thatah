import { motion } from "framer-motion";
import { Sparkles } from "lucide-react";
import { useState } from "react";
import CategoryNav from "@/components/CategoryNav";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import MouseGlow from "@/components/MouseGlow";
import ProductSection from "@/components/ProductSection";
import RegionSelector from "@/components/RegionSelector";
import {
  ProductCategory,
  categoryLabels,
  Region
} from "@/data/products";
import ProductCard from "@/components/ProductCard";
import { useProducts } from "@/hooks/useProducts";

const categories: ProductCategory[] = ["hot", "moda", "cuidados", "casa", "eletronicos", "pets"];

const Shein = () => {
  const [activeCategory, setActiveCategory] = useState<ProductCategory | "all">("all");
  const [activeRegion, setActiveRegion] = useState<Region>("brasil");

  const { products: fetchedProducts, loading: productsLoading } = useProducts({
    store: "shein",
    category: activeCategory === "all" ? undefined : activeCategory,
    region: activeRegion,
  });

  const filteredProducts = activeCategory === "all" ? [] : fetchedProducts;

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
              className="inline-flex items-center gap-2 bg-pink-dark text-white rounded-full px-4 py-2 mb-4"
            >
              <Sparkles className="w-4 h-4" />
              <span className="text-sm font-medium">Shein {activeRegion === "brasil" ? "Brasil" : "Europa"}</span>
            </motion.div>

            <h1 className="font-display text-4xl md:text-5xl lg:text-6xl font-bold text-cream mb-4">
              Achados da Shein
            </h1>
            <p className="text-cream/80 max-w-2xl mx-auto text-lg">
              Moda, acessórios e muito mais com preços incríveis! Tendências que você ama, por menos! 👗
            </p>
          </motion.div>

          {/* Region Selector */}
          <RegionSelector
            activeRegion={activeRegion}
            onRegionChange={setActiveRegion}
            availableRegions={["brasil", "europa"]}
          />

          {/* Category Navigation */}
          <CategoryNav
            activeCategory={activeCategory}
            onCategoryChange={setActiveCategory}
            store="shein"
          />

          {/* Show sections view when "all" is selected */}
          {activeCategory === "all" ? (
            <>
              <ProductSection title="🔥 Em Alta na Shein" store="shein" category="hot" />
              <ProductSection title="👗 Moda" store="shein" category="moda" />
              <ProductSection title="💄 Cuidados Pessoais" store="shein" category="cuidados" />
              <ProductSection title="🏠 Casa e Decoração" store="shein" category="casa" />
              <ProductSection title="📱 Eletrônicos" store="shein" category="eletronicos" />
              <ProductSection title="🐾 Pets" store="shein" category="pets" />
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
                    Nenhum produto encontrado nesta categoria.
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

export default Shein;
