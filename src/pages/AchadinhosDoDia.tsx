import { motion } from "framer-motion";
import { Clock } from "lucide-react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import MouseGlow from "@/components/MouseGlow";
import ProductCard from "@/components/ProductCard";
import { useProducts } from "@/hooks/useProducts";

const AchadinhosDoDia = () => {
  const { products, loading } = useProducts({ tag: "achadinho-do-dia" });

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
            className="text-center mb-12"
          >
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              className="inline-flex items-center gap-2 bg-red-500 text-white rounded-full px-4 py-2 mb-4"
            >
              <Clock className="w-4 h-4" />
              <span className="text-sm font-medium">Ofertas por Tempo Limitado</span>
            </motion.div>

            <h1 className="font-display text-4xl md:text-5xl lg:text-6xl font-bold text-cream mb-4">
              Achadinhos do Dia
            </h1>
            <p className="text-cream/80 max-w-2xl mx-auto text-lg">
              Ofertas imperdíveis que não vão durar! Corre pra garantir os melhores preços antes que acabem!
            </p>
          </motion.div>

          {/* Products Grid */}
          {loading ? (
            <div className="py-12 text-center text-cream">Carregando produtos...</div>
          ) : products.length > 0 ? (
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {products.map((product, index) => (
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
          ) : (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="text-center py-12"
            >
              <p className="text-cream/70 text-lg">
                Nenhum achadinho disponível no momento. Volte em breve!
              </p>
            </motion.div>
          )}
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default AchadinhosDoDia;
