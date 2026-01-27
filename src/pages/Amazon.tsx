import { motion } from "framer-motion";
import { ShoppingCart, Filter, Search } from "lucide-react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import ProductCard from "@/components/ProductCard";
import MouseGlow from "@/components/MouseGlow";
import { useState } from "react";

const amazonProducts = [
  {
    title: "Echo Dot 5ª Geração - Alexa com Som Premium",
    image: "https://images.unsplash.com/photo-1543512214-318c7553f230?w=400",
    originalPrice: "R$ 449,00",
    discountPrice: "R$ 299,00",
    discount: "-33%",
    link: "#",
    store: "amazon" as const,
  },
  {
    title: "Kindle Paperwhite 11ª Geração",
    image: "https://images.unsplash.com/photo-1592496001020-d31bd830651f?w=400",
    originalPrice: "R$ 649,00",
    discountPrice: "R$ 449,00",
    discount: "-31%",
    link: "#",
    store: "amazon" as const,
  },
  {
    title: "Fone Bluetooth JBL Tune 520BT",
    image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400",
    originalPrice: "R$ 299,00",
    discountPrice: "R$ 199,00",
    discount: "-33%",
    link: "#",
    store: "amazon" as const,
  },
  {
    title: "Panela Elétrica de Arroz 5 Xícaras",
    image: "https://images.unsplash.com/photo-1556909114-44e3e70034e2?w=400",
    originalPrice: "R$ 249,00",
    discountPrice: "R$ 149,00",
    discount: "-40%",
    link: "#",
    store: "amazon" as const,
  },
  {
    title: "Kit Organizador de Maquiagem Acrílico",
    image: "https://images.unsplash.com/photo-1596462502278-27bfdc403348?w=400",
    originalPrice: "R$ 129,00",
    discountPrice: "R$ 79,90",
    discount: "-38%",
    link: "#",
    store: "amazon" as const,
  },
  {
    title: "Luminária LED de Mesa com Carregador Wireless",
    image: "https://images.unsplash.com/photo-1507473885765-e6ed057f782c?w=400",
    originalPrice: "R$ 199,00",
    discountPrice: "R$ 119,00",
    discount: "-40%",
    link: "#",
    store: "amazon" as const,
  },
  {
    title: "Air Fryer Digital 4.5L",
    image: "https://images.unsplash.com/photo-1626082927389-6cd097cdc6ec?w=400",
    originalPrice: "R$ 499,00",
    discountPrice: "R$ 299,00",
    discount: "-40%",
    link: "#",
    store: "amazon" as const,
  },
  {
    title: "Smartwatch Fitness com Monitor Cardíaco",
    image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=400",
    originalPrice: "R$ 399,00",
    discountPrice: "R$ 199,00",
    discount: "-50%",
    link: "#",
    store: "amazon" as const,
  },
];

const categories = ["Todos", "Eletrônicos", "Casa", "Beleza", "Moda"];

const Amazon = () => {
  const [activeCategory, setActiveCategory] = useState("Todos");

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
              className="inline-flex items-center gap-2 bg-orange-500 text-white rounded-full px-4 py-2 mb-4"
            >
              <ShoppingCart className="w-4 h-4" />
              <span className="text-sm font-medium">Amazon Brasil</span>
            </motion.div>
            
            <h1 className="font-display text-4xl md:text-5xl lg:text-6xl font-bold text-cream mb-4">
              Achados da Amazon
            </h1>
            <p className="text-cream/80 max-w-2xl mx-auto text-lg">
              Os melhores produtos com os maiores descontos, selecionados especialmente pra você! 📦
            </p>
          </motion.div>

          {/* Filters */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="flex flex-wrap items-center justify-center gap-3 mb-12"
          >
            {categories.map((category) => (
              <motion.button
                key={category}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => setActiveCategory(category)}
                className={`px-5 py-2 rounded-full font-medium text-sm transition-colors ${
                  activeCategory === category
                    ? "bg-cream text-primary"
                    : "bg-cream/20 text-cream hover:bg-cream/30"
                }`}
              >
                {category}
              </motion.button>
            ))}
          </motion.div>

          {/* Products Grid */}
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {amazonProducts.map((product, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.05 }}
              >
                <ProductCard {...product} />
              </motion.div>
            ))}
          </div>

          {/* Load More */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5 }}
            className="flex justify-center mt-12"
          >
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="bg-cream text-primary font-semibold px-8 py-3 rounded-xl hover:shadow-lg transition-shadow"
            >
              Ver Mais Produtos
            </motion.button>
          </motion.div>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default Amazon;