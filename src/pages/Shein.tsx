import { motion } from "framer-motion";
import { Sparkles, Heart } from "lucide-react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import ProductCard from "@/components/ProductCard";
import MouseGlow from "@/components/MouseGlow";
import { useState } from "react";

const sheinProducts = [
  {
    title: "Vestido Midi Floral - Coleção Verão",
    image: "https://images.unsplash.com/photo-1595777457583-95e059d581b8?w=400",
    originalPrice: "R$ 189,00",
    discountPrice: "R$ 79,90",
    discount: "-58%",
    link: "#",
    store: "shein" as const,
  },
  {
    title: "Blazer Oversized Elegante",
    image: "https://images.unsplash.com/photo-1591047139829-d91aecb6caea?w=400",
    originalPrice: "R$ 249,00",
    discountPrice: "R$ 119,00",
    discount: "-52%",
    link: "#",
    store: "shein" as const,
  },
  {
    title: "Conjunto Cropped + Saia Plissada",
    image: "https://images.unsplash.com/photo-1583496661160-fb5886a0ebb3?w=400",
    originalPrice: "R$ 159,00",
    discountPrice: "R$ 69,90",
    discount: "-56%",
    link: "#",
    store: "shein" as const,
  },
  {
    title: "Bolsa Crossbody Corrente Dourada",
    image: "https://images.unsplash.com/photo-1548036328-c9fa89d128fa?w=400",
    originalPrice: "R$ 139,00",
    discountPrice: "R$ 49,90",
    discount: "-64%",
    link: "#",
    store: "shein" as const,
  },
  {
    title: "Brincos Argola Dourada Kit 6 Pares",
    image: "https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?w=400",
    originalPrice: "R$ 79,00",
    discountPrice: "R$ 29,90",
    discount: "-62%",
    link: "#",
    store: "shein" as const,
  },
  {
    title: "Calça Wide Leg Cintura Alta",
    image: "https://images.unsplash.com/photo-1594633312681-425c7b97ccd1?w=400",
    originalPrice: "R$ 179,00",
    discountPrice: "R$ 89,90",
    discount: "-50%",
    link: "#",
    store: "shein" as const,
  },
  {
    title: "Blusa Off-Shoulder Romântica",
    image: "https://images.unsplash.com/photo-1551803091-e20673f15770?w=400",
    originalPrice: "R$ 119,00",
    discountPrice: "R$ 49,90",
    discount: "-58%",
    link: "#",
    store: "shein" as const,
  },
  {
    title: "Sandália Rasteirinha Tiras Finas",
    image: "https://images.unsplash.com/photo-1543163521-1bf539c55dd2?w=400",
    originalPrice: "R$ 149,00",
    discountPrice: "R$ 59,90",
    discount: "-60%",
    link: "#",
    store: "shein" as const,
  },
];

const categories = ["Todos", "Vestidos", "Blusas", "Calças", "Acessórios"];

const Shein = () => {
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
              className="inline-flex items-center gap-2 bg-pink-dark text-white rounded-full px-4 py-2 mb-4"
            >
              <Sparkles className="w-4 h-4" />
              <span className="text-sm font-medium">Shein Brasil</span>
            </motion.div>
            
            <h1 className="font-display text-4xl md:text-5xl lg:text-6xl font-bold text-cream mb-4">
              Achados da Shein
            </h1>
            <p className="text-cream/80 max-w-2xl mx-auto text-lg">
              Moda, acessórios e muito mais com preços incríveis! Tendências que você ama, por menos! 👗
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
                    ? "bg-cream text-secondary"
                    : "bg-cream/20 text-cream hover:bg-cream/30"
                }`}
              >
                {category}
              </motion.button>
            ))}
          </motion.div>

          {/* Products Grid */}
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {sheinProducts.map((product, index) => (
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
              className="bg-cream text-secondary font-semibold px-8 py-3 rounded-xl hover:shadow-lg transition-shadow"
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

export default Shein;